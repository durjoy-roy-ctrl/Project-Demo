import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('octane_user')
    return saved ? JSON.parse(saved) : null
  })

  function login(email, password) {
    // Demo-only auth: in a real app this would call a backend API.
    const fakeUser = { name: email.split('@')[0], email, role: 'buyer' }
    setUser(fakeUser)
    localStorage.setItem('octane_user', JSON.stringify(fakeUser))
    return fakeUser
  }

  function signup(name, email, password, role) {
    const newUser = { name, email, role }
    setUser(newUser)
    localStorage.setItem('octane_user', JSON.stringify(newUser))
    return newUser
  }

  function logout() {
    setUser(null)
    localStorage.removeItem('octane_user')
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
