import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { addBook, getBook, updateBook } from '../services/books'

export default function AddEditBook(){
  const { id } = useParams()
  const edit = Boolean(id)
  const [form, setForm] = useState({ title:'', author:'', isbn:'', category:'', cover:'', available:true })
  const nav = useNavigate()

  useEffect(()=>{ if(edit) load() }, [id])
  async function load(){ const res = await getBook(id); setForm(res.data) }

  async function handle(e){
    e.preventDefault()
    if(edit) await updateBook(id, form)
    else await addBook(form)
    nav('/admin')
  }

  return (
    <div className="max-w-lg bg-white p-6 rounded shadow mx-auto">
      <h2 className="text-xl font-semibold mb-4">{edit?'Edit':'Add'} Book</h2>
      <form onSubmit={handle} className="space-y-3">
        <input value={form.title} onChange={e=>setForm({...form, title:e.target.value})} placeholder="Title" className="w-full px-3 py-2 border rounded" />
        <input value={form.author} onChange={e=>setForm({...form, author:e.target.value})} placeholder="Author" className="w-full px-3 py-2 border rounded" />
        <input value={form.isbn} onChange={e=>setForm({...form, isbn:e.target.value})} placeholder="ISBN" className="w-full px-3 py-2 border rounded" />
        <input value={form.category} onChange={e=>setForm({...form, category:e.target.value})} placeholder="Category" className="w-full px-3 py-2 border rounded" />
        <input value={form.cover} onChange={e=>setForm({...form, cover:e.target.value})} placeholder="Cover image URL" className="w-full px-3 py-2 border rounded" />
        <div className="flex justify-end">
          <button className="px-4 py-2 bg-blue-600 text-white rounded">Save</button>
        </div>
      </form>
    </div>
  )
}
