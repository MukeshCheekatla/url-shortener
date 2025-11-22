// lib/db.js
import { neon } from "@neondatabase/serverless";

let sql = null;
export function connect() {
  if (!sql) sql = neon(process.env.DATABASE_URL);
  return sql;
}

export async function createLink(code, target_url) {
  const db = connect();
  const row = await db`
    INSERT INTO links (code, target_url, click_count, last_clicked_at, created_at)
    VALUES (${code}, ${target_url}, 0, NULL, NOW())
    RETURNING code, target_url, click_count, last_clicked_at, created_at;
  `;
  return row[0];
}

export async function findByCode(code) {
  const db = connect();
  const row = await db`
    SELECT code, target_url, click_count, last_clicked_at, created_at
    FROM links
    WHERE code = ${code}
    LIMIT 1;
  `;
  return row[0] ?? null;
}

export async function getAllLinks() {
  const db = connect();
  return await db`
    SELECT code, target_url, click_count, last_clicked_at, created_at
    FROM links
    ORDER BY created_at DESC;
  `;
}

export async function getLinkStats(code) {
  return await findByCode(code);
}

export async function incrementClicks(code) {
  const db = connect();
  const row = await db`
    UPDATE links
    SET click_count = click_count + 1,
        last_clicked_at = NOW()
    WHERE code = ${code}
    RETURNING target_url, click_count, last_clicked_at;
  `;
  return row[0] ?? null;
}

export async function deleteLink(code) {
  const db = connect();
  const row = await db`
    DELETE FROM links
    WHERE code = ${code}
    RETURNING code;
  `;
  return row.length > 0;
}
