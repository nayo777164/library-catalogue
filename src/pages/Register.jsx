import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthContext from '../contexts/AuthContext'

export default function Register(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState(null)
  const { register } = useContext(AuthContext)
  const nav = useNavigate()

  async function handle(e){
    e.preventDefault()
    setError(null)
    try{
      await register({ email, password, name, role: 'user' })
      nav('/')
    }catch(err){ setError(err.message) }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Register</h2>
      <form onSubmit={handle} className="space-y-3">
        {error && <p className="text-red-600">{error}</p>}
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" className="w-full px-3 py-2 border rounded" />
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full px-3 py-2 border rounded" />
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" className="w-full px-3 py-2 border rounded" />
        <div className="flex justify-end">
          <button className="px-4 py-2 bg-green-600 text-white rounded">Register</button>
        </div>
      </form>
    </div>
  )
}
