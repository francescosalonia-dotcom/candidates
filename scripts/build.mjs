// Prepara public/ per il deploy statico:
//  - scrive public/config.js con URL e chiave pubblica (anon) di Supabase prese dalle variabili d'ambiente;
//  - copia la libreria supabase-js (build UMD) in public/vendor/.
// Senza variabili d'ambiente il gioco funziona comunque in modalità "stesso schermo".
import { mkdirSync, writeFileSync, copyFileSync, existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pub = join(root, 'public');

// .env.local / .env per lo sviluppo locale (non vengono mai pubblicati)
for (const f of ['.env.local', '.env']) {
  const p = join(root, f);
  if (!existsSync(p)) continue;
  for (const line of readFileSync(p, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  }
}

const env = (...names) => names.map((n) => process.env[n]).find((v) => v && v.trim()) || '';
const supabaseUrl = env('SUPABASE_URL', 'NEXT_PUBLIC_SUPABASE_URL', 'VITE_SUPABASE_URL');
const supabaseAnonKey = env('SUPABASE_ANON_KEY', 'SUPABASE_PUBLISHABLE_KEY', 'NEXT_PUBLIC_SUPABASE_ANON_KEY', 'NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY', 'VITE_SUPABASE_ANON_KEY');

writeFileSync(
  join(pub, 'config.js'),
  `/* generato da scripts/build.mjs — non modificare */\nwindow.CANDIDATES_CONFIG=${JSON.stringify({ supabaseUrl, supabaseAnonKey })};\n`
);

const umd = join(root, 'node_modules', '@supabase', 'supabase-js', 'dist', 'umd', 'supabase.js');
mkdirSync(join(pub, 'vendor'), { recursive: true });
if (existsSync(umd)) copyFileSync(umd, join(pub, 'vendor', 'supabase.js'));
else {
  console.warn('! @supabase/supabase-js non installato: eseguire npm install. La modalità online non sarà disponibile.');
  writeFileSync(join(pub, 'vendor', 'supabase.js'), '/* supabase-js assente */\n');
}

console.log(`config.js scritto — online ${supabaseUrl && supabaseAnonKey ? 'ATTIVO (' + new URL(supabaseUrl).host + ')' : 'non configurato (solo stesso schermo)'}`);
