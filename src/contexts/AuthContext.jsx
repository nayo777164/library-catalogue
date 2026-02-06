import React, { createContext, useState, useEffect } from 'react'
import * as authService from '../services/auth'

const AuthContext = createContext()

export function AuthProvider({ children }){
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('token')||null)

  useEffect(()=>{
    if(token){
      const data = authService.decodeToken(token)
      if(data && data.exp > Date.now()) setUser({ id: data.id, email: data.email, role: data.role })
      else { setToken(null); localStorage.removeItem('token') }
    }
  }, [token])

  const login = async (creds) => {
    const res = await authService.login(creds)
    setToken(res.token)
    localStorage.setItem('token', res.token)
    setUser(res.user)
    return res
  }

  const register = async (payload) => {
    const res = await authService.register(payload)
    setToken(res.token)
    localStorage.setItem('token', res.token)
    setUser(res.user)
    return res
  }

  const logout = () => { setUser(null); setToken(null); localStorage.removeItem('token') }

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthContext
