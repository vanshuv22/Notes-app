import dayjs from 'dayjs'

export default function NoteCard({ note, onEdit, onDelete }) {
  return (
    <article className="bg-white dark:bg-[#1e293b] rounded-lg p-4 shadow hover:shadow-md transition">
      
      <div className="flex justify-between items-start">
        <h3 className="font-semibold text-slate-900 dark:text-white">
          {note.title}
        </h3>

        <span className="text-xs bg-slate-100 dark:bg-slate-200 text-slate-700 dark:text-black px-2 py-1 rounded">
          {note.category}
        </span>
      </div>

      <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">
        {note.description}
      </p>

      <div className="mt-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-300">
        <time>{dayjs(note.createdAt).format('MMM D, YYYY HH:mm')}</time>

        <div className="space-x-2">
          <button onClick={onEdit} className="text-sm underline">
            Edit
          </button>
          <button onClick={onDelete} className="text-sm text-red-600">
            Delete
          </button>
        </div>
      </div>

    </article>
  )
}
