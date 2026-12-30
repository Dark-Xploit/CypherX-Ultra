/**
 * Change the MASTER_PASSWORD to something secure
 * This password is required for:
 * - Pairing new sessions
 * - Accessing paired sessions via web
 */

module.exports = {
  // Set a private dashboard password in the environment before adding or restoring sessions
  MASTER_PASSWORD: process.env.MASTER_PASSWORD || '123456',

  // PostgreSQL connection string (auto-set by Heroku Postgres add-on)
  DATABASE_URL: process.env.DATABASE_URL || null,
  // Optional backup session ID to restore automatically when no session is active
  SESSION_ID: (process.env.SESSION_ID || '').trim(),

  // Session access code settings (don't change if you don't know what you're doing)
  ACCESS_CODE_LENGTH: 6,
  ACCESS_CODE_EXPIRY: 5 * 60 * 1000,

  // Server port (only set if you can't access the web dashboard)
  PORT: process.env.PORT || process.env.SERVER_PORT || 3000,

  // Your GitHub username (must have forked the repo)
  GITHUB_USERNAME: process.env.GITHUB_USERNAME || '',

};
