import React, { useEffect, useState, useContext } from 'react'
import { useParams } from 'react-router-dom'
import { getBook, borrowBook, returnBook } from '../services/books'
import AuthContext from '../contexts/AuthContext'
import api from '../services/api'

export default function BookDetails(){
  const { id } = useParams()
  const [book, setBook] = useState(null)
  const [record, setRecord] = useState(null)
  const [loading, setLoading] = useState(false)
  const { user } = useContext(AuthContext)

  useEffect(()=>{ load() }, [id])

  async function load(){
    setLoading(true)
    try{
      const res = await getBook(id)
      setBook(res.data)
      if(user){
        const r = await api.get('/borrowRecords', { params: { bookId: Number(id), userId: user.id } })
        setRecord(r.data.find(x=>x.returnDate===null) || null)
      }
    }finally{ setLoading(false) }
  }

  async function handleBorrow(){
    if(!user) return alert('Please login to borrow')
    try{ await borrowBook(Number(id), user.id); load() }catch(e){ alert(e.message) }
  }

  async function handleReturn(){
    if(!record) return
    try{ await returnBook(record.id, Number(id)); load() }catch(e){ alert(e.message) }
  }

  if(loading || !book) return <p>Loading...</p>

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="col-span-1">
        <img src={book.cover} alt="cover" className="w-full h-auto" />
      </div>
      <div className="col-span-2 bg-white shadow p-6 rounded">
        <h1 className="text-2xl font-bold">{book.title}</h1>
        <p className="text-gray-600">{book.author}</p>
        <p className="mt-3">ISBN: {book.isbn}</p>
        <p>Category: {book.category}</p>
        <p className="mt-4">Status: {book.available ? 'Available' : 'Borrowed'}</p>
        <div className="mt-6">
          {book.available ? (
            <button onClick={handleBorrow} className="px-4 py-2 bg-blue-600 text-white rounded">Borrow</button>
          ) : (
            record ? <button onClick={handleReturn} className="px-4 py-2 bg-green-600 text-white rounded">Return</button> : <p className="text-sm text-gray-500">Currently borrowed.</p>
          )}
        </div>
      </div>
    </div>
  )
}
