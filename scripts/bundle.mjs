// Crea un file HTML unico per provare il gioco senza server: dist/candidates-prova.html
// Stesso schermo funziona sempre; "online" usa il backend locale (più schede dello stesso browser).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const r = (p) => readFileSync(new URL('../public/' + p, import.meta.url), 'utf8');
let html = r('index.html');
html = html
  .replace(/<link rel="manifest"[^>]*>\n/, '')
  .replace(/<link rel="(icon|apple-touch-icon)"[^>]*>\n/g, '')
  .replace('<link rel="stylesheet" href="/css/style.css">', () => `<style>${r('css/style.css')}</style>`)
  .replace('<link rel="stylesheet" href="/css/online.css">', () => `<style>${r('css/online.css')}</style>`)
  .replace('<script src="/config.js"></script>', '<script>window.CANDIDATES_CONFIG={forceLocal:true};</script>')
  .replace('<script src="/vendor/supabase.js"></script>\n', '')
  .replace('<script src="/js/net.js"></script>', () => `<script>${r('js/net.js')}</script>`)
  .replace('<script src="/js/game.js"></script>', () => `<script>${r('js/game.js')}</script>`)
  .replace(/<script>\nif\('serviceWorker'[\s\S]*?<\/script>\n/, '');
mkdirSync(new URL('../dist/', import.meta.url), { recursive: true });
writeFileSync(new URL('../dist/candidates-prova.html', import.meta.url), html);
console.log('dist/candidates-prova.html');
