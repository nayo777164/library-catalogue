import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import BookContext from '../contexts/BookContext'
import { deleteBook } from '../services/books'

export default function AdminDashboard(){
  const { books, refresh } = useContext(BookContext)

  useEffect(()=>{ refresh() }, [])

  async function handleDelete(id){
    if(!confirm('Delete book?')) return
    await deleteBook(id)
    refresh()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Admin Panel</h2>
        <Link to="/admin/book" className="px-3 py-2 bg-blue-600 text-white rounded">Add Book</Link>
      </div>
      <div className="space-y-3">
        {books.map(b=> (
          <div key={b.id} className="bg-white p-3 rounded shadow flex items-center justify-between">
            <div>
              <div className="font-semibold">{b.title}</div>
              <div className="text-sm text-gray-500">{b.author} — {b.category}</div>
            </div>
            <div className="flex items-center gap-2">
              <Link to={`/admin/book/${b.id}`} className="text-sm px-2 py-1 bg-yellow-200 rounded">Edit</Link>
              <button onClick={()=>handleDelete(b.id)} className="text-sm px-2 py-1 bg-red-200 rounded">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
