// Shared DB client for Vercel serverless functions using Turso/libsql
// Requires environment variables:
// - LIBSQL_DATABASE_URL (e.g., libsql://<db-name>-<org>.turso.io or file:local.db for testing)
// - LIBSQL_AUTH_TOKEN (only for hosted Turso)

import { createClient } from "@libsql/client";

export const db = createClient({
  url: process.env.LIBSQL_DATABASE_URL || "file:local.db",
  authToken: process.env.LIBSQL_AUTH_TOKEN
});

export async function ensureSchema() {
  await db.execute(`
    create table if not exists projects (
      id integer primary key,
      sr_no integer,
      load_type text,
      country text,
      project_name text,
      priority text,
      app text,
      dashboard text,
      status text,
      date text,
      start_date text,
      end_date text,
      manager text,
      remark text,
      created_at text default (datetime('now')),
      updated_at text default (datetime('now'))
    );
  `);

  await db.execute(`
    create table if not exists changes (
      id integer primary key,
      cm_number text,
      company text,
      category text,
      project_name text,
      description text,
      requestor text,
      request_date text,
      change_item text,
      priority text,
      risk_level text,
      process_status text,
      implementation_status text,
      begin_date text,
      end_date text,
      created_at text default (datetime('now')),
      updated_at text default (datetime('now'))
    );
  `);
}


