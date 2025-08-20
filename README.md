# Project Management Tool (Internship Project)

Simple full-stack project management tool (Trello/Asana-like) built for internship submission.

- Backend: Express.js, SQLite (better-sqlite3)
- Realtime: Socket.io (basic real-time updates)
- Frontend: Vanilla HTML/CSS/JS (static files in /public)
- Features: users, projects, tasks, comments, notifications, websocket updates

## Run locally
```bash
npm install
npm run db:init
npm run dev
# open http://localhost:5000
```

## Notes
- Download button available on the app's footer to download the project zip for submission.
- For production, secure JWT secret, add validations, and use a persistent DB file.

Generated on 2025-08-20.
