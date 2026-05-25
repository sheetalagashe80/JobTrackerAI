# Prompt Used to Create JobTracker AI

## Original Prompt

> I want you to basically design a simple React Application with Vite, where I can add job information like Title of the job, Linkedin URL, Status, Job description preview, date applied and company name. I can also mention which resume was used. It's Kanban board with columns for company name, apply, done, follow-up done, Yes or No. I want you to create a frontend with IndexDB so that it's a local application that I will be running and using as Job Tracker. It should have motivational quote at the top updating every 5 minutes and should not repeat.

## Interpreted Requirements

1. **Framework**: React + Vite
2. **Storage**: IndexedDB (local, no backend)
3. **UI Pattern**: Kanban board with drag-and-drop
4. **Kanban Columns**:
   - 📨 Applied
   - 🔔 Follow-Up
   - 💬 Interview
   - 🎉 Offer / Yes
   - 🚫 Rejected / No
5. **Job Card Fields**:
   - Job Title
   - Company Name
   - LinkedIn URL
   - Status
   - Job Description Preview
   - Date Applied
   - Resume Used
6. **Motivational Quotes**: Rotating every 5 minutes, non-repeating (shuffle queue of 60+ quotes)

## Libraries Used

- `react` + `react-dom` — UI framework
- `vite` — Build tool / dev server
- `idb` — Lightweight IndexedDB wrapper
- `@hello-pangea/dnd` — Drag-and-drop for Kanban columns

## AI Assistant

Built with the help of an AI coding assistant (Antigravity IDE).
