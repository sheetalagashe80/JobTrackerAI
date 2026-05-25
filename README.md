# 🎯 JobTracker AI

A fully local, browser-based Kanban job tracker built with **React + Vite + IndexedDB**. All your job application data stays privately in your browser — no backend, no sign-in required.

## Features

- **5-Column Kanban Board** — Applied → Follow-Up → Interview → Offer/Yes → Rejected/No
- **Drag & Drop** — Move job cards between columns to update status
- **Add / Edit / Delete** — Full CRUD via modal form
- **IndexedDB Persistence** — Data survives browser restarts, fully offline
- **Motivational Quotes** — Rotates every 5 minutes with no repeats
- **Search** — Filter jobs by title or company in real time
- **Stats Dashboard** — Total jobs, interviews, and offers at a glance
- **Premium Dark Theme** — Glassmorphism, micro-animations, and per-column accent colors

## Job Card Fields

| Field | Description |
|-------|-------------|
| Job Title | Title of the position |
| Company Name | Name of the company |
| LinkedIn / Job URL | Clickable link to the job posting |
| Status | Which Kanban column the card belongs to |
| Date Applied | When you submitted the application |
| Resume Used | Which resume version you sent |
| Job Description | Expandable preview of the JD |

## Tech Stack

- **React** — UI framework
- **Vite** — Build tool & dev server
- **idb** — Lightweight IndexedDB wrapper
- **@hello-pangea/dnd** — Drag-and-drop for Kanban
- **Vanilla CSS** — Custom dark design system

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Then open **http://localhost:5173/** in your browser.

## Project Structure

```
src/
├── components/
│   ├── QuoteBanner.jsx       # Rotating motivational quotes
│   ├── KanbanBoard.jsx       # Drag-and-drop board
│   ├── KanbanColumn.jsx      # Individual column with droppable zone
│   ├── JobCard.jsx           # Draggable job card
│   └── JobModal.jsx          # Add/Edit modal form
├── hooks/
│   └── useJobDB.js           # IndexedDB CRUD operations
├── data/
│   └── quotes.js             # 60+ motivational quotes
├── App.jsx                   # Root component
├── App.css                   # Design system
├── index.css                 # Global reset
└── main.jsx                  # Entry point
```

## Prompt

See [PROMPT.md](./PROMPT.md) for the original prompt used to create this application.

## License

Personal use — built for tracking your own job search journey. 🚀
