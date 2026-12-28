// Funzione privata eseguita ogni giorno dallo scheduler di Vercel (vedi "schedules" in vercel.json).
// Interroga il database così il progetto Supabase gratuito non va in pausa per inattività,
// e intanto elimina le stanze inattive da più di 30 giorni.
import { handleSchedule } from '@vercel/schedules';

export const POST = handleSchedule(async (metadata) => {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error('SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY mancanti');
  const res = await fetch(`${url}/rest/v1/rpc/cleanup_rooms`, {
    method: 'POST',
    headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ p_days: 30 }),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${text.slice(0, 200)}`);
  console.log(`keepalive ${metadata.executionId}: database attivo, stanze eliminate: ${text}`);
});
