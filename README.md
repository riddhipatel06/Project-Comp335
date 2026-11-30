# Dino Game – COMP 335 Project

## Overview

This project is a JavaScript-based Dino game originally adapted from a YouTube tutorial. It uses HTML, CSS, and JavaScript for the frontend and Node.js with Express for the backend.

PostgreSQL integration is included for future leaderboard functionality.


## Getting Started
npm install


### Start the Application

To start the server, run:

```bash
npm start
```

### 4. Open the Game

Once the server starts, open your browser and navigate to:

http://localhost:3000

The Dino game should now be running locally.

## Database Information

PostgreSQL integration is included but is not required to run the game locally.

If no `DATABASE_URL` environment variable is configured, the application will automatically skip database migrations and disable the scores API.

The game can still be played without a database. Personal high scores use browser local storage.

## Project Structure

```text
Project-Comp335/
│
├── migrations/       # PostgreSQL database migrations
├── public/           # Frontend game files
├── server/           # Node.js and Express backend
│   ├── routes/       # API routes
│   ├── db.js          # Database connection
│   ├── index.js       # Main server
│   └── migrate.js     # Database migrations
│
├── package.json      # Project dependencies and scripts
└── package-lock.json # Dependency version information
```

## Development Notes

- The application currently supports local development without PostgreSQL.
- PostgreSQL will be configured for persistent leaderboard functionality in a later development stage.
- Render deployment will be configured later.

