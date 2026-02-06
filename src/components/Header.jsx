import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthContext from '../contexts/AuthContext'

export default function Header(){
  const { user, logout } = useContext(AuthContext)
  const nav = useNavigate()

  return (
    <header className="bg-white border-b">
      <div className="container flex items-center justify-between py-4">
        <Link to="/" className="text-xl font-semibold">Library Catalogue</Link>
        <nav className="flex items-center gap-4">
          <Link to="/">Home</Link>
          {user && <Link to="/dashboard">Dashboard</Link>}
          {user && user.role === 'admin' && <Link to="/admin">Admin</Link>}
          {!user ? (
            <>
              <Link to="/login" className="text-sm px-3 py-1 bg-blue-600 text-white rounded">Login</Link>
            </>
          ) : (
            <button onClick={()=>{ logout(); nav('/') }} className="text-sm px-3 py-1 bg-red-500 text-white rounded">Logout</button>
          )}
        </nav>
      </div>
    </header>
  )
}
