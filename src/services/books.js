import api from './api'

export const getBooks = (params) => api.get('/books', { params })
export const getBook = (id) => api.get(`/books/${id}`)
export const addBook = (data) => api.post('/books', data)
export const updateBook = (id, data) => api.patch(`/books/${id}`, data)
export const deleteBook = (id) => api.delete(`/books/${id}`)

export const borrowBook = async (bookId, userId) => {
  await updateBook(bookId, { available: false })
  return api.post('/borrowRecords', { bookId, userId, borrowDate: new Date().toISOString(), returnDate: null })
}

export const returnBook = async (recordId, bookId) => {
  await updateBook(bookId, { available: true })
  return api.patch(`/borrowRecords/${recordId}`, { returnDate: new Date().toISOString() })
}
