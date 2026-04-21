# Ultimate Career Guidance

## Overview
Full-stack career guidance platform built with React, Vite, Tailwind CSS, React Query, OpenAI, Socket.io, and Node.js backend. Features:
- Interactive quiz engine for stream/career recommendations
- Career roadmaps, events, seminars, teachers directory
- Chat/AI assistance
- Responsive design, PWA-ready

## Tech Stack
- Frontend: React 18, Vite, Tailwind, Framer Motion, Recharts
- Backend: Node.js (server.js), Socket.io
- Data: OpenAI API, local JSON (streams, users)
- Other: Zod validation, React Hook Form, i18n

## Quick Start
1. Clone repo: `git clone https://github.com/SarthakSoni9/project`
2. Install deps: `npm install`
3. Dev server: `npm run dev` (Vite on localhost:5173)
4. Backend: `npm run server` (Node on port 3003)
5. Build: `npm run build`

## Project Structure
```
.
├── src/          # React components (App.jsx, QuizEngine.jsx, etc.)
├── data/         # JSON data (users.json, streams)
├── server.js     # Node backend
├── package.json  # Scripts & deps
├── vite.config.js
└── tailwind.config.js
```

## Environment
- Add `.env` for OpenAI API key: `OPENAI_API_KEY=your_key`

## Scripts
- `npm run dev` - Vite dev server
- `npm run server` - Node backend
- `npm run build` - Production build
- `npm run preview` - Preview build
- `npm test` - Vitest

Demo: [Live](https://your-deploy-url)  
Issues: [Create Issue](https://github.com/SarthakSoni9/project/issues)

Built with ❤️ for career guidance!

