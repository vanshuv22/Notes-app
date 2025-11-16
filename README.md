# Notes App — Polished (Assignment-ready)

This is a polished Evernote-style Notes Management web application built with **React + Vite + Tailwind CSS**.
It satisfies the assignment requirements and includes extra UX improvements (keyboard shortcuts, improved duplicate-title handling, responsive design).

## Features
- Create / Read / Update / Delete notes
- Categories sidebar with filters
- Search
- Duplicate-title handling (auto-numbering)
- Initial notes loaded from `src/data/notes.json`
- Persistence in `localStorage`
- Responsive layout
- Polished UI for portfolio/assignment use

## Quick setup (local)
1. Install dependencies:
```bash
npm install
```
2. Start dev server:
```bash
npm run dev
```
3. Build:
```bash
npm run build
```

## Deploy
You can deploy to Vercel, Netlify or GitHub Pages. For Vercel or Netlify, just push this repo and set the build command to `npm run build` and the publish directory to `dist`.

## Folder structure
```
/src
  /components
    Sidebar.jsx
    NoteCard.jsx
    NoteModal.jsx
  /data
    notes.json
  App.jsx
  main.jsx
  index.css
README.md
package.json
vite.config.js
tailwind.config.cjs
```

## Notes for reviewers
- Duplicate titles inside a category are handled by appending `(1)`, `(2)`, etc.
- All changes persist to `localStorage` under key `notes_app_v1`.
