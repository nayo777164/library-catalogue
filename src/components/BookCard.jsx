import React from 'react'
import { Link } from 'react-router-dom'

export default function BookCard({ book }){
  return (
    <div className="bg-white shadow rounded overflow-hidden">
      <img src={book.cover} alt="cover" className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="font-semibold">{book.title}</h3>
        <p className="text-sm text-gray-600">{book.author}</p>
        <p className="text-xs text-gray-500">{book.category} • {book.isbn}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className={`px-2 py-1 text-xs rounded ${book.available ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>{book.available ? 'Available' : 'Borrowed'}</span>
          <Link to={`/book/${book.id}`} className="text-sm text-blue-600">Details</Link>
        </div>
      </div>
    </div>
  )
}
