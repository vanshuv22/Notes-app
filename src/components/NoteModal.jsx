import React, { useEffect, useState } from 'react'

export default function NoteModal({ onClose, onSave, editing }){
  const [title, setTitle] = useState(editing?.title || '')
  const [description, setDescription] = useState(editing?.description || '')
  const [category, setCategory] = useState(editing?.category || 'Personal')

  useEffect(()=>{
    function onKey(e){
      if(e.key === 'Escape') onClose()
      if(e.key === 'Enter' && (e.ctrlKey || e.metaKey)) handleSave()
    }
    window.addEventListener('keydown', onKey)
    return ()=> window.removeEventListener('keydown', onKey)
  },[title,description,category])

  function handleSave(){
    if(!title.trim()){ alert('Title required'); return }
    onSave({ id: editing?.id || null, title: title.trim(), description: description.trim(), category: category || 'Personal' })
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center z-40">
      <div className="absolute inset-0 bg-black/40" onClick={onClose}></div>
      <div className="bg-white rounded-lg p-6 z-50 w-full max-w-md shadow-lg">
        <h2 className="text-lg font-semibold mb-3">{editing ? 'Edit Note' : 'New Note'}</h2>
        <div className="space-y-3">
          <input className="w-full p-2 border rounded" value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" />
          <textarea className="w-full p-2 border rounded h-28" value={description} onChange={e=>setDescription(e.target.value)} placeholder="Description" />
          <input className="w-full p-2 border rounded" value={category} onChange={e=>setCategory(e.target.value)} placeholder="Category (e.g. Work, Personal)" />
          <div className="flex justify-end space-x-2">
            <button onClick={onClose} className="px-3 py-1 border rounded">Cancel</button>
            <button onClick={handleSave} className="px-3 py-1 bg-blue-600 text-white rounded">Save</button>
          </div>
        </div>
      </div>
    </div>
  )
}
