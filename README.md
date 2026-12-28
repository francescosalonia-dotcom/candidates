# Candidates

**Gioca: https://candidates-brown.vercel.app**

Gioco da tavolo digitale sulle elezioni, per 2–4 giocatori, come web app installabile (PWA):

- **Stesso schermo**: come il prototipo originale, con schermata di passaggio tra i giocatori. Funziona anche offline e senza backend.
- **Online, multi-dispositivo**: ognuno gioca dal proprio telefono, tablet o PC. Si crea una stanza, si condivide il codice di 5 caratteri e ognuno vede solo la propria mano; i candidati sono visibili a tutti.

Stack: sito statico (HTML/CSS/JS senza framework) su **Vercel**, **Supabase** per le stanze (Postgres + RPC) e per il tempo reale (Realtime Broadcast + Presence).

```
public/                 sito pubblicato
  index.html
  css/style.css         stile del gioco
  css/online.css        stile di lobby, stanza e PWA
  js/game.js            motore e interfaccia (+ sezione "ONLINE" in fondo)
  js/net.js             trasporto: Supabase oppure backend locale di prova
  sw.js, manifest.webmanifest, icons/
  config.js, vendor/    generati dal build (non versionati)
supabase/migrations/    schema del database (tabella rooms + funzioni RPC)
scripts/build.mjs       genera config.js dalle variabili d'ambiente e copia supabase-js
scripts/serve.mjs       server statico per lo sviluppo
scripts/icons.mjs       rigenera le icone PNG dall'SVG
tests/rules.test.mjs    test delle regole sul motore, senza browser
tests/market.mjs        acquisti nel mercato, online e sullo stesso schermo (Playwright)
tests/e2e.mjs           test multi-dispositivo (Playwright, backend locale)
scripts/sim/            simulatore: partite tra bot, ripetibili, per il bilanciamento
original/               il prototipo hot-seat di partenza, invariato
```

## Come funziona l'online

Il motore del gioco è quello del prototipo: una sequenza di "prompt" asincroni (scegli una circoscrizione, un token…). Nella modalità online:

1. **Un dispositivo, l'host** (chi crea la stanza), esegue il motore.
2. A ogni cambiamento l'host trasmette sul canale Realtime `candidates:<CODICE>` lo stato della partita e il prompt in corso.
3. Ogni dispositivo mostra la partita **dal punto di vista del proprio giocatore**. Solo il giocatore a cui è rivolto il prompt vede i pulsanti; gli altri vedono "X sta decidendo…".
4. Quando un giocatore sceglie, il suo dispositivo invia la risposta all'host, che la convalida e fa avanzare la partita.
5. L'host salva l'ultimo checkpoint nel database (`save_state`). Se l'host si disconnette, dopo 6 secondi gli altri vedono **"Prendi il controllo"**: chi lo preme diventa host e la partita riparte dall'ultimo checkpoint. Chi ricarica la pagina con il link della stanza rientra al proprio posto.

Il database non è mai accessibile direttamente dal browser: la tabella `rooms` ha RLS attiva senza policy e tutto passa da funzioni `security definer` (`create_room`, `join_room`, `get_room`, `leave_room`, `save_state`, `claim_host`) che controllano chi può fare cosa.

### Salvare e riprendere le partite

- **Online**: ogni checkpoint della partita è salvato nel database. Chi esce con *Esci* lascia la partita salvata; ogni dispositivo ricorda le proprie stanze in **"Partite online salvate"** nella schermata iniziale. Per riprendere basta premere *Riprendi*, oppure entrare con il codice della stanza **usando lo stesso nome** con cui si giocava: funziona anche da un dispositivo diverso. Il primo che rientra senza host vede *Prendi il controllo* e la partita riparte dall'ultimo salvataggio.
- **Stesso schermo**: salvataggio automatico nel browser, con *Riprendi la partita salvata* all'avvio.

### Limiti noti (prototipo)

- **Informazioni nascoste non blindate**: lo stato completo, mani comprese, viaggia verso tutti i dispositivi e viene nascosto solo dall'interfaccia. Chi apre gli strumenti per sviluppatori può sbirciare. Per blindarlo bisognerebbe spostare il motore in una Supabase Edge Function e inviare a ognuno solo la sua vista.
- **Identità senza account**: ogni dispositivo ha un id casuale salvato nel browser e il codice della stanza fa da "chiave". Per un uso pubblico conviene attivare Supabase Auth (anche anonima) e legare i posti all'utente.
- **L'host deve restare aperto**: su telefono, se l'app dell'host va in background a lungo, la partita si ferma finché qualcuno non prende il controllo. Meglio usare come host un PC o un tablet.

## Sviluppo locale

```bash
npm install
```

```bash
npm run dev
```

- `http://localhost:5173/`: stesso schermo, e online se in `.env.local` ci sono le chiavi Supabase (vedi `.env.example`).
- `http://localhost:5173/?net=local`: **online simulato senza Supabase**. Ogni scheda dello stesso browser fa da dispositivo separato: crea la stanza in una scheda e apri il link della stanza in un'altra.

File unico da aprire nel browser, senza server (stesso schermo + online simulato tra schede):

```bash
node scripts/bundle.mjs
```

Genera `dist/candidates-prova.html`.

Test automatico (3 dispositivi simulati, mosse casuali, subentro dell'host). Richiede Playwright con Chromium (`npm i -D playwright` e poi `npx playwright install chromium`):

```bash
npm test
```

Con Chrome già installato si può evitare il download di Chromium: `PW_CHANNEL=chrome npm test`. I soli test delle regole non richiedono browser: `npm run test:rules`.

### Simulazioni di bilanciamento

```bash
npm run sim -- --games 1000 --players 2,3,4 --seed 1
```

Le partite tra bot dipendono solo dal seme, quindi sono ripetibili. Per confrontare due versioni delle regole sugli stessi mazzi iniziali:

```bash
git show main:public/js/game.js > /tmp/prima.js && npm run sim -- --games 1000 --file /tmp/prima.js
```

## Pubblicazione

Pubblicato su Vercel (progetto `candidates`, team personale) con Supabase dal marketplace di Vercel: ogni push su `main` ripubblica il sito e applica lo schema. I passi qui sotto servono per rifare l'installazione da zero.

Test della versione pubblicata (4 dispositivi, partita online, salva ed esci, ripresa): `node tests/live.mjs`.

### 1. GitHub

Crea un repository vuoto sull'account personale (ad esempio `candidates`), poi:

```bash
git remote add origin https://github.com/<UTENTE>/candidates.git
```

```bash
git push -u origin main
```

### 2. Supabase

1. Crea un progetto su [supabase.com](https://supabase.com) (account personale). La regione consigliata è `eu-central-1` (Francoforte).
2. Applica lo schema in uno di questi modi:
   - **SQL Editor**: incolla ed esegui `supabase/migrations/20261217000000_rooms.sql`;
   - **CLI**: `supabase link --project-ref <REF>` e poi `supabase db push`.
3. In *Project Settings → API* copia **Project URL** e **anon / publishable key**. Non usare mai la `service_role` key nel sito.
4. Realtime Broadcast e Presence funzionano senza configurazione aggiuntiva.
5. *(Facoltativo)* Pulizia automatica delle stanze inattive con pg_cron (*Database → Extensions → pg_cron*):
   ```sql
   select cron.schedule('candidates-cleanup', '17 4 * * *', $$select public.cleanup_rooms(14)$$);
   ```

### 2-bis. Supabase dal marketplace di Vercel (alternativa al punto 2)

Nel progetto Vercel: *Storage* (o *Integrations*) → *Supabase* → piano gratuito → collega al progetto. L'integrazione crea il database e imposta da sola `SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` e `POSTGRES_URL_NON_POOLING`. Al deploy successivo `scripts/migrate.mjs` applica lo schema automaticamente (nel log: `migrate: applicato …`).

### 3. Vercel

1. *Add New → Project*, importa il repository GitHub. `vercel.json` imposta già il build (`npm run build`) e la cartella di output (`public`).
2. In *Settings → Environment Variables* aggiungi, per Production e Preview:
   - `SUPABASE_URL` = Project URL
   - `SUPABASE_ANON_KEY` = anon / publishable key

   In alternativa puoi usare l'integrazione Supabase di Vercel: il build riconosce anche `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
3. Deploy. Nel log di build deve comparire `online ATTIVO (<progetto>.supabase.co)`.

Da CLI, in alternativa:

```bash
npx vercel link
```

```bash
npx vercel env add SUPABASE_URL
```

```bash
npx vercel env add SUPABASE_ANON_KEY
```

```bash
npx vercel --prod
```

### 4. Prova

Apri il sito da due dispositivi. Sul primo: *Gioca online… → Crea stanza*. Sul secondo: apri il link condiviso oppure inserisci il codice. L'host preme *Inizia la campagna*. Su iOS e Android, con *Aggiungi a schermata Home*, il gioco si apre a tutto schermo come un'app.
