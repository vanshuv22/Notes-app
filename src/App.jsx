import React, { useEffect, useState } from 'react'
import dayjs from 'dayjs'
import Sidebar from './components/Sidebar'
import NoteCard from './components/NoteCard'
import NoteModal from './components/NoteModal'
import notesData from './data/notes.json'

const LOCAL_KEY = 'notes_app_v1'

function loadInitialNotes() {
  try {
    const raw = localStorage.getItem(LOCAL_KEY)
    if (raw) return JSON.parse(raw)
  } catch (e) {}
  return notesData
}

export default function App() {
  const [notes, setNotes] = useState(loadInitialNotes)
  const [filter, setFilter] = useState('All Notes')
  const [query, setQuery] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  // DARK MODE
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("darkMode") === "true"
  )

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
    localStorage.setItem("darkMode", darkMode)
  }, [darkMode])

  useEffect(() => {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(notes))
  }, [notes])

  const categories = ['All Notes', ...Array.from(new Set(notes.map(n => n.category)))]

  function openNew() {
    setEditing(null)
    setModalOpen(true)
  }

  function saveNote(note) {
    const sameCategory = notes.filter(n => n.category === note.category)
    let title = note.title

    const duplicates = sameCategory.filter(
      n => n.title === title && n.id !== note.id
    )

    if (duplicates.length) {
      let i = 1
      while (sameCategory.some(n => n.title === `${title} (${i})`)) i++
      title = `${title} (${i})`
    }

    if (note.id) {
      setNotes(prev =>
        prev.map(n =>
          n.id === note.id ? { ...note, title, createdAt: n.createdAt } : n
        )
      )
    } else {
      const id = Date.now()
      setNotes(prev => [
        { ...note, id, title, createdAt: dayjs().toISOString() },
        ...prev
      ])
    }

    setModalOpen(false)
  }

  function deleteNote(id) {
    if (!confirm('Delete this note?')) return
    setNotes(prev => prev.filter(n => n.id !== id))
  }

  function editNote(note) {
    setEditing(note)
    setModalOpen(true)
  }

  const filtered = notes.filter(n => {
    if (filter !== 'All Notes' && n.category !== filter) return false
    if (
      query &&
      !(
        (n.title || '').toLowerCase().includes(query.toLowerCase()) ||
        (n.description || '').toLowerCase().includes(query.toLowerCase())
      )
    )
      return false
    return true
  })

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#0f172a] text-slate-900 dark:text-slate-200">

      {/* MOBILE NAVBAR */}
      <div className="md:hidden flex items-center justify-between p-4 border-b bg-white dark:bg-[#1e293b] fixed top-0 left-0 w-full z-30">

        {/* Hamburger */}
        <button
          onClick={() => setMobileSidebarOpen(true)}
          className="p-2 border rounded dark:border-slate-700"
        >
          ☰
        </button>

        <h1 className="text-xl font-semibold">Notes</h1>

        {/* ONLY Dark Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="ml-2 p-2 border rounded dark:border-slate-700"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>

      </div>

      <div className="flex flex-1">

        <Sidebar
          categories={categories}
          current={filter}
          setCurrent={setFilter}
          onNew={openNew}
          query={query}
          setQuery={setQuery}
          mobileSidebarOpen={mobileSidebarOpen}
          setMobileSidebarOpen={setMobileSidebarOpen}
        />

        {/* MAIN CONTENT */}
        <main className="flex-1 p-6 pt-24 md:pt-6">

          {/* Desktop Header */}
          <div className="hidden md:flex items-center justify-between mb-4">
            <h1 className="text-2xl font-semibold">Notes</h1>

            <div className="flex items-center gap-3">
              {/* Desktop dark mode toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="py-1 px-3 border rounded dark:border-slate-600"
              >
                {darkMode ? "Light Mode" : "Dark Mode"}
              </button>

              <div className="text-sm text-slate-600 dark:text-slate-300">
                {filtered.length} notes
              </div>
            </div>
          </div>

          {/* Notes Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(note => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={() => editNote(note)}
                onDelete={() => deleteNote(note)}
              />
            ))}
          </div>
        </main>
      </div>

      {/* FOOTER */}
      <footer className="w-full text-center py-3 bg-white dark:bg-[#1e293b] border-t dark:border-slate-700 text-sm text-slate-600 dark:text-slate-400">
        Notes App • Developed by <span className="font-semibold">Vanshika Verma</span>
      </footer>

      {modalOpen && (
        <NoteModal
          onClose={() => setModalOpen(false)}
          onSave={saveNote}
          editing={editing}
        />
      )}
    </div>
  )
}
