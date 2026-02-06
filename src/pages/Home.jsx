import React, { useContext, useState, useEffect } from 'react'
import BookContext from '../contexts/BookContext'
import BookCard from '../components/BookCard'
import { getBooks } from '../services/books'

export default function Home(){
  const { books, loading, fetchBooks } = useContext(BookContext)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [sort, setSort] = useState('')

  useEffect(()=>{ fetchBooks() }, [])

  const filtered = books.filter(b => (b.title.toLowerCase().includes(query.toLowerCase()) || b.author.toLowerCase().includes(query.toLowerCase())) && (category ? b.category === category : true))
  const sorted = [...filtered].sort((a,b)=>{
    if(sort==='title') return a.title.localeCompare(b.title)
    if(sort==='author') return a.author.localeCompare(b.author)
    if(sort==='availability') return Number(b.available) - Number(a.available)
    return 0
  })

  const categories = Array.from(new Set(books.map(b=>b.category))).filter(Boolean)

  return (
    <div>
      <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-3">
          <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by title or author" className="px-3 py-2 border rounded w-64" />
          <select value={category} onChange={e=>setCategory(e.target.value)} className="px-2 py-2 border rounded">
            <option value="">All Categories</option>
            {categories.map(c=> <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-3">
          <select value={sort} onChange={e=>setSort(e.target.value)} className="px-2 py-2 border rounded">
            <option value="">Sort</option>
            <option value="title">Title</option>
            <option value="author">Author</option>
            <option value="availability">Availability</option>
          </select>
          <button onClick={()=>fetchBooks()} className="px-3 py-2 bg-gray-200 rounded">Refresh</button>
        </div>
      </div>

      {loading ? <p>Loading...</p> : (
        sorted.length === 0 ? <p className="text-center text-gray-500">No books found.</p> : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {sorted.map(b => <BookCard key={b.id} book={b} />)}
          </div>
        )
      )}
    </div>
  )
}
