import React, { useContext, useEffect, useState } from 'react'
import AuthContext from '../contexts/AuthContext'
import api from '../services/api'

export default function Dashboard(){
  const { user } = useContext(AuthContext)
  const [borrowed, setBorrowed] = useState([])
  const [history, setHistory] = useState([])

  useEffect(()=>{ if(user) load() }, [user])
  async function load(){
    const res = await api.get('/borrowRecords', { params: { userId: user.id } })
    const data = res.data
    setBorrowed(data.filter(r=>!r.returnDate))
    setHistory(data)
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Your Dashboard</h2>
      <section className="mb-6">
        <h3 className="font-semibold">Borrowed Books</h3>
        {borrowed.length===0 ? <p className="text-gray-500">No borrowed books.</p> : (
          <ul className="space-y-2 mt-2">
            {borrowed.map(b=> <li key={b.id} className="bg-white p-3 rounded shadow">Record #{b.id} — Book {b.bookId} — {new Date(b.borrowDate).toLocaleString()}</li>)}
          </ul>
        )}
      </section>
      <section>
        <h3 className="font-semibold">Borrow History</h3>
        {history.length===0 ? <p className="text-gray-500">No history yet.</p> : (
          <ul className="space-y-2 mt-2">
            {history.map(h=> <li key={h.id} className="bg-white p-3 rounded shadow">Record #{h.id} — Book {h.bookId} — Borrowed {new Date(h.borrowDate).toLocaleString()} {h.returnDate && <>— Returned {new Date(h.returnDate).toLocaleString()}</>}</li>)}
          </ul>
        )}
      </section>
    </div>
  )
}
