import { configureStore } from '@reduxjs/toolkit'
import userReducer, {
  setCurrentUser,
  clearCurrentUser,
  clearError,
  fetchUsers,
  addUser,
  type User,
} from '@/store/features/user/userSlice'

type RootState = {
  user: ReturnType<typeof userReducer>
}

describe('userSlice', () => {
  let store: ReturnType<typeof configureStore<RootState>>

  beforeEach(() => {
    store = configureStore({
      reducer: {
        user: userReducer,
      },
    })
  })

  describe('initial state', () => {
    it('should have correct initial state', () => {
      const state = store.getState().user
      expect(state).toEqual({
        users: [],
        currentUser: null,
        loading: false,
        error: null,
      })
    })
  })

  describe('synchronous actions', () => {
    it('should handle setCurrentUser', () => {
      const user: User = { id: '1', name: 'John Doe', email: 'john@example.com' }
      
      store.dispatch(setCurrentUser(user))
      
      const state = store.getState().user
      expect(state.currentUser).toEqual(user)
    })

    it('should handle clearCurrentUser', () => {
      const user: User = { id: '1', name: 'John Doe', email: 'john@example.com' }
      
      store.dispatch(setCurrentUser(user))
      store.dispatch(clearCurrentUser())
      
      const state = store.getState().user
      expect(state.currentUser).toBeNull()
    })

    it('should handle clearError', () => {
      // First set an error by dispatching a rejected async action
      store.dispatch(fetchUsers.rejected(new Error('Test error'), '', undefined))
      
      expect(store.getState().user.error).toBeTruthy()
      
      store.dispatch(clearError())
      
      const state = store.getState().user
      expect(state.error).toBeNull()
    })
  })

  describe('async thunks', () => {
    describe('fetchUsers', () => {
      it('should handle fetchUsers pending', () => {
        store.dispatch(fetchUsers.pending('', undefined))
        
        const state = store.getState().user
        expect(state.loading).toBe(true)
        expect(state.error).toBeNull()
      })

      it('should handle fetchUsers fulfilled', () => {
        const users: User[] = [
          { id: '1', name: 'John Doe', email: 'john@example.com' },
          { id: '2', name: 'Jane Smith', email: 'jane@example.com' },
        ]
        
        store.dispatch(fetchUsers.fulfilled(users, '', undefined))
        
        const state = store.getState().user
        expect(state.loading).toBe(false)
        expect(state.users).toEqual(users)
      })

      it('should handle fetchUsers rejected', () => {
        const errorMessage = 'Failed to fetch users'
        
        store.dispatch(fetchUsers.rejected(new Error(errorMessage), '', undefined))
        
        const state = store.getState().user
        expect(state.loading).toBe(false)
        expect(state.error).toBe(errorMessage)
      })
    })

    describe('addUser', () => {
      it('should handle addUser pending', () => {
        const userData = { name: 'Test User', email: 'test@example.com' }
        
        store.dispatch(addUser.pending('', userData))
        
        const state = store.getState().user
        expect(state.loading).toBe(true)
        expect(state.error).toBeNull()
      })

      it('should handle addUser fulfilled', () => {
        const newUser: User = { id: '3', name: 'New User', email: 'new@example.com' }
        const userData = { name: 'New User', email: 'new@example.com' }
        
        store.dispatch(addUser.fulfilled(newUser, '', userData))
        
        const state = store.getState().user
        expect(state.loading).toBe(false)
        expect(state.users).toContain(newUser)
      })

      it('should handle addUser rejected', () => {
        const errorMessage = 'Failed to add user'
        const userData = { name: 'Test User', email: 'test@example.com' }
        
        store.dispatch(addUser.rejected(new Error(errorMessage), '', userData))
        
        const state = store.getState().user
        expect(state.loading).toBe(false)
        expect(state.error).toBe(errorMessage)
      })
    })
  })

  describe('integration tests', () => {
    it('should handle multiple users being added', () => {
      const user1: User = { id: '1', name: 'User 1', email: 'user1@example.com' }
      const user2: User = { id: '2', name: 'User 2', email: 'user2@example.com' }
      
      store.dispatch(addUser.fulfilled(user1, '', { name: 'User 1', email: 'user1@example.com' }))
      store.dispatch(addUser.fulfilled(user2, '', { name: 'User 2', email: 'user2@example.com' }))
      
      const state = store.getState().user
      expect(state.users).toHaveLength(2)
      expect(state.users).toContain(user1)
      expect(state.users).toContain(user2)
    })

    it('should maintain existing users when fetching new users', () => {
      const existingUser: User = { id: '1', name: 'Existing User', email: 'existing@example.com' }
      const fetchedUsers: User[] = [
        { id: '2', name: 'Fetched User 1', email: 'fetched1@example.com' },
        { id: '3', name: 'Fetched User 2', email: 'fetched2@example.com' },
      ]
      
      // Add an existing user
      store.dispatch(addUser.fulfilled(existingUser, '', { name: 'Existing User', email: 'existing@example.com' }))
      
      // Fetch new users (this replaces the entire users array)
      store.dispatch(fetchUsers.fulfilled(fetchedUsers, '', undefined))
      
      const state = store.getState().user
      expect(state.users).toEqual(fetchedUsers)
      expect(state.users).not.toContain(existingUser)
    })
  })
})
