/**
 * Neon Postgres + Drizzle client. Uses the serverless HTTP driver so it runs
 * inside Netlify Functions (no long-lived TCP connection required).
 */
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

const connectionString = process.env.DATABASE_URL;

// During the static front-end phase DATABASE_URL is unset; guard so importing
// this module never throws at build time.
const sql = connectionString ? neon(connectionString) : (null as never);

export const db = connectionString
  ? drizzle(sql, { schema })
  : (null as unknown as ReturnType<typeof drizzle>);

export { schema };
