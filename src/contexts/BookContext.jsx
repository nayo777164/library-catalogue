import React, { createContext, useState, useEffect } from 'react'
import * as booksAPI from '../services/books'

const BookContext = createContext()

export function BookProvider({ children }){
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(false)

  const fetchBooks = async (params) => {
    setLoading(true)
    try{
      const res = await booksAPI.getBooks(params)
      setBooks(res.data)
    }finally{ setLoading(false) }
  }

  const refresh = () => fetchBooks()

  useEffect(()=>{ fetchBooks() }, [])

  return (
    <BookContext.Provider value={{ books, loading, fetchBooks, refresh, setBooks }}>
      {children}
    </BookContext.Provider>
  )
}

export default BookContext
