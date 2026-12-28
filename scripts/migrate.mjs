// Applica lo schema del database durante il build (idempotente).
// Usa la stringa di connessione che l'integrazione Supabase di Vercel imposta (POSTGRES_URL_NON_POOLING / POSTGRES_URL)
// oppure SUPABASE_DB_URL. Senza nessuna di queste variabili non fa nulla.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
for (const f of ['.env.local', '.env']) {
  const p = join(root, f);
  if (!existsSync(p)) continue;
  for (const line of readFileSync(p, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  }
}
const url = ['SUPABASE_DB_URL', 'POSTGRES_URL_NON_POOLING', 'POSTGRES_URL'].map((k) => process.env[k]).find(Boolean);
if (!url) { console.log('migrate: nessuna connessione al database configurata, salto'); process.exit(0); }

const dir = join(root, 'supabase', 'migrations');
const files = readdirSync(dir).filter((f) => f.endsWith('.sql')).sort();
const local = /@(localhost|127\.0\.0\.1)|host=\//.test(url);
const client = new pg.Client({ connectionTimeoutMillis: 15000, connectionString: url.replace(/[?&]sslmode=[^&]*/, ''), ssl: local ? false : { rejectUnauthorized: false } });
try {
  await client.connect();
} catch (e) {
  // database irraggiungibile (es. progetto Supabase in pausa): il sito si pubblica comunque
  console.warn(`migrate: database non raggiungibile (${e.message}), schema non applicato in questo build`);
  process.exit(0);
}
try {
  for (const f of files) {
    await client.query(readFileSync(join(dir, f), 'utf8'));
    console.log('migrate: applicato', f);
  }
  await client.query("notify pgrst, 'reload schema'");
} finally {
  await client.end();
}
