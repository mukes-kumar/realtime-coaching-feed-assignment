const dotenv = require("dotenv");
dotenv.config();
// Load from root .env file

/* ============================================================
 * Server Config
 * ============================================================
 */
const NODE_ENV = process.env.NODE_ENV;
const PORT = process.env.PORT;

/* ============================================================
 * Database Credentials
 * ============================================================
 */
const DB_LOCAL_URI = process.env.DB_LOCAL_URI;
const DB_NAME = process.env.DB_NAME;

/* ============================================================
 * Base URLs
 * ============================================================
 */
const SERVER_URL = process.env.SERVER_URL;
const CLIENT_URL = process.env.CLIENT_URL;

/* ============================================================
 * Service URLs
 * ============================================================
 */
const SERVICE_URL = process.env.SERVICE_URL;

/* ============================================================
 * App Name
 * ============================================================
 */
const APP_NAME = process.env.APP_NAME;

module.exports = {
  NODE_ENV,
  PORT,
  DB_LOCAL_URI,
  DB_NAME,
  SERVER_URL,
  CLIENT_URL,
  SERVICE_URL,
  APP_NAME,
};
