import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import userReducer from '@/store/features/user/userSlice'
import UserManager from '@/components/UserManager'

// Helper function to create a test store
const createTestStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      user: userReducer,
    },
    preloadedState: {
      user: {
        users: [],
        currentUser: null,
        loading: false,
        error: null,
        ...initialState,
      },
    },
  })
}

// Helper function to render component with Redux provider
const renderWithRedux = (
  component: React.ReactElement,
  initialState = {}
) => {
  const store = createTestStore(initialState)
  return {
    ...render(<Provider store={store}>{component}</Provider>),
    store,
  }
}

describe('UserManager Component', () => {
  it('renders the user management interface', () => {
    renderWithRedux(<UserManager />)
    
    expect(screen.getByText('User Management')).toBeInTheDocument()
    expect(screen.getByText('Manage users with Redux Toolkit and async thunks')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Fetch Users' })).toBeInTheDocument()
  })

  it('displays form inputs for adding a user', () => {
    renderWithRedux(<UserManager />)
    
    expect(screen.getByLabelText('Name')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Add User' })).toBeInTheDocument()
  })

  it('shows "No users found" message when users list is empty', () => {
    renderWithRedux(<UserManager />)
    
    expect(screen.getByText('No users found. Click "Fetch Users" to load some users.')).toBeInTheDocument()
  })

  it('displays users when they exist in the store', () => {
    const initialState = {
      users: [
        { id: '1', name: 'John Doe', email: 'john@example.com' },
        { id: '2', name: 'Jane Smith', email: 'jane@example.com' },
      ],
    }

    renderWithRedux(<UserManager />, initialState)
    
    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('john@example.com')).toBeInTheDocument()
    expect(screen.getByText('Jane Smith')).toBeInTheDocument()
    expect(screen.getByText('jane@example.com')).toBeInTheDocument()
  })

  it('enables add user button when both name and email are filled', () => {
    renderWithRedux(<UserManager />)
    
    const nameInput = screen.getByLabelText('Name')
    const emailInput = screen.getByLabelText('Email')
    const addButton = screen.getByRole('button', { name: 'Add User' })
    
    expect(addButton).toBeDisabled()
    
    fireEvent.change(nameInput, { target: { value: 'Test User' } })
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } })
    
    expect(addButton).not.toBeDisabled()
  })

  it('clears form inputs after adding a user', async () => {
    renderWithRedux(<UserManager />)
    
    const nameInput = screen.getByLabelText('Name')
    const emailInput = screen.getByLabelText('Email')
    const addButton = screen.getByRole('button', { name: 'Add User' })
    
    fireEvent.change(nameInput, { target: { value: 'Test User' } })
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } })
    fireEvent.click(addButton)
    
    await waitFor(() => {
      expect(nameInput).toHaveValue('')
      expect(emailInput).toHaveValue('')
    })
  })

  it('shows loading state when fetching users', () => {
    const initialState = {
      loading: true,
    }

    renderWithRedux(<UserManager />, initialState)
    
    expect(screen.getByText('Loading...')).toBeInTheDocument()
  })

  it('displays error message when there is an error', () => {
    const initialState = {
      error: 'Failed to fetch users',
    }

    renderWithRedux(<UserManager />, initialState)
    
    expect(screen.getByText('Error: Failed to fetch users')).toBeInTheDocument()
  })
})
