import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { fetchUsers, addUser } from '@/store/features/user/userSlice'

const UserManager: React.FC = () => {
  const dispatch = useAppDispatch()
  const { users, loading, error } = useAppSelector((state) => state.user)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const handleFetchUsers = () => {
    dispatch(fetchUsers())
  }

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault()
    if (name.trim() && email.trim()) {
      dispatch(addUser({ name, email }))
      setName('')
      setEmail('')
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-8 space-y-8">
      <Card className="shadow-lg">
        <CardHeader className="pb-6">
          <CardTitle className="text-2xl text-foreground">User Management</CardTitle>
          <CardDescription className="text-muted-foreground">
            Manage users with Redux Toolkit and async thunks
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex gap-3">
            <Button onClick={handleFetchUsers} disabled={loading} className="px-6 py-2">
              {loading ? 'Loading...' : 'Fetch Users'}
            </Button>
          </div>

          {error && (
            <div className="p-4 bg-destructive/10 border border-destructive/20 text-destructive rounded-lg">
              Error: {error}
            </div>
          )}

          <form onSubmit={handleAddUser} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Label htmlFor="name" className="text-foreground font-medium">Name</Label>
                <Input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter name"
                  className="h-10"
                />
              </div>
              <div className="space-y-3">
                <Label htmlFor="email" className="text-foreground font-medium">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email"
                  className="h-10"
                />
              </div>
            </div>
            <Button 
              type="submit" 
              disabled={loading || !name.trim() || !email.trim()}
              className="w-full md:w-auto px-8 py-2"
            >
              Add User
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="shadow-lg">
        <CardHeader className="pb-6">
          <CardTitle className="text-xl text-foreground">Users List</CardTitle>
        </CardHeader>
        <CardContent className="pt-2">
          {users.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              No users found. Click "Fetch Users" to load some users.
            </p>
          ) : (
            <div className="space-y-4">
              {users.map((user) => (
                <div
                  key={user.id}
                  className="p-4 border border-border rounded-lg flex justify-between items-center hover:bg-muted/50 transition-colors"
                >
                  <div className="space-y-1">
                    <h3 className="font-semibold text-foreground">{user.name}</h3>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                  </div>
                  <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                    ID: {user.id}
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default UserManager
