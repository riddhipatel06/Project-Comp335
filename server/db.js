import pg from "pg";

// If DATABASE_URL is missing the server still runs (static game only)
// and the client falls back to localStorage.
export const pool = process.env.DATABASE_URL
  ? new pg.Pool({
      connectionString: process.env.DATABASE_URL,
      ssl:
        process.env.NODE_ENV === "production" && process.env.PGSSL !== "false"
          ? { rejectUnauthorized: false }
          : false,
    })
  : null;
