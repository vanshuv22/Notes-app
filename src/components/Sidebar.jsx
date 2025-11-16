import React from 'react'

export default function Sidebar({
  categories,
  current,
  setCurrent,
  onNew,
  query,
  setQuery,
  mobileSidebarOpen,
  setMobileSidebarOpen
}) {
  return (
    <>
      {/* DESKTOP SIDEBAR */}
      <aside className="w-64 bg-white dark:bg-[#1e293b] border-r border-slate-200 dark:border-slate-700 hidden md:flex flex-col">
        
        <div className="p-4 border-b dark:border-slate-700">
          <button
            onClick={onNew}
            className="w-full py-2 px-3 bg-blue-600 text-white rounded shadow-sm hover:bg-blue-500"
          >
            New Note
          </button>
        </div>

        <div className="p-4">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes..."
            className="w-full p-2 border rounded bg-white dark:bg-[#0f172a] text-slate-900 dark:text-white border-slate-200 dark:border-slate-700"
          />
        </div>

        <nav className="p-4 space-y-2 flex-1 overflow-y-auto">
          {categories.map((cat) => (
            <div
              key={cat}
              onClick={() => setCurrent(cat)}
              className={`cursor-pointer p-2 rounded ${
                current === cat
                  ? "bg-slate-100 dark:bg-slate-700 font-semibold"
                  : "hover:bg-slate-50 dark:hover:bg-slate-700"
              }`}
            >
              {cat}
            </div>
          ))}
        </nav>
      </aside>

      {/* MOBILE OVERLAY */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        ></div>
      )}

      {/* MOBILE SLIDE-IN SIDEBAR */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-white dark:bg-[#1e293b] border-r border-slate-200 dark:border-slate-700 z-50 transform transition-transform duration-300 md:hidden
        ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="p-4 border-b dark:border-slate-700 flex items-center justify-between">
          <h2 className="font-semibold">Menu</h2>
          <button
            onClick={() => setMobileSidebarOpen(false)}
            className="text-xl"
          >
            ×
          </button>
        </div>

        <div className="p-4">
          <button
            onClick={() => {
              onNew()
              setMobileSidebarOpen(false)
            }}
            className="w-full py-2 px-3 bg-blue-600 text-white rounded shadow-sm hover:bg-blue-500"
          >
            New Note
          </button>

          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes..."
            className="w-full p-2 border rounded bg-white dark:bg-[#0f172a] text-slate-900 dark:text-white border-slate-200 dark:border-slate-700 mt-4"
          />
        </div>

        <nav className="p-4 space-y-2 overflow-y-auto">
          {categories.map((cat) => (
            <div
              key={cat}
              onClick={() => {
                setCurrent(cat)
                setMobileSidebarOpen(false)
              }}
              className={`cursor-pointer p-2 rounded ${
                current === cat
                  ? "bg-slate-100 dark:bg-slate-700 font-semibold"
                  : "hover:bg-slate-50 dark:hover:bg-slate-700"
              }`}
            >
              {cat}
            </div>
          ))}
        </nav>
      </aside>
    </>
  )
}
