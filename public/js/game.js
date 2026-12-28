{
const RAW={"cards": [["POL-001", "Afton Kato", 4, 2, 3, "V", "Versatile", ""], ["POL-002", "Dafina Galindo", 2, 4, 3, "B", "Versatile", ""], ["POL-003", "Elian Nguyen", 3, 3, 5, "B", "Versatile", ""], ["POL-004", "Tamar Otero", 5, 3, 3, "V", "Versatile", ""], ["POL-005", "Arevik Hassan", 3, 4, 4, "V", "Versatile", ""], ["POL-006", "Zeno Ulysse", 3, 3, 2, "B", "Versatile", ""], ["POL-007", "Abdiel Salcedo", 4, 3, 4, "R", "Versatile", ""], ["POL-008", "Zuleika Garmendia", 2, 2, 3, "V", "Versatile", ""], ["POL-009", "Pavel Raina", 3, 3, 4, "R", "Versatile", ""], ["POL-010", "Beren Valente", 2, 3, 3, "B", "Versatile", ""], ["POL-011", "Dervla Inoue", 3, 3, 1, "R", "Versatile", ""], ["POL-012", "Oskar Tchou", 1, 3, 3, "V", "Versatile", ""], ["POL-013", "Hedi Ferraro", 4, 3, 2, "B", "Versatile", ""], ["POL-014", "Vilhelm Tanaka", 4, 4, 3, "R", "Versatile", ""], ["POL-015", "Edda Rizzo", 2, 3, 4, "B", "Versatile", ""], ["POL-016", "Rasmus Hara", 3, 2, 2, "R", "Versatile", ""], ["POL-017", "Eman Cossu", 3, 5, 3, "R", "Versatile", ""], ["POL-018", "Casimir Mbaye", 3, 2, 3, "R", "Versatile", ""], ["POL-019", "Anouk Ofori", 3, 2, 4, "R", "Versatile", ""], ["POL-020", "Olena Zamora", 3, 4, 3, "V", "Versatile", ""], ["POL-021", "Hugo Jabari", 4, 3, 3, "V", "Versatile", ""], ["POL-022", "Xanthe Dufresne", 2, 3, 2, "V", "Versatile", ""], ["POL-023", "Xenia Atwood", 3, 1, 3, "B", "Versatile", ""], ["POL-024", "Hannelore Fabbri", 3, 4, 2, "B", "Versatile", ""], ["POL-025", "Shirin Lin", 5, 4, 4, "V", "Mixed", "M1"], ["POL-026", "Agata Bonfim", 4, 4, 2, "V", "Mixed", "M2"], ["POL-027", "Aisling Makino", 4, 2, 4, "V", "Mixed", "M3"], ["POL-028", "Aven Uchimura", 3, 1, 2, "V", "Mixed", "M1"], ["POL-029", "Leocadia Abascal", 5, 4, 3, "R", "Mixed", "M2"], ["POL-030", "Blaise Haddad", 5, 1, 3, "R", "Mixed", "M3"], ["POL-031", "Hilda Mendez", 5, 2, 2, "R", "Mixed", "M1"], ["POL-032", "Uma Paredes", 5, 2, 3, "B", "Mixed", "M2"], ["POL-033", "Yara Barone", 5, 4, 2, "V", "Mixed", "M3"], ["POL-034", "Bastien Balogun", 4, 1, 2, "B", "Mixed", "M1"], ["POL-035", "Nadim Dube", 1, 2, 3, "V", "Mixed", "M2"], ["POL-036", "Priya Neri", 2, 5, 2, "R", "Mixed", "M3"], ["POL-037", "Eris Wainwright", 2, 1, 3, "R", "Mixed", "M1"], ["POL-038", "Ciro Franchi", 1, 4, 3, "V", "Mixed", "M2"], ["POL-039", "Rhea Fedorov", 4, 1, 4, "R", "Mixed", "M3"], ["POL-040", "Dunya Sembene", 2, 1, 2, "V", "Mixed", "M1"], ["POL-041", "Sacha Vukovic", 2, 5, 4, "B", "Mixed", "M2"], ["POL-042", "Sumire Watanabe", 1, 3, 2, "B", "Mixed", "M3"], ["POL-043", "Quintin Briseno", 5, 5, 3, "V", "Mixed", "M1"], ["POL-044", "Thalia Karam", 4, 5, 4, "V", "Mixed", "M2"], ["POL-045", "Jovita Thorsen", 2, 1, 4, "B", "Mixed", "M3"], ["POL-046", "Bruna Halberg", 3, 4, 1, "B", "Mixed", "M1"], ["POL-047", "Yori Mbeki", 1, 2, 4, "B", "Mixed", "M2"], ["POL-048", "Beatriz Ghosh", 3, 5, 2, "R", "Mixed", "M3"], ["POL-049", "Caius Leto", 3, 1, 4, "V", "Mixed", "M1"], ["POL-050", "Noura Tam", 1, 3, 4, "R", "Mixed", "M2"], ["POL-051", "Tristao Quaye", 2, 3, 1, "R", "Mixed", "M3"], ["POL-052", "Clement Jorgensen", 4, 3, 5, "R", "Mixed", "M1"], ["POL-053", "Benedek Toure", 1, 3, 5, "V", "Mixed", "M2"], ["POL-054", "Orla Sandoval", 5, 3, 5, "V", "Mixed", "M3"], ["POL-055", "Abir Hasegawa", 4, 2, 2, "V", "Mixed", "M1"], ["POL-056", "Calista Maseko", 5, 2, 4, "R", "Mixed", "M2"], ["POL-057", "Esme Gatti", 2, 2, 4, "B", "Mixed", "M3"], ["POL-058", "Claudette Pires", 4, 2, 5, "B", "Mixed", "M1"], ["POL-059", "Safiya Elbaz", 2, 4, 2, "B", "Mixed", "M2"], ["POL-060", "Tenzin Sen", 4, 5, 3, "R", "Mixed", "M3"], ["POL-061", "Noemi Wozniak", 2, 4, 4, "B", "Mixed", "M1"], ["POL-062", "Asha VanDijk", 4, 1, 3, "V", "Mixed", "M2"], ["POL-063", "Riku Loureiro", 3, 5, 5, "R", "Mixed", "M3"], ["POL-064", "Yasmin Forster", 1, 4, 2, "R", "Mixed", "M1"], ["POL-065", "Gaia Guo", 3, 2, 5, "B", "Mixed", "M2"], ["POL-066", "Wiktor Batiste", 1, 4, 4, "V", "Mixed", "M3"], ["POL-067", "Elodie Ramirez", 3, 5, 4, "R", "Mixed", "M1"], ["POL-068", "Ansel Malhotra", 3, 1, 5, "R", "Mixed", "M2"], ["POL-069", "Zahra Endo", 2, 3, 5, "V", "Mixed", "M3"], ["POL-070", "Anwen Bialek", 3, 1, 1, "R", "Mixed", "M1"], ["POL-071", "Nils Asante", 1, 3, 1, "B", "Mixed", "M2"], ["POL-072", "Dario Giordano", 5, 3, 2, "V", "Mixed", "M3"], ["POL-073", "Katalin MacLeod", 1, 1, 3, "B", "Mixed", "M1"], ["POL-074", "Salome Deshmukh", 1, 2, 2, "B", "Mixed", "M2"], ["POL-075", "Kiyomi Gajic", 2, 2, 5, "R", "Mixed", "M3"], ["POL-076", "Gwen Macias", 4, 4, 4, "B", "Mixed", "M1"], ["POL-077", "Dima Suzuki", 5, 3, 1, "R", "Mixed", "M2"], ["POL-078", "Araceli Delacroix", 3, 2, 1, "B", "Mixed", "M3"], ["POL-079", "Valeria Lutz", 3, 5, 1, "B", "Mixed", "M1"], ["POL-080", "Wilma Stenberg", 2, 2, 2, "V", "Mixed", "M2"], ["POL-081", "Tiago Nadeau", 2, 5, 3, "R", "Mixed", "M3"], ["POL-082", "Farah Varga", 1, 5, 3, "B", "Mixed", "M1"], ["POL-083", "Violetta Song", 4, 4, 1, "R", "Mixed", "M2"], ["POL-084", "Laleh Silva", 2, 4, 1, "B", "Mixed", "M3"], ["POL-085", "Fionn Avellan", 4, 5, 2, "B", "Mixed", "M1"], ["POL-086", "Galen Mistry", 3, 4, 5, "B", "Mixed", "M2"], ["POL-087", "Nerea Schreiber", 5, 3, 4, "R", "Mixed", "M3"], ["POL-088", "Lucan Matsuda", 4, 4, 5, "V", "Mixed", "M1"], ["POL-089", "Romina Benvenga", 4, 3, 1, "V", "Mixed", "M2"], ["POL-090", "Cosimo Rinaldi", 2, 2, 1, "V", "Mixed", "M3"], ["POL-091", "Sabine O'Rourke", 5, 1, 2, "V", "Polarized", "S2"], ["POL-092", "Imani Brambilla", 2, 5, 1, "R", "Polarized", "S3"], ["POL-093", "Maira Hoxha", 1, 1, 2, "B", "Polarized", "S3"], ["POL-094", "Freja Idrissi", 1, 4, 5, "V", "Polarized", "S1"], ["POL-095", "Rania Sarkis", 1, 2, 5, "B", "Polarized", "S2"], ["POL-096", "Isandro Zoric", 1, 1, 1, "R", "Polarized", "S1"], ["POL-097", "Leandro Park", 5, 1, 5, "B", "Polarized", "S1"], ["POL-098", "Boris Tarek", 2, 5, 5, "V", "Polarized", "S3"], ["POL-099", "Rafael Gallo", 2, 1, 1, "B", "Polarized", "S4"], ["POL-100", "Tadeo Jeong", 4, 1, 5, "V", "Polarized", "S3"], ["POL-101", "Lisbet Oishi", 5, 5, 5, "V", "Polarized", "S1"], ["POL-102", "Brio Rodrigues", 4, 5, 5, "R", "Polarized", "S1"], ["POL-103", "Fabian Figueiredo", 5, 5, 2, "V", "Polarized", "S1"], ["POL-104", "Hana Saldana", 5, 2, 1, "B", "Polarized", "S2"], ["POL-105", "Aiko Marquez", 1, 1, 5, "B", "Polarized", "S2"], ["POL-106", "Cleo Villanueva", 5, 5, 4, "B", "Polarized", "S1"], ["POL-107", "Arlette Cadogan", 1, 2, 1, "R", "Polarized", "S2"], ["POL-108", "Carina Khoury", 2, 1, 5, "B", "Polarized", "S4"], ["POL-109", "Aurel Jankovic", 5, 4, 1, "B", "Polarized", "S2"], ["POL-110", "Tove Chabert", 1, 4, 1, "R", "Polarized", "S1"], ["POL-111", "Keziah Echevarria", 1, 5, 5, "V", "Polarized", "S1"], ["POL-112", "Asima Sakamoto", 1, 1, 4, "R", "Polarized", "S2"], ["POL-113", "Ayana Marceau", 5, 2, 5, "V", "Polarized", "S1"], ["POL-114", "Carmen Djordjevic", 4, 5, 1, "R", "Polarized", "S2"], ["POL-115", "Senna Borodin", 5, 5, 1, "R", "Polarized", "S1"], ["POL-116", "Cecile Volkov", 1, 5, 4, "V", "Polarized", "S4"], ["POL-117", "Vesper Gjelstad", 5, 1, 1, "B", "Polarized", "S3"], ["POL-118", "Wafa Kwon", 5, 4, 5, "V", "Polarized", "S4"], ["POL-119", "Isolde Shankar", 4, 1, 1, "R", "Polarized", "S1"], ["POL-120", "Marcell Mehta", 1, 5, 1, "R", "Polarized", "S3"]], "cfg": [["CFG-01", 2, 3, 5], ["CFG-02", 4, 2, 5], ["CFG-03", 1, 2, 2], ["CFG-04", 5, 2, 2], ["CFG-05", 5, 5, 4], ["CFG-06", 3, 5, 3], ["CFG-07", 5, 2, 1], ["CFG-08", 3, 3, 1], ["CFG-09", 4, 5, 4], ["CFG-10", 1, 3, 4], ["CFG-11", 3, 2, 4], ["CFG-12", 1, 1, 1], ["CFG-13", 5, 4, 3], ["CFG-14", 2, 4, 5], ["CFG-15", 1, 2, 3], ["CFG-16", 5, 1, 1], ["CFG-17", 3, 3, 5], ["CFG-18", 2, 5, 1], ["CFG-19", 4, 3, 1], ["CFG-20", 5, 5, 5], ["CFG-21", 5, 3, 2], ["CFG-22", 1, 1, 2], ["CFG-23", 2, 4, 1], ["CFG-24", 2, 1, 2], ["CFG-25", 2, 3, 4], ["CFG-26", 4, 1, 5], ["CFG-27", 3, 4, 1], ["CFG-28", 4, 4, 3], ["CFG-29", 1, 4, 4], ["CFG-30", 3, 4, 2], ["CFG-31", 3, 5, 2], ["CFG-32", 4, 5, 3], ["CFG-33", 2, 2, 3], ["CFG-34", 3, 1, 3], ["CFG-35", 2, 2, 4], ["CFG-36", 5, 1, 5], ["CFG-37", 1, 5, 5], ["CFG-38", 1, 3, 3], ["CFG-39", 4, 1, 4], ["CFG-40", 4, 4, 2]]};
const CARD={};RAW.cards.forEach(([id,n,e,d,x,a,f,ef])=>CARD[id]={id,n,v:[e,d,x],a,f,e:ef});
const CFG=RAW.cfg;
const EFF={
M1:{n:'Riserva organizzativa',t:'Al piazzamento prendi 1 token a scelta dalla riserva comune.'},
M2:{n:'Rete di informatori',t:'Al piazzamento sali di 1 nella forza nei ballottaggi (se sei già primo, prendi 1 token a scelta).'},
M3:{n:'Portavoce parlamentare',t:'Al piazzamento aggiungi 1 preferenza alla legge elettorale che scegli.'},
S1:{n:'Mandato popolare',t:'Al piazzamento sposta di 1 livello un indicatore della sua circoscrizione verso il valore del politico; raccogli il token attraversato.'},
S2:{n:'Rete territoriale',t:'Al piazzamento sposta di 1 livello un indicatore di un’altra circoscrizione aperta dello stesso territorio verso il valore del politico, senza token.'},
S3:{n:'Macchina elettorale',t:'Se un avversario vince 3 assi su 3 nella sua circoscrizione, ottiene al massimo 2 punti.'},
S4:{n:'Leadership carismatica',t:'Se vince 2 assi su 3 ottiene 3 punti invece di 2 (non se il proprietario ha dichiarato l’elezione anticipata).'}};
const TL={
P0:{n:'Presidio economico',t:'1 volta per round, dopo Influenzare: uno scatto in più sull’asse economico (raccogli il token).'},
P1:{n:'Presidio dei diritti',t:'1 volta per round, dopo Influenzare: uno scatto in più sull’asse dei diritti civili (raccogli il token).'},
P2:{n:'Presidio internazionale',t:'1 volta per round, dopo Influenzare: uno scatto in più sull’asse di politica estera (raccogli il token).'},
P3:{n:'Reclutamento mirato',t:'1 volta per round, in Selezionare: −1 token sul primo politico a pagamento che prendi.'},
P4:{n:'Scuola quadri',t:'1 volta per round, a fine turno se hai fatto Selezionare: guarda le prime 2 carte del mazzo, tienine una e scarta l’altra.'},
P5:{n:'Rete di volontari',t:'1 volta per round, dopo Candidare: ottieni 1 token del colore che scegli.'},
P6:{n:'Osservatorio elettorale',t:'1 volta per round: paga 1 token e sali di 1 nella forza nei ballottaggi.'},
P7:{n:'Comitati locali',t:'1 volta per round, dopo Candidare: sposta di 1 un indicatore della circoscrizione in cui hai candidato (senza token).'},
P8:{n:'Rete di alleanze',t:'1 volta per round, con Giallo 3: una preferenza in più alla stessa legge.'},
I0:{n:'Organizzazione federale',t:'Ricevi 3 segnalini. A inizio di un round successivo: 1 segnalino + 1 token per +1 iniziativa (max 1 per round).'},
I1:{n:'Campagna integrata',t:'1 volta per round, dopo Influenzare: fino a 2 scatti extra in due circoscrizioni diverse (senza token).'},
I2:{n:'Coalizione territoriale',t:'1 volta per round, con Candidare: candida un secondo politico dalla mano in un’altra circoscrizione dello stesso territorio.'},
I3:{n:'Agenda trasversale',t:'1 volta per round, gratis: restituisci 2 token di colori diversi e prendi 2 token del terzo colore.'},
I4:{n:'Opposizione organizzata',t:'1 volta per round, dopo Rosa 3: esegui anche l’altra delle due opzioni.'},
I5:{n:'Convergenza programmatica',t:'1 volta per round, quando dichiari un’elezione anticipata dove hai un candidato: fino a 2 scatti su quella circoscrizione prima del conteggio (senza token).'}};
const TRK={
Y:{2:'Gratis: sposta di 1 livello un indicatore qualsiasi (senza token)',3:'Azione: 1 preferenza a una legge elettorale',5:'Gratis: metti da parte un politico dalla mano (conta per l’affiliazione)',6:'Azione: elezione anticipata in una circoscrizione con almeno 2 candidati'},
P:{2:'Gratis: scambia politici della mano con quelli del mercato (1 a 1)',3:'Azione: sali di 1 nella forza nei ballottaggi oppure sposta/scambia tuoi candidati',5:'Gratis: candida un politico dalla mano',6:'Azione: rimuovi un politico avversario (il proprietario può sostituirlo)'},
B:{2:'Gratis: scarta politici dal mercato; le carte nuove arrivano a fine turno',3:'Azione: prendi un Posizionamento politico e sali di 1 nella forza nei ballottaggi',5:'Gratis: pesca 2 politici, candidane 1 e scarta l’altro',6:'Azione: prendi un’Idea cardine'}};
const COLS='YPB',COLN={Y:'Giallo',P:'Rosa',B:'Nero'};
const AXN=['Economia','Diritti civili','Politica estera'],AXS=['Eco','Dir','Est'];
const AFS={R:['Rossa','▲'],B:['Blu','●'],V:['Verde','◆']};
const TERR=[{id:'A',n:'Piccolo A',k:2},{id:'B',n:'Piccolo B',k:2},{id:'M',n:'Medio',k:3},{id:'G',n:'Grande',k:5}];
const CNAMES={A:['Valmora','Rocca Alta'],B:['Portolano','Isola Bianca'],M:['Campolungo','Valcorvo','Ventaria'],G:['Capitale Nord','Capitale Sud','Riviera','Colline','Bassopiano']};
const LAWS={S:'Territori piccoli',M:'Territorio medio',G:'Territorio grande'};
const LAWD={S:'4 + 4 punti a chi prevale in Piccolo A e in Piccolo B',M:'8 punti a chi prevale nel territorio Medio',G:'8 punti a chi prevale nel territorio Grande'};
const COST=[0,1,1,2,2],ROUNDS=10,BASE=3,HAND=5,START_HAND=1;
const PCOL=[['Arancio','#e0701f'],['Viola','#7a52cc'],['Turchese','#0f9aa0'],['Ardesia','#5a6b80']];
/* bonus finali: legge (S vale per ciascuno dei due territori piccoli), affiliazione, equilibrio */
const FINALB={law:{S:4,M:8,G:8},aff:n=>n>=8?5:n>=4?n-3:0,eq:n=>Math.min(4,Math.floor(n/3))};
/* valori delle regole 1-5: servono solo a rivedere le partite già concluse */
const FINALB_OLD={law:{S:3,M:6,G:6},aff:n=>n>=8?4:n>=5?n-4:0,eq:n=>n>=15?4:n>=12?3:n>=9?2:n>=6?1:0};
const finalB=()=>(S.v||1)>=6?FINALB:FINALB_OLD;
const KEY='elezioni-proto-v1';
/* versione delle regole, salvata in S.v: 1 = prototipo, 2 = mercato che si riempie a fine turno,
   3 = punti per asse vinto e forza nei ballottaggi, 4 = candidature palesi ed effetti al piazzamento,
   5 = elezioni intermedie dopo il round 5, 6 = bonus finali più alti e intermedie al round midRound */
const RULES=6;
/* round delle intermedie: con più giocatori ci sono più circoscrizioni contese e si vota prima */
const midRound=n=>n>2?4:5,midR=()=>S.midR||5;

let S=null,P=null,stable=null,undo=[],acting=false,xo=null,PSEQ=0;
/* stato della modalità online (vedi sezione "online" in fondo) */
const NET={on:false,host:false,code:null,seat:null,hostSeat:0,seatIds:[],seats:[],presence:[],status:'offline',ch:null,me:null,seq:0,lastSeq:-1,stable:null,stableSent:null,fx:[],saveT:0,cpSeq:0,wasMine:false};
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const pl=i=>S.players[i], NP=()=>S.players.length, tot=r=>r.Y+r.P+r.B;
const pc=i=>PCOL[i][1];
const has=(i,t)=>pl(i).tiles.includes(t);
const CANCEL=new Error('cancel');
const log=t=>{S.logN=(S.logN||0)+1;S.log.push({id:S.logN,r:S.round,t});if(S.log.length>250)S.log.shift()};
const fx=new Map(),bump=k=>{fx.set(k,performance.now());if(NET.on&&NET.host)NET.fx.push(k)};
const fxc=k=>{const t=fx.get(k);if(t==null)return'';if(performance.now()-t>1500){fx.delete(k);return''}return' bump'};
let ui={tiles:true,log:true};
const cn=ci=>S.circs[ci].name;
const surname=n=>n.split(' ').slice(1).join(' ')||n;

function newGame(names,hidden){
  const deck=shuffle(Object.keys(CARD));
  const cfg=shuffle(CFG.slice()).slice(0,12);
  const circs=[];let j=0;
  TERR.forEach(t=>CNAMES[t.id].forEach(n=>{const c=cfg[j++];circs.push({name:n,terr:t.id,cfg:c[0],v:[c[1],c[2],c[3]],links:[[1,1,1,1],[1,1,1,1],[1,1,1,1]],cands:[],closed:false,res:null})}));
  const players=names.map((n,i)=>({name:n,hand:deck.splice(0,START_HAND),res:{Y:1,P:1,B:1},tr:{Y:0,P:0,B:0},spent:{Y:0,P:0,B:0},tiles:[],init:0,passed:false,aside:[],used:{},org:0,i0r:0}));
  const tilesAvail={};Object.keys(TL).forEach(t=>tilesAvail[t]=t[0]==='P'&&names.length>2?2:1);
  S={v:RULES,hidden,players,circs,deck,discard:[],market:deck.splice(0,COST.length),tilesAvail,laws:{S:0,M:0,G:0},law:'SMG'[rnd(3)],round:1,phase:'roundStart',midR:midRound(players.length),order:shuffle(names.map((_,i)=>i)),turnPos:0,turn:null,viewer:null,log:[],noCancel:false};
  S.rank=S.order.slice().reverse();
  log(`Nuova partita: ${names.length} giocatori. Legge iniziale in vigore: ${LAWS[S.law]}.`);
  log(`Forza nei ballottaggi, dal più forte: ${S.rank.map(i=>pl(i).name).join(', ')}.`);
}
function drawCard(){if(!S.deck.length&&S.discard.length){S.deck=shuffle(S.discard);S.discard=[];log('Il mazzo esaurito viene ricostituito dagli scarti.')}return S.deck.pop()||null}
function refillMarket(){S.market=S.market.filter(x=>x);while(S.market.length<COST.length){const c=drawCard();if(!c)break;S.market.push(c);S.noCancel=true}}
/* I posti svuotati restano vuoti (null) fino a fine turno, così posizioni e prezzi non cambiano. */
const mktSlots=()=>S.market.map((c,i)=>c?i:-1).filter(i=>i>=0);
const mktPrice=(pid,i)=>COST[i]-(COST[i]>0&&has(pid,'P3')&&!pl(pid).used.P3?1:0);
const mktBuyable=pid=>mktSlots().filter(i=>mktPrice(pid,i)<=tot(pl(pid).res)).map(i=>'m:'+i);
function addPref(l,n=1){S.laws[l]+=n;bump('law:'+l);if(S.laws[l]>S.laws[S.law]){S.law=l;flash(`Nuova legge in vigore: ${LAWS[l]}`);log(`La legge in vigore diventa: ${LAWS[l]}.`)}}
function moveInd(ci,a,d,collector){
  const c=S.circs[ci],v=c.v[a],nv=v+d;if(c.closed||nv<1||nv>5)return false;
  const l=Math.min(v,nv)-1;let got='';
  bump(`lv:${ci}:${a}`);if(collector!=null&&c.links[a][l]){c.links[a][l]=0;pl(collector).res[COLS[a]]++;bump(`res:${collector}:${COLS[a]}`);got=` e raccoglie 1 token ${COLN[COLS[a]]}`}
  c.v[a]=nv;log(`${collector!=null?pl(collector).name:'Indicatore'}: ${AXN[a]} a ${c.name} ${v}→${nv}${got}.`);return true;
}
const legalC=pid=>S.circs.map((c,i)=>i).filter(i=>!S.circs[i].closed&&!S.circs[i].cands.some(k=>k.pid===pid));
/* Le candidature sono palesi: l'effetto del politico scatta al piazzamento, una sola volta. Spostarlo o scambiarlo non lo riattiva. */
async function placeCand(pid,id,ci){const p=pl(pid);p.hand=p.hand.filter(h=>h!==id);S.circs[ci].cands.push({pid,c:id});bump('circ:'+ci);bump('cand:'+id);log(`${p.name} candida ${CARD[id].n} a ${cn(ci)}.`);await placeFx(pid,id,ci)}
function allCands(f){const r=[];S.circs.forEach((c,ci)=>{if(c.closed)return;c.cands.forEach(k=>{if(f(k,ci))r.push({ci,k})})});return r}

/* Forza nei ballottaggi: S.rank elenca i giocatori dal più forte al più debole, senza ex aequo. */
const force=i=>S.rank?S.rank.indexOf(i):0;
/* Sale di 1 scambiandosi di posto con chi sta subito sopra. Chi è già primo prende 1 token a scelta. */
async function climb(pid,why){
  const p=pl(pid),n=force(pid);
  if(n>0){const o=S.rank[n-1];S.rank[n-1]=pid;S.rank[n]=o;bump('rank:'+pid);log(`${p.name} supera ${pl(o).name} nella forza nei ballottaggi (${why}).`);return}
  const c=await pickColor(pid,`${why}: sei già il più forte nei ballottaggi, quindi prendi 1 token a scelta`);p.res[c]++;bump(`res:${pid}:${c}`);log(`${p.name} è già il più forte nei ballottaggi e prende 1 token ${COLN[c]} (${why}).`);
}
const TIEBY={near:'più vicino',dist:'parità decisa dalla distanza totale',force:'parità decisa dalla forza nei ballottaggi'};
/* Chi vince ogni asse: 1) il più vicino, 2) la distanza totale minore, 3) la forza nei ballottaggi. ks: candidati da confrontare, uno per giocatore. */
function evalC(ci,ks){
  if(!ks.length)return null;const c=S.circs[ci];
  const D=ks.map(k=>[0,1,2].map(a=>Math.abs(CARD[k.c].v[a]-c.v[a]))),T=D.map(d=>d[0]+d[1]+d[2]);
  const low=(js,f)=>{const m=Math.min(...js.map(f));return js.filter(j=>f(j)===m)};
  const axW=[],axBy=[],won=ks.map(()=>0);
  for(let a=0;a<3;a++){
    let js=low(ks.map((_,j)=>j),j=>D[j][a]),by='near';
    if(js.length>1){js=low(js,j=>T[j]);by='dist'}
    if(js.length>1){js=low(js,j=>force(ks[j].pid));by='force'}
    won[js[0]]++;axW.push(ks[js[0]].pid);axBy.push(by);
  }
  const b=ks.map((_,j)=>j).sort((x,y)=>won[y]-won[x]||T[x]-T[y]||force(ks[x].pid)-force(ks[y].pid))[0];
  return{pid:ks[b].pid,axes:won[b],axW,axBy};
}
/* Punti di ciascun giocatore: 1 per asse vinto, corretti da Macchina elettorale, Leadership carismatica ed elezione anticipata. */
function pointsC(ks,r,decl){
  const by={},notes=[];
  ks.forEach(k=>{
    const n=r.axW.filter(x=>x===k.pid).length;if(!n)return;let pts=n;
    if(n===3){const s3=ks.find(x=>x.pid!==k.pid&&CARD[x.c].e==='S3');if(s3){pts=2;notes.push(`Macchina elettorale di ${CARD[s3.c].n}: ${pl(k.pid).name} ottiene al massimo 2 punti`)}}
    if(n===2&&CARD[k.c].e==='S4'&&decl!==k.pid){pts=3;notes.push(`Leadership carismatica: ${pl(k.pid).name} ottiene 3 punti`)}
    if(decl===k.pid&&pts>2){pts=2;notes.push('elezione anticipata: massimo 2 punti per chi la dichiara')}
    by[k.pid]=pts;
  });
  return{by,notes};
}
const byList=by=>Object.keys(by).map(Number).sort((a,b)=>by[b]-by[a]||force(a)-force(b));
function resolveC(ci,decl){
  const c=S.circs[ci],r=evalC(ci,c.cands);let res={win:null,by:{},axes:0,notes:[]};
  if(r)res=Object.assign({win:r.pid,axes:r.axes,axW:r.axW,axBy:r.axBy},pointsC(c.cands,r,decl));
  c.closed=true;c.res=res;bump('circ:'+ci);
  log(res.win==null?`${c.name}: nessun candidato, nessun punto.`:`${c.name}: ${byList(res.by).map(i=>`${pl(i).name} ${res.by[i]}`).join(', ')} punti${res.notes.length?' — '+res.notes.join('; '):''}.`);
  return res;
}
function ctrl(ci){const c=S.circs[ci];if(c.closed||c.cands.length<2)return null;const r=evalC(ci,c.cands);return Object.assign(r,pointsC(c.cands,r,null))}
/* i risultati salvati prima delle regole 3 hanno un solo vincitore con i suoi punti (win, pts) */
const ptsIn=(c,i)=>!c.res?0:c.res.by?c.res.by[i]||0:c.res.win===i?c.res.pts:0;
const lockedPts=(i,t)=>S.circs.reduce((s,c)=>s+(t&&c.terr!==t?0:ptsIn(c,i)),0);

/* Elezioni intermedie: votano solo le circoscrizioni aperte con almeno 2 candidati, che restano aperte.
   Punti ridotti (3 assi → 2, 2 → 1, 1 → 0) e bonus di legge ridotto; Macchina elettorale e Leadership carismatica non si applicano. */
const MIDP=[0,0,1,2],MIDLAW={S:1,M:3,G:3};
function midterm(){
  const zero=()=>S.players.map(()=>0),m={law:S.law,circ:zero(),bonus:zero(),list:[]},terr={};
  S.circs.forEach((c,ci)=>{
    if(c.closed||c.cands.length<2)return;const r=evalC(ci,c.cands),by={};
    c.cands.forEach(k=>{const n=MIDP[r.axW.filter(x=>x===k.pid).length];if(n){by[k.pid]=n;m.circ[k.pid]+=n;(terr[c.terr]=terr[c.terr]||zero())[k.pid]+=n}});
    m.list.push({ci,by,axW:r.axW,axBy:r.axBy});
  });
  (S.law==='S'?['A','B']:[S.law]).forEach(t=>{const s=terr[t];if(!s)return;const mx=Math.max(...s);m.bonus[S.rank.find(i=>s[i]===mx)]+=MIDLAW[S.law]});
  return m;
}
const midPts=i=>S.mid?S.mid.circ[i]+S.mid.bonus[i]:0;

function scores(){
  const rows=S.players.map((p,i)=>({i,local:lockedPts(i),mid:midPts(i),law:0,aff:0,eq:0,won:S.circs.filter(c=>c.res&&c.res.win===i).length,affN:0,minS:Math.min(p.spent.Y,p.spent.P,p.spent.B)}));
  const award=(t,amt)=>{const s=S.players.map((_,i)=>lockedPts(i,t)),m=Math.max(...s);if(m<=0)return;const w=s.map((v,i)=>v===m?i:-1).filter(i=>i>=0);
    if(!S.rank){w.forEach(i=>rows[i].law+=Math.floor(amt/w.length));return} // partite concluse con le regole precedenti
    rows[w.sort((a,b)=>force(a)-force(b))[0]].law+=amt};
  const B=finalB();if(S.law==='S'){award('A',B.law.S);award('B',B.law.S)}else award(S.law,B.law[S.law]);
  S.players.forEach((p,i)=>{const cnt={R:0,B:0,V:0};S.circs.forEach(c=>c.cands.forEach(k=>{if(k.pid===i)cnt[CARD[k.c].a]++}));p.aside.forEach(id=>cnt[CARD[id].a]++);rows[i].affN=Math.max(cnt.R,cnt.B,cnt.V);rows[i].aff=B.aff(rows[i].affN);rows[i].eq=B.eq(rows[i].minS)});
  rows.forEach(r=>r.tot=r.local+r.mid+r.law+r.aff+r.eq);return rows;
}
const standings=()=>scores().sort((a,b)=>b.tot-a.tot||b.won-a.won||force(a.i)-force(b.i));

/* ---------- prompt system ---------- */
function ask(o){return new Promise((res,rej)=>{P=Object.assign({keys:[],buttons:[],sel:[]},o);P.seq=++PSEQ;P.ks=new Set(P.keys);P.res=res;P.rej=rej;render()})}
document.addEventListener('click',e=>{
  if(!P||(NET.on&&!iAnswer()))return;let el=e.target.closest('[data-k]');
  while(el){const k=el.dataset.k;
    if(k==='cancel'){const r=P.rej;P=null;r(CANCEL);return}
    if(P.ks.has(k)||P.buttons.some(b=>b.k===k&&!b.dis)){e.preventDefault();const r=P.res;P=null;r(k);return}
    el=el.parentElement&&el.parentElement.closest('[data-k]')}
});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-k][tabindex]')){e.preventDefault();e.target.click()}});
async function handoff(pid,title,sub,recap){
  if(!S.hidden){S.viewer=pid;return}
  if(S.viewer===pid)return;
  S.viewer=null;await ask({ov:{pid,title,sub,recap},buttons:[{k:'ready',l:`Sono ${pl(pid).name}: mostra`}]});S.viewer=pid;
}
const modal=(title,html,btn='Chiudi',who)=>ask({who,modal:{title,html},buttons:[{k:'ok',l:btn,cls:'go'}]});
async function pickColor(pid,text,skip){const k=await ask({who:pid,text,buttons:[...COLS].map(c=>({k:'col:'+c,l:COLN[c],cls:'tk '+c})).concat(skip?[{k:'skip',l:'Salta'}]:[])});return k==='skip'?null:k.slice(4)}
async function payTokens(pid,n,why){const p=pl(pid);while(n>0){const av=[...COLS].filter(c=>p.res[c]>0);if(!av.length)throw new Error('token insufficienti');let c=av[0];if(av.length>1){const k=await ask({who:pid,text:`${why}: scegli il colore del token da pagare (ne mancano ${n})`,keys:av.map(c=>`r:${pid}:${c}`),buttons:av.map(c=>({k:`r:${pid}:${c}`,l:`${COLN[c]} (${p.res[c]})`,cls:'tk '+c}))});c=k.split(':')[2]}p.res[c]--;n--}}
async function pickLaw(pid,text,skip){const k=await ask({who:pid,text,keys:Object.keys(LAWS).map(l=>'l:'+l),buttons:Object.keys(LAWS).map(l=>({k:'l:'+l,l:LAWS[l]})).concat(skip?[{k:'skip',l:'Salta'}]:[])});return k==='skip'?null:k.slice(2)}
async function pickStep(pid,{text,fc,fa,toward,collect,done}){
  const keys=[];S.circs.forEach((c,i)=>{if(c.closed||(fc&&!fc(i)))return;for(let a=0;a<3;a++){if(fa&&!fa(a))continue;for(const d of[-1,1]){const nv=c.v[a]+d;if(nv<1||nv>5||(toward&&!toward(i,a,d)))continue;keys.push(`st:${i}:${a}:${d}`)}}});
  if(!keys.length)return null;
  const k=await ask({who:pid,text,keys,collect,buttons:done?[{k:'done',l:done}]:[]});
  if(k==='done')return null;const[,i,a,d]=k.split(':');moveInd(+i,+a,+d,collect?pid:null);return{i:+i,a:+a,d:+d};
}
async function pickCirc(pid,text,list,done,preview){if(!list.length)return null;const k=await ask({who:pid,text,keys:list.map(i=>'c:'+i),preview:preview?{c:preview,pid}:null,buttons:done?[{k:'done',l:done}]:[]});return k==='done'?null:+k.slice(2)}
async function pickHand(pid,text,done,filter){const p=pl(pid);const l=p.hand.filter(h=>!filter||filter(h));if(!l.length)return null;const k=await ask({who:pid,text,keys:l.map(h=>'h:'+h),buttons:done?[{k:'done',l:done}]:[]});return k==='done'?null:k.slice(2)}
async function pickCand(pid,text,list,done){if(!list.length)return null;const k=await ask({who:pid,text,keys:list.map(o=>`k:${o.ci}:${o.k.c}`),buttons:done?[{k:'done',l:done}]:[]});if(k==='done')return null;const[,ci,id]=k.split(':');return list.find(o=>o.ci===+ci&&o.k.c===id)}
async function multiSel(pid,text,items,{n,min=1,confirm='Conferma'}={}){const sel=[];while(true){const ok=n!=null?sel.length===n:sel.length>=min;const k=await ask({who:pid,text:`${text} — selezionati ${sel.length}${n!=null?' di '+n:''}`,keys:items,sel:sel.slice(),buttons:[{k:'ok',l:confirm,dis:!ok,cls:'go'}]});if(k==='ok')return sel;const j=sel.indexOf(k);if(j>=0)sel.splice(j,1);else if(n==null||sel.length<n)sel.push(k)}}
async function chooseDrawn(pid,ids,text){const k=await ask({who:pid,text,modal:{title:'Carte pescate',html:`<p>${esc(text)}</p><div class="cards2">${ids.map(id=>cardHTML(id,{k:'d:'+id})).join('')}</div>`},keys:ids.map(id=>'d:'+id)});return k.slice(2)}

/* ---------- effetti al piazzamento ---------- */
async function placeFx(o,id,ci){
  const cd=CARD[id],op=pl(o);if(!cd.e||cd.e==='S3'||cd.e==='S4')return; // S3 e S4 contano all'elezione
  const lbl=`Effetto di ${cd.n} — ${EFF[cd.e].n}`,toward=(i,a,d)=>Math.sign(cd.v[a]-S.circs[i].v[a])===d;
  if(cd.e==='M1'){const c=await pickColor(o,lbl+': scegli il token da prendere',true);if(c){op.res[c]++;bump(`res:${o}:${c}`);log(`${op.name} prende 1 token ${COLN[c]} (Riserva organizzativa).`)}}
  if(cd.e==='M2')await climb(o,EFF.M2.n);
  if(cd.e==='M3'){const l=await pickLaw(o,lbl+': scegli la legge a cui dare 1 preferenza',true);if(l){addPref(l);log(`${op.name} aggiunge 1 preferenza a ${LAWS[l]}.`)}}
  if(cd.e==='S1')await pickStep(o,{text:lbl+': sposta un indicatore di '+cn(ci)+' verso il politico',fc:i=>i===ci,toward,collect:true,done:'Salta'});
  if(cd.e==='S2')await pickStep(o,{text:lbl+': sposta un indicatore di un’altra circoscrizione del territorio',fc:i=>i!==ci&&S.circs[i].terr===S.circs[ci].terr,toward,collect:false,done:'Salta'});
}

/* ---------- actions ---------- */
function spend(pid){const p=pl(pid);p.init--;S.turn.main=true}
function consume(pid,c,n){const p=pl(pid);p.tr[c]-=n;p.spent[c]+=n}
async function earlyElection(pid,ci){
  const c=S.circs[ci],p=pl(pid);log(`${p.name} dichiara l’elezione anticipata a ${c.name}.`);
  S.noCancel=true;
  if(has(pid,'I5')&&!p.used.I5&&c.cands.some(k=>k.pid===pid)){p.used.I5=true;for(let s=0;s<2;s++){const r=await pickStep(pid,{text:`Convergenza programmatica: scatto ${s+1}/2 a ${c.name} (senza token)`,fc:i=>i===ci,collect:false,done:'Basta'});if(!r)break}}
  const r=resolveC(ci,pid);
  await modal(`Esito a ${c.name}`,`<p>${byList(r.by).map(i=>`<b style="color:${pc(i)}">${esc(pl(i).name)}</b>: ${r.by[i]} punt${r.by[i]>1?'i':'o'}`).join(' · ')}</p><p><small>${r.axW.map((w,a)=>`${AXN[a]}: ${esc(pl(w).name)} (${TIEBY[r.axBy[a]]})`).join('<br>')}</small></p>${r.notes.length?`<p><small>${esc(r.notes.join('; '))}</small></p>`:''}<p><small>La circoscrizione è chiusa fino alla fine della partita.</small></p>`);
}
/* Rosa 3: sali di 1 oppure sposta/scambia un tuo candidato. only limita la scelta a una delle due opzioni; restituisce quella eseguita. */
const movable=pid=>S.circs.filter(c=>!c.closed).length>1?allCands(k=>k.pid===pid):[];
async function pinkMid(pid,only){
  const p=pl(pid),own=only==='up'?[]:movable(pid);
  if(!own.length){if(only==='move')return null;await climb(pid,only?TL.I4.n:'Rosa 3');return'up'}
  const k=await ask({who:pid,text:only?'Opposizione organizzata: scegli un tuo candidato da spostare o scambiare':'Rosa 3: sali di 1 nella forza nei ballottaggi, oppure scegli un tuo candidato da spostare o scambiare',keys:own.map(o=>`k:${o.ci}:${o.k.c}`),buttons:[only?{k:'done',l:'Rinuncia'}:{k:'up',l:force(pid)?'Sali di 1 nella forza':'Prendi 1 token (sei già primo)',cls:'go'}]});
  if(k==='done')return null;
  if(k==='up'){await climb(pid,'Rosa 3');return'up'}
  const[,x,id]=k.split(':'),ch=own.find(o=>o.ci===+x&&o.k.c===id);
  const d=await pickCirc(pid,`Scegli la circoscrizione di destinazione per ${CARD[id].n} (se hai già un candidato lì, i due vengono scambiati)`,S.circs.map((c,i)=>i).filter(i=>i!==ch.ci&&!S.circs[i].closed),null,id);
  const src=S.circs[ch.ci],dst=S.circs[d],mine=dst.cands.find(k=>k.pid===pid);
  src.cands=src.cands.filter(k=>k!==ch.k);
  if(mine){dst.cands=dst.cands.filter(k=>k!==mine);src.cands.push(mine);log(`${p.name} scambia ${CARD[id].n} e ${CARD[mine.c].n} tra ${src.name} e ${dst.name}.`)}
  else log(`${p.name} sposta ${CARD[id].n} da ${src.name} a ${dst.name}.`);
  dst.cands.push(ch.k);return'move';
}
const availT=(pid,x)=>Object.keys(TL).filter(t=>t[0]===x&&S.tilesAvail[t]>0&&!has(pid,t));
async function buyCard(pid,i){
  const p=pl(pid),c=S.market[i],cost=mktPrice(pid,i),disc=cost<COST[i];
  await payTokens(pid,cost,`Prendere ${CARD[c].n}`);if(disc)p.used.P3=true;
  p.hand.push(c);S.market[i]=null;log(`${p.name} ingaggia ${CARD[c].n} pagando ${cost} token${disc?' (Reclutamento mirato)':''}.`);
}
/* Fine del turno: il mercato scorre e si riempie, poi Scuola quadri se il giocatore ha selezionato politici. */
async function endTurn(pid){
  const p=pl(pid);refillMarket();
  if(S.turn.buy&&has(pid,'P4')&&!p.used.P4){p.used.P4=true;const d=[drawCard(),drawCard()].filter(Boolean);if(d.length){const t=await chooseDrawn(pid,d,'Scuola quadri: scegli la carta da aggiungere alla mano; l’altra viene scartata.');p.hand.push(t);d.filter(x=>x!==t).forEach(x=>S.discard.push(x));log(`${p.name} usa Scuola quadri.`)}}
}
const ACT={
  async inf(pid){
    spend(pid);const p=pl(pid);
    for(let s=0;s<3;s++){const r=await pickStep(pid,{text:`Influenzare l’elettorato: scatto ${s+1} di 3`,collect:true,done:s?'Termina gli scatti':null});if(!r)break}
    for(const[a,t]of[[0,'P0'],[1,'P1'],[2,'P2']]){if(has(pid,t)&&!p.used[t]){const r=await pickStep(pid,{text:`${TL[t].n}: scatto extra su ${AXN[a]}`,fa:x=>x===a,collect:true,done:'Salta'});if(r)p.used[t]=true}}
    if(has(pid,'I1')&&!p.used.I1){const r1=await pickStep(pid,{text:'Campagna integrata: primo scatto extra (senza token)',collect:false,done:'Salta'});if(r1){p.used.I1=true;await pickStep(pid,{text:'Campagna integrata: secondo scatto, in un’altra circoscrizione',fc:i=>i!==r1.i,collect:false,done:'Salta'})}}
  },
  async sel(pid){
    const k=await ask({who:pid,text:`Selezionare politici: clicca la prima carta da prendere (hai ${tot(pl(pid).res)} token). Potrai prenderne altre nello stesso turno.`,keys:mktBuyable(pid)});
    await buyCard(pid,+k.slice(2));spend(pid);S.turn.buy=true;
  },
  async more(pid,i){await buyCard(pid,i)},
  async cand(pid){
    const p=pl(pid);const h=await pickHand(pid,'Candidare: scegli il politico dalla tua mano');
    const ci=await pickCirc(pid,`Candidare ${CARD[h].n}: scegli una circoscrizione aperta senza tuoi candidati`,legalC(pid),null,h);
    spend(pid);await placeCand(pid,h,ci);const placed=[ci];
    if(has(pid,'I2')&&!p.used.I2&&p.hand.length){const l=legalC(pid).filter(i=>S.circs[i].terr===S.circs[ci].terr);if(l.length){const h2=await pickHand(pid,'Coalizione territoriale: candida un secondo politico nello stesso territorio?','No');if(h2){const c2=await pickCirc(pid,'Coalizione territoriale: scegli la circoscrizione',l,null,h2);await placeCand(pid,h2,c2);placed.push(c2);p.used.I2=true}}}
    if(has(pid,'P5')&&!p.used.P5){const c=await pickColor(pid,'Rete di volontari: scegli il token da ottenere',true);if(c){p.res[c]++;p.used.P5=true;log(`${p.name} ottiene 1 token ${COLN[c]} (Rete di volontari).`)}}
    if(has(pid,'P7')&&!p.used.P7){const r=await pickStep(pid,{text:'Comitati locali: sposta di 1 un indicatore dove hai appena candidato (senza token)',fc:i=>placed.includes(i),collect:false,done:'Salta'});if(r)p.used.P7=true}
  },
  async Y3(pid){const p=pl(pid);const l=await pickLaw(pid,'Giallo 3: scegli la legge elettorale a cui dare 1 preferenza');consume(pid,'Y',3);spend(pid);let n=1;if(has(pid,'P8')&&!p.used.P8){p.used.P8=true;n=2}addPref(l,n);log(`${p.name} dà ${n} preferenz${n>1?'e':'a'} a ${LAWS[l]}.`)},
  async Y6(pid){const ci=await pickCirc(pid,'Giallo 6: scegli la circoscrizione per l’elezione anticipata (almeno 2 candidati)',S.circs.map((c,i)=>i).filter(i=>!S.circs[i].closed&&S.circs[i].cands.length>=2));consume(pid,'Y',6);spend(pid);await earlyElection(pid,ci)},
  async P3(pid){const p=pl(pid);consume(pid,'P',3);spend(pid);const did=await pinkMid(pid);if(has(pid,'I4')&&!p.used.I4){const x=did==='up'?'move':'up';if(x==='up'||movable(pid).length){if(await pinkMid(pid,x))p.used.I4=true}}},
  async P6(pid){
    const p=pl(pid);const ch=await pickCand(pid,'Rosa 6: scegli il politico avversario da rimuovere',allCands(k=>k.pid!==pid));
    consume(pid,'P',6);spend(pid);const c=S.circs[ch.ci],o=ch.k.pid,op=pl(o);
    c.cands=c.cands.filter(k=>k!==ch.k);S.discard.push(ch.k.c);S.noCancel=true;
    log(`${p.name} rimuove ${CARD[ch.k.c].n} di ${op.name} da ${c.name}.`);
    if(op.hand.length){await handoff(o,`${op.name}: un tuo candidato è stato rimosso`,`Puoi sostituirlo gratuitamente a ${c.name}`);const h=await pickHand(o,`${op.name}: sostituire gratuitamente il candidato rimosso a ${c.name}?`,'Non sostituire');if(h)await placeCand(o,h,ch.ci);await handoff(pid,`Torna a ${p.name}`,'Prosegue il turno')}
  },
  async B3(pid){
    const p=pl(pid);const k=await ask({who:pid,text:'Nero 3: scegli un Posizionamento politico',keys:availT(pid,'P').map(t=>'t:'+t)});const t=k.slice(2);
    consume(pid,'B',3);spend(pid);p.tiles.push(t);S.tilesAvail[t]--;log(`${p.name} prende ${TL[t].n}.`);
    await climb(pid,'Nero 3');
  },
  async B6(pid){const p=pl(pid);const k=await ask({who:pid,text:'Nero 6: scegli un’Idea cardine',keys:availT(pid,'I').map(t=>'t:'+t)});const t=k.slice(2);consume(pid,'B',6);spend(pid);p.tiles.push(t);S.tilesAvail[t]--;if(t==='I0'){p.org=3;p.i0r=S.round}log(`${p.name} prende l’idea cardine ${TL[t].n}.`)},
  async place(pid,c){
    const p=pl(pid);p.res[c]--;p.tr[c]++;const n=p.tr[c];bump(`tr:${pid}:${c}:${n}`);log(`${p.name} colloca un token ${COLN[c]} nello slot ${n}.`);
    if((n===2||n===5)&&!p.used[c+n]){const k=await ask({who:pid,text:`Bonus ${COLN[c]} ${n} — ${TRK[c][n]}`,buttons:[{k:'go',l:'Usa il bonus',cls:'go'},{k:'skip',l:'Rinuncia'}]});if(k==='go'&&await BONUS[c+n](pid))p.used[c+n]=true}
  },
  async conv(pid){const p=pl(pid);const s=await multiSel(pid,'Converti: scegli 3 politici della mano da eliminare per 1 iniziativa',p.hand.map(h=>'h:'+h),{n:3,confirm:'Elimina e prendi 1 iniziativa'});s.forEach(k=>{const id=k.slice(2);p.hand=p.hand.filter(h=>h!==id);S.discard.push(id)});p.init++;log(`${p.name} elimina 3 politici dalla mano e ottiene 1 iniziativa.`)},
  async scroll(pid){const p=pl(pid);await payTokens(pid,1,'Scorrimento del mercato');const i=mktSlots()[0],out=S.market[i];S.discard.push(out);S.market[i]=null;log(`${p.name} fa scorrere il mercato: esce ${CARD[out].n}.`)},
  async up6(pid){await payTokens(pid,1,TL.P6.n);pl(pid).used.P6=true;await climb(pid,TL.P6.n)},
  async agenda(pid){const p=pl(pid);const av=[...COLS].filter(c=>p.res[c]>0);const s=await multiSel(pid,'Agenda trasversale: scegli 2 colori diversi da restituire',av.map(c=>`r:${pid}:${c}`),{n:2,confirm:'Scambia'});const g=s.map(k=>k.split(':')[2]);const third=[...COLS].find(c=>!g.includes(c));g.forEach(c=>p.res[c]--);p.res[third]+=2;p.used.I3=true;log(`${p.name} usa Agenda trasversale: 2 token ${COLN[third]}.`)}
};
const BONUS={
  async Y2(pid){return!!await pickStep(pid,{text:'Giallo 2: sposta di 1 un indicatore qualsiasi (senza token)',collect:false,done:'Rinuncia'})},
  async Y5(pid){const p=pl(pid);const h=await pickHand(pid,'Giallo 5: scegli il politico da mettere da parte (conta solo per l’affiliazione)','Rinuncia');if(!h)return false;p.hand=p.hand.filter(x=>x!==h);p.aside.push(h);log(`${p.name} mette da parte un politico (${AFS[CARD[h].a][0]}).`);return true},
  async P2(pid){const p=pl(pid);let n=0;if(!mktSlots().length){flash('Il mercato è vuoto fino a fine turno.');return false}while(true){const h=await pickHand(pid,'Rosa 2: scegli un politico della mano da scambiare',n?'Fine scambi':'Rinuncia');if(!h)break;const k=await ask({who:pid,text:`Rosa 2: scegli la carta del mercato da prendere al posto di ${CARD[h].n}`,keys:mktSlots().map(i=>'m:'+i)});const i=+k.slice(2);const m=S.market[i];S.market[i]=h;p.hand=p.hand.map(x=>x===h?m:x);n++;log(`${p.name} scambia ${CARD[h].n} con ${CARD[m].n} del mercato.`)}return n>0},
  async P5(pid){const h=await pickHand(pid,'Rosa 5: scegli il politico da candidare gratuitamente','Rinuncia');if(!h)return false;const ci=await pickCirc(pid,'Rosa 5: scegli la circoscrizione',legalC(pid),'Rinuncia',h);if(ci==null)return false;await placeCand(pid,h,ci);return true},
  async B2(pid){const p=pl(pid);if(!mktSlots().length){flash('Il mercato è vuoto fino a fine turno.');return false}const s=await multiSel(pid,'Nero 2: scegli le carte del mercato da scartare',mktSlots().map(i=>'m:'+i),{min:1,confirm:'Scarta'});s.forEach(k=>{const i=+k.slice(2);S.discard.push(S.market[i]);S.market[i]=null});log(`${p.name} scarta ${s.length} carte dal mercato: le nuove arrivano a fine turno.`);return true},
  async B5(pid){const p=pl(pid);const d=[drawCard(),drawCard()].filter(Boolean);S.noCancel=true;if(!d.length)return false;const l=legalC(pid);if(!l.length){d.forEach(x=>S.discard.push(x));await modal('Nero 5','<p>Non hai circoscrizioni libere: le carte pescate vengono scartate.</p>');return true}const t=await chooseDrawn(pid,d,'Nero 5: scegli il politico da candidare gratuitamente; l’altro viene scartato.');d.filter(x=>x!==t).forEach(x=>S.discard.push(x));p.hand.push(t);const ci=await pickCirc(pid,`Nero 5: scegli dove candidare ${CARD[t].n}`,l,null,t);await placeCand(pid,t,ci);return true}
};

function turnOpts(pid){
  const p=pl(pid),m=!S.turn.main&&p.init>0,B=[];
  const why=S.turn.main?'Hai già svolto l’azione principale di questo turno':p.init<1?'Non hai più iniziativa in questo round':'';
  const add=(g,k,l,ok,title,cls,sub,showDis)=>{if(ok||showDis)B.push({g,k,l,title:ok?title:(why||title),cls,sub,dis:!ok})};
  const openMulti=S.circs.some(c=>!c.closed&&c.cands.length>=2);
  add('main','a:inf','Influenzare',m&&S.circs.some(c=>!c.closed),'Fino a 3 scatti di 1 livello; raccogli i token attraversati','',`3 scatti · raccogli token`,true);
  add('main','a:sel','Selezionare politici',m&&mktBuyable(pid).length,'Prendi quante carte vuoi dal mercato pagando token','','quante ne vuoi, pagando token',true);
  add('main','a:cand','Candidare',m&&p.hand.length&&legalC(pid).length,'Piazza un politico dalla mano: il suo effetto scatta subito','','un politico della mano',true);
  add('track','a:Y3','Legge',m&&p.tr.Y>=3,TRK.Y[3],'tk Y','giallo 3');
  add('track','a:Y6','Elezione anticipata',m&&p.tr.Y>=6&&openMulti,TRK.Y[6],'tk Y','giallo 6');
  add('track','a:P3','Sali di 1 / sposta',m&&p.tr.P>=3,TRK.P[3],'tk P','rosa 3');
  add('track','a:P6','Rimuovi avversario',m&&p.tr.P>=6&&allCands(k=>k.pid!==pid).length,TRK.P[6],'tk P','rosa 6');
  add('track','a:B3','Posizionamento',m&&p.tr.B>=3&&availT(pid,'P').length,TRK.B[3],'tk B','nero 3');
  add('track','a:B6','Idea cardine',m&&p.tr.B>=6&&availT(pid,'I').length,TRK.B[6],'tk B','nero 6');
  [...COLS].forEach(c=>{const ok=p.res[c]>0&&p.tr[c]<6;if(ok)B.push({g:'place',k:`r:${pid}:${c}`,l:`+ ${COLN[c]}`,title:`Gratis: colloca un token ${COLN[c]} nello slot ${p.tr[c]+1}${TRK[c][p.tr[c]+1]?' — '+TRK[c][p.tr[c]+1]:''}`,cls:'tk sm '+c})});
  add('free','f:conv','3 politici → 1 iniziativa',p.hand.length>=3,'Gratis: elimina 3 politici dalla mano','sm');
  add('free','f:scroll','Scorri mercato',tot(p.res)>0&&mktSlots().length,'Gratis: paga 1 token e scarta la carta più economica; il mercato si riempie a fine turno','sm');
  add('free','f:up6','Osservatorio: sali di 1',has(pid,'P6')&&!p.used.P6&&tot(p.res)>0&&force(pid)>0,TL.P6.t,'sm');
  add('free','f:agenda','Agenda trasversale',has(pid,'I3')&&!p.used.I3&&[...COLS].filter(c=>p.res[c]>0).length>=2,TL.I3.t,'sm');
  add('end','undo','↶ Annulla mossa',undo.length>0,'Torna a prima dell’ultima mossa di questo turno','ghost');
  if(S.turn.main)add('end','end','Fine turno ⏎',true,'Passa la mano al prossimo giocatore','go');
  else add('end','pass','Passa',true,'Esci dal round: non farai altre azioni fino al prossimo','warn');
  return B;
}
async function playerTurn(pid){
  if(!S.turn||S.turn.pid!==pid)S.turn={pid,main:false};undo=[];
  await handoff(pid,`Turno di ${pl(pid).name}`,`Round ${S.round} di ${ROUNDS}`,true);S.viewer=pid;
  while(true){
    checkpoint();const B=turnOpts(pid);const p=pl(pid);
    const more=S.turn.buy?mktBuyable(pid):[];
    const text=more.length?`Puoi prendere altri politici cliccandoli nel mercato, pagando solo i token (ne hai ${tot(p.res)}). Il mercato si riempie quando chiudi il turno.`:S.turn.main?'Azione principale fatta. Puoi ancora collocare token e fare azioni gratuite, poi chiudi il turno.':p.init>0?`Scegli un’azione principale: costa 1 iniziativa (te ne restano ${p.init}).`:'Non hai più iniziativa: puoi fare azioni gratuite, poi devi passare.';
    const k=await ask({who:pid,turn:true,text,keys:B.map(b=>b.k).concat(more),buttons:B});
    if(k==='pass'&&p.init>0){const c=await ask({who:pid,text:`Hai ancora ${p.init} iniziativ${p.init>1?'e':'a'}. Passando esci dal round e non potrai più agire fino al prossimo.`,buttons:[{k:'n',l:'Continua il turno'},{k:'y',l:'Sì, passa',cls:'warn'}]});if(c==='n')continue}
    if(k==='pass'){await endTurn(pid);pl(pid).passed=true;log(`${pl(pid).name} passa.`);return}
    if(k==='end'){await endTurn(pid);return}
    if(k==='undo'){S=JSON.parse(undo.pop());continue}
    const snap=JSON.stringify(S);acting=true;S.noCancel=false;
    try{
      if(k.startsWith('r:'))await ACT.place(pid,k.split(':')[2]);else if(k.startsWith('m:'))await ACT.more(pid,+k.slice(2));else await ACT[k.slice(2)](pid);
      if(S.noCancel)undo=[];else undo.push(snap);
    }catch(e){S=JSON.parse(snap);if(e!==CANCEL){console.error(e);flash('Mossa non valida: '+e.message)}}
    finally{acting=false;if(S)S.noCancel=false}
  }
}
async function startRound(){
  log(`— Round ${S.round} —`);
  S.players.forEach(p=>{p.init=BASE;p.passed=false;p.used={}});
  for(const i of S.order){const p=pl(i);if(has(i,'I0')&&p.org>0&&p.i0r<S.round&&tot(p.res)>0){const k=await ask({who:i,text:`${p.name}: Organizzazione federale — spendere 1 segnalino (ne hai ${p.org}) e 1 token per +1 iniziativa in questo round?`,buttons:[{k:'y',l:'Sì',cls:'go'},{k:'n',l:'No'}]});if(k==='y'){await payTokens(i,1,'Organizzazione federale');p.org--;p.init++;log(`${p.name} usa Organizzazione federale: +1 iniziativa.`)}}}
  S.circs.forEach(c=>{if(!c.closed)c.links=c.links.map(r=>r.map(()=>1))});
  for(const i of S.order){const p=pl(i);if(p.hand.length>HAND){const x=p.hand.length-HAND;await handoff(i,`${p.name}: limite di mano`,`Devi scartare ${x} politic${x>1?'i':'o'}`);const s=await multiSel(i,`Limite di mano: scegli ${x} politici da scartare`,p.hand.map(h=>'h:'+h),{n:x,confirm:'Scarta'});s.forEach(k=>{const id=k.slice(2);p.hand=p.hand.filter(h=>h!==id);S.discard.push(id)});log(`${p.name} scarta ${x} politici per il limite di mano.`)}}
  const prev=S.order.slice();S.order=prev.slice().sort((a,b)=>tot(pl(a).res)-tot(pl(b).res)||prev.indexOf(a)-prev.indexOf(b));
  log('Ordine di turno: '+S.order.map(i=>pl(i).name).join(', ')+'.');S.turnPos=0;S.turn=null;
}
async function finalPhase(){
  S.viewer=null;log('— Spoglio finale —');
  await modal('Spoglio finale','<p>I 10 round sono terminati. Si vota in tutte le circoscrizioni ancora aperte.</p>','Procedi');
  S.circs.forEach((c,ci)=>{if(!c.closed)resolveC(ci,null)});
}
async function mainLoop(){
  while(true){
    if(S.phase==='roundStart'){await startRound();S.phase='turns';checkpoint();continue}
    if(S.phase==='turns'){
      if(S.players.every(p=>p.passed)){S.turn=null;if(S.round>=ROUNDS)S.phase='final';else if(S.round===midR()&&!S.mid)S.phase='midterm';else{S.round++;S.phase='roundStart'}checkpoint();continue}
      const pid=S.order[S.turnPos%NP()];
      if(pl(pid).passed){S.turnPos=(S.turnPos+1)%NP();continue}
      await playerTurn(pid);if(S.players[pid])pl(pid).seen=S.logN;S.turn=null;S.turnPos=(S.turnPos+1)%NP();checkpoint();continue;
    }
    if(S.phase==='midterm'){
      // il conteggio si salva prima di mostrarlo: uscendo e riprendendo non si ripete
      if(!S.mid){S.viewer=null;S.mid=midterm();log('— Elezioni intermedie —');log(S.mid.list.length?`Intermedie: ${S.players.map((p,i)=>`${p.name} ${midPts(i)}`).join(', ')} punti.`:'Intermedie: nessuna circoscrizione aperta ha almeno 2 candidati.');checkpoint()}
      await modal('Elezioni intermedie',midHTML(),'Continua con il round '+(S.round+1));S.round++;S.phase='roundStart';checkpoint();continue}
    if(S.phase==='final'){await finalPhase();S.phase='over';checkpoint();continue}
    if(S.phase==='over'){S.viewer=null;await modal('Risultato delle elezioni',finalHTML());while(true){const k=await ask({text:'Partita conclusa.',final:true,buttons:[{k:'show',l:'Mostra punteggi',cls:'go'},{k:'new',l:'Nuova partita'}]});if(k==='new'){if(NET.on){netRestart();return}newGameDialog();return}await modal('Risultato delle elezioni',finalHTML())}}
  }
}
function midHTML(){
  const m=S.mid,o=S.players.map((_,i)=>i).sort((a,b)=>midPts(b)-midPts(a)||force(a)-force(b)),nome=i=>`<b style="color:${pc(i)}">${esc(pl(i).name)}</b>`;
  return `<p>Hanno votato le circoscrizioni aperte con almeno 2 candidati. Restano aperte e i candidati restano al loro posto.</p>
  <div class="midt">${o.map(i=>`<div style="--pc:${pc(i)}"><span class="avt"></span><b>${esc(pl(i).name)}</b><small>circoscrizioni ${m.circ[i]} · legge ${m.bonus[i]}</small><span class="pt">+${midPts(i)}</span></div>`).join('')}</div>
  <p><small>Legge in vigore: ${LAWS[m.law]}, ${m.law==='S'?`${MIDLAW.S} punto a chi prevale in ciascun territorio piccolo`:`${MIDLAW[m.law]} punti a chi prevale nel territorio`}.</small></p>
  ${m.list.length?`<ul class="midl">${m.list.map(x=>`<li><b>${esc(cn(x.ci))}</b> <span>${byList(x.by).map(i=>`${nome(i)} ${x.by[i]}`).join(' · ')||'nessun punto: un asse a testa'}</span></li>`).join('')}</ul>`:'<p>Nessuna circoscrizione aveva almeno 2 candidati: nessun punto.</p>'}`;
}
function finalHTML(){
  const r=standings(),mx=Math.max(1,...r.map(x=>x.tot)),w=r[0];
  const tie=!S.rank&&r[1]&&r[1].tot===w.tot&&r[1].won===w.won;
  const seg=(v,cls,l)=>v?`<span class="sg ${cls}" style="flex:${v}" title="${l}: ${v}">${v>=3?l+' ':''}${v}</span>`:'';
  return `<div class="winner" style="--pc:${pc(w.i)}"><span class="avt big"></span><div><small>${tie?'Pari merito':'Vince le elezioni'}</small><b>${esc(pl(w.i).name)}</b><span>${w.tot} punti · ${w.won} circoscrizioni · legge in vigore: ${LAWS[S.law]}</span></div></div>
  <div class="podium">${r.map((x,n)=>`<div class="pr" style="--pc:${pc(x.i)}"><div class="prh"><span class="pos">${n+1}</span><b>${esc(pl(x.i).name)}</b><span class="pt">${x.tot}</span></div><div class="stk" style="width:${Math.max(8,x.tot/mx*100)}%">${seg(x.local,'s1','Circoscrizioni')}${seg(x.mid,'s5','Intermedie')}${seg(x.law,'s2','Legge')}${seg(x.aff,'s3','Affiliazione')}${seg(x.eq,'s4','Equilibrio')}</div><small>${x.won} circoscrizioni vinte (${x.local} pt)${S.mid?` · intermedie ${x.mid}`:''} · legge ${x.law} · affiliazione ${x.aff} (${x.affN} simboli uguali) · equilibrio ${x.eq} (minimo speso ${x.minS})</small></div>`).join('')}</div>
  <p><small>A parità di punti vince chi ha conquistato più circoscrizioni${S.rank?', poi chi ha più forza nei ballottaggi':''}.</small></p>`;
}

/* ---------- render ---------- */
const kc=k=>!P||!k?'':(P.ks.has(k)?' pick':'')+(P.sel.includes(k)?' sel':'');
const ka=k=>k&&P&&P.ks.has(k)?` data-k="${k}" tabindex="0" role="button"`:k?` data-k="${k}"`:'';
const IC=[
 '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 14.2h12M3.6 12V8.5M7 12V5.5M10.4 12V2.8" stroke="currentColor" stroke-width="2.3" fill="none" stroke-linecap="round"/></svg>',
 '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.2v11.6M4.5 14h7M2.5 4.4h11M2.5 4.6 1 9h3zM13.5 4.6 12 9h3z" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M.8 9a1.9 1.9 0 0 0 3.6 0zM11.6 9a1.9 1.9 0 0 0 3.6 0z" fill="currentColor"/></svg>',
 '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.2" stroke="currentColor" stroke-width="1.7" fill="none"/><path d="M1.8 8h12.4M8 1.8c-3.2 3.6-3.2 8.8 0 12.4M8 1.8c3.2 3.6 3.2 8.8 0 12.4" stroke="currentColor" stroke-width="1.3" fill="none"/></svg>'];
const SLOTCAP={Y:{2:'Sposta',3:'Legge',5:'Da parte',6:'Elezione'},P:{2:'Scambio',3:'Sali',5:'Candida',6:'Rimuovi'},B:{2:'Rinnova',3:'Tessera',5:'Pesca',6:'Idea'}};
const PORT={};
function portrait(id){
  if(PORT[id])return PORT[id];const c=CARD[id];let h=7;for(const ch of id+c.n)h=(h*31+ch.charCodeAt(0))>>>0;
  const skin=['#f4d4b5','#e4b68e','#c98d60','#9c6642','#6f462a'][h%5],hc=['#2b2018','#5a3a22','#a8742f','#dcc27c','#8d8d8d','#43301f'][(h>>3)%6];
  const suit={R:'#b8322f',B:'#2a55b8',V:'#2a8a4c'}[c.a],bg={R:'#f7dcd6',B:'#dae3f7',V:'#d8efdf'}[c.a];
  const hair=[`<path d="M11.6 16.5c0-6.4 3.6-9.5 8.4-9.5s8.4 3.1 8.4 9.5c-1.6-3.2-4-4.8-8.4-4.8s-6.8 1.6-8.4 4.8z" fill="${hc}"/>`,
   `<path d="M11 24c-1.4-10 2.8-15.5 9-15.5s10.4 5.5 9 15.5c-1.2-4.5-1.5-8.4-4-9.8-3 2-8 2-10.9 0-2.5 1.4-2 5.3-3.1 9.8z" fill="${hc}"/>`,
   `<path d="M11.6 15.5c0-5.4 3.6-8.4 8.4-8.4s8.4 3 8.4 8.4c-2-2.2-5-3.2-8.4-3.2s-6.4 1-8.4 3.2z" fill="${hc}"/><circle cx="20" cy="6.3" r="3.6" fill="${hc}"/>`,
   `<path d="M12.6 13.4c1.6-4.2 4.4-5.8 7.4-5.8s5.8 1.6 7.4 5.8c-2-1-4-1.4-7.4-1.4s-5.4.4-7.4 1.4z" fill="${hc}"/>`][(h>>6)%4];
  const gl=(h>>9)%3===0?'<g fill="none" stroke="#222" stroke-width="1.1"><circle cx="17" cy="17.8" r="2.3"/><circle cx="23" cy="17.8" r="2.3"/><path d="M19.3 17.8h1.4"/></g>':'';
  const tie=(h>>11)%2?`<path d="M19 29.2h2l.8 6-1.8 2-1.8-2z" fill="${['#f0b81c','#1b1b1d','#ec74ad'][(h>>12)%3]}"/>`:'';
  return PORT[id]=`<svg class="por" viewBox="0 0 40 40" aria-hidden="true"><defs><clipPath id="cp${id}"><circle cx="20" cy="20" r="20"/></clipPath></defs><g clip-path="url(#cp${id})"><rect width="40" height="40" fill="${bg}"/><path d="M4.5 42c0-9.5 7-14 15.5-14s15.5 4.5 15.5 14z" fill="${suit}"/><path d="M16.3 28.6 20 34.5l3.7-5.9z" fill="#fff"/>${tie}<rect x="17.4" y="23" width="5.2" height="6.4" rx="2.2" fill="${skin}"/><ellipse cx="20" cy="17.6" rx="7.6" ry="8.6" fill="${skin}"/>${hair}${gl}</g></svg>`;
}
const gauge=(v,a)=>`<span class="gg a${a}" title="${AXN[a]}: ${v}">${IC[a]}<span class="gc">${[1,2,3,4,5].map(l=>`<i${l===v?' class="on"':''}></i>`).join('')}</span><b>${v}</b></span>`;
const effTime=e=>e==='S3'||e==='S4'?'all’elezione':'al piazzamento';
function cardHTML(id,o={}){
  const c=CARD[id],e=c.e?EFF[c.e]:null;
  return `<div class="pc af-${c.a}${kc(o.k)}"${ka(o.k)} data-tt="card|${id}"><div class="pt">${portrait(id)}<div class="pnm"><b>${esc(c.n)}</b><small><span class="af ${c.a}">${AFS[c.a][1]}</span> ${AFS[c.a][0]}</small></div>${o.cost!=null?`<span class="cost" title="Costo in token">${o.cost}</span>`:''}</div><div class="gs">${c.v.map(gauge).join('')}</div><div class="pe f-${c.f}">${e?`<b>${esc(e.n)}</b> · ${effTime(c.e)}`:'Versatile · nessun effetto'}</div></div>`;
}
const pips=(n,max,cls='')=>`<span class="pips ${cls}">${Array.from({length:Math.max(n,max)},(_,j)=>`<i class="${j<n?'on':''}"></i>`).join('')}</span>`;
function targetCircs(){const s=new Set();if(!P)return s;P.keys.forEach(k=>{if(/^(c|st|k):/.test(k))s.add(+k.split(':')[1])});return s}
function circHTML(ci,tg){
  const c=S.circs[ci],ck='c:'+ci,ct=ctrl(ci),pk=P&&P.ks.has(ck);
  let status='';
  if(!c.closed&&ct)status=`<span class="bdgs" title="Punti che ciascuno prenderebbe se si votasse ora">${byList(ct.by).map(i=>`<span class="badge w" style="--pc:${pc(i)}">${esc(pl(i).name)} ${ct.by[i]}</span>`).join('')}</span>`;
  else if(!c.closed)status=`<span class="cnt" title="Candidati presenti">${c.cands.length?c.cands.map(k=>`<i style="--pc:${pc(k.pid)}"></i>`).join(''):'nessun candidato'}</span>`;
  const ar=c.closed?(c.res.axW?c.res:null):ct;
  const axw=a=>ar?`<span class="axw" style="--pc:${pc(ar.axW[a])}" title="${AXN[a]}: ${c.closed?'vinto da':'ora a'} ${esc(pl(ar.axW[a]).name)} · ${TIEBY[ar.axBy[a]]}"><b>${esc([...pl(ar.axW[a]).name][0].toUpperCase())}</b>${ar.axBy[a]==='dist'?'Σ':ar.axBy[a]==='force'?'⚑':''}</span>`:'';
  const rows=[0,1,2].map(a=>{
    const arr=d=>{const k=`st:${ci}:${a}:${d}`;if(!(P&&P.ks.has(k)))return '<span class="stx"></span>';const l=Math.min(c.v[a],c.v[a]+d)-1;const tk=P.collect&&c.links[a][l];return `<button class="st${tk?' gain':''}" data-k="${k}" aria-label="${AXN[a]} ${d<0?'verso 1':'verso 5'}" title="${AXN[a]}: ${c.v[a]} → ${c.v[a]+d}${tk?' · raccogli 1 token '+COLN[COLS[a]]:''}">${d<0?'‹':'›'}</button>`};
    let t='';for(let lv=1;lv<=5;lv++){const ms=c.cands.filter(k=>CARD[k.c].v[a]===lv).map(k=>`<i style="--pc:${pc(k.pid)}"></i>`).join('');const on=c.v[a]===lv;t+=`<span class="lv a${a}${on?' on':''}${on?fxc(`lv:${ci}:${a}`):''}">${lv}${ms?`<span class="cms">${ms}</span>`:''}</span>`;if(lv<5)t+=`<i class="lk a${a}${c.links[a][lv-1]&&!c.closed?' t':''}"></i>`}
    return `<div class="ax${ar?' hasw':''}"><span class="axl a${a}" title="${AXN[a]}">${IC[a]}</span>${arr(-1)}<div class="trk">${t}</div>${arr(1)}${axw(a)}</div>`;
  }).join('');
  const cands=c.cands.map(k=>{const cd=CARD[k.c],key=`k:${ci}:${k.c}`;
    return `<div class="cd${kc(key)}${fxc('cand:'+k.c)}"${ka(key)} style="--pc:${pc(k.pid)}" data-tt="card|${k.c}|${ci}">${portrait(k.c)}<span class="cnm">${esc(surname(cd.n))}</span><span class="cv"><b class="Y">${cd.v[0]}</b><b class="P">${cd.v[1]}</b><b class="B">${cd.v[2]}</b></span></div>`}).join('');
  let fit='';
  if(pk&&P.preview){const pv=P.preview,cd=CARD[pv.c],oth=c.cands.filter(k=>k.pid!==pv.pid);const r=evalC(ci,oth.concat([{pid:pv.pid,c:pv.c}]));const won=r.axW.filter(x=>x===pv.pid).length;
    const td=[0,1,2].reduce((x,a)=>x+Math.abs(cd.v[a]-c.v[a]),0);
    fit=`<div class="fit"><span class="fl">Distanza di ${esc(surname(cd.n))}: <b>${td}</b> in totale</span>${[0,1,2].map(a=>{const d=Math.abs(cd.v[a]-c.v[a]);return `<span class="fd d${Math.min(d,2)}${oth.length&&r.axW[a]===pv.pid?' ok':''}" title="${AXN[a]}: distanza ${d}${oth.length?(r.axW[a]===pv.pid?' · asse vinto':' · asse non vinto'):''}">${IC[a]}${d}</span>`}).join('')}<b>${oth.length?`vince ${won} assi su 3`:'nessun rivale'}</b></div>`}
  const cl=c.closed?S.players.map((_,i)=>i).filter(i=>ptsIn(c,i)).sort((a,b)=>ptsIn(c,b)-ptsIn(c,a)||force(a)-force(b)):[];
  const stamp=c.closed?`<div class="stamp"${c.res.win!=null?` style="--pc:${pc(c.res.win)}"`:''}>${cl.length?cl.map(i=>`<span style="color:${pc(i)}">${esc(pl(i).name)} <b>+${ptsIn(c,i)}</b></span>`).join(' '):'Nessun punto'}</div>`:'';
  return `<div class="circ${c.closed?' closed':''}${kc(ck)}${tg.size&&!tg.has(ci)?' dim':''}${fxc('circ:'+ci)}"${ka(ck)}><div class="ch"><b>${esc(c.name)}</b>${status}</div>${rows}<div class="cands">${cands}</div>${fit}${stamp}</div>`;
}
function resHTML(i,big){const p=pl(i);return [...COLS].map(c=>{const k=`r:${i}:${c}`,on=P&&P.ks.has(k);return `<button class="tok ${c}${on?' pick':''}${fxc(`res:${i}:${c}`)}${big?'':' sm'}" ${on?`data-k="${k}"`:'disabled'} data-tt="btn|${k}"><span>${p.res[c]}</span>${big?`<small>${COLN[c]}</small>`:''}</button>`}).join('')}
function meHTML(i){
  const p=pl(i),act=S.turn&&S.turn.pid===i,me=S.viewer===i,locked=lockedPts(i)+midPts(i);
  const tr=[...COLS].map(c=>`<div class="trow tr-${c}"><span class="tl ${c}" title="Tracciato ${COLN[c]}"><i></i></span>${[1,2,3,4,5,6].map(s=>{const ak=(s===3||s===6)&&act?`a:${c}${s}`:'';const live=ak&&P&&P.ks.has(ak);const usedB=(s===2||s===5)&&p.used[c+s];return `<span class="sl${p.tr[c]>=s?' f '+c:''}${s===2||s===5?' bn':''}${s===3||s===6?' ac':''}${live?' pick':''}${usedB?' used':''}${fxc(`tr:${i}:${c}:${s}`)}"${live?` data-k="${ak}" tabindex="0" role="button"`:''} data-tt="slot|${c}|${s}"><em>${s}</em>${SLOTCAP[c][s]?`<small>${SLOTCAP[c][s]}</small>`:''}</span>`}).join('')}</div>`).join('');
  const mn=Math.min(p.spent.Y,p.spent.P,p.spent.B),nx=[3,6,9,12].find(x=>x>mn);
  const aff={R:0,B:0,V:0};S.circs.forEach(c=>c.cands.forEach(k=>{if(k.pid===i)aff[CARD[k.c].a]++}));p.aside.forEach(id=>aff[CARD[id].a]++);
  const tiles=p.tiles.map(t=>`<span class="tg${p.used[t]?' usedt':''}" data-tt="tile|${t}"><b>${t}</b> ${esc(TL[t].n)}</span>`).join('');
  const hand=me?`<div class="sec"><h4>La tua mano <small>${p.hand.length} / ${HAND}</small></h4><div class="hand">${p.hand.map(h=>cardHTML(h,{k:'h:'+h})).join('')||'<small>Mano vuota: seleziona politici dal mercato.</small>'}</div>${p.aside.length?`<h4>Messi da parte <small>contano per l’affiliazione</small></h4><div class="hand">${p.aside.map(h=>cardHTML(h)).join('')}</div>`:''}</div>`:`<div class="sec"><h4>Mano <small>${p.hand.length} politici, nascosti</small></h4></div>`;
  return `<div class="mepan" style="--pc:${pc(i)}"><div class="meh"><span class="avt"></span><div><b>${esc(p.name)}</b><small>${act?'di turno':p.passed?'ha passato':'in attesa'}${S.rank?` · forza ${force(i)+1}ª su ${NP()}`:''}${S.viewer!==i&&S.hidden?' · vista pubblica':''}</small></div><div class="inix" title="Iniziativa politica rimasta">${pips(p.init,BASE,'ini')}<small>iniziativa</small></div></div>
  <div class="sec"><h4>Riserva <small>${act&&P&&P.turn?'clicca un token per collocarlo':'token raccolti'}</small></h4><div class="resrow">${resHTML(i,true)}</div></div>
  <div class="sec"><h4>Tracciati <small><i class="dotb"></i> bonus gratuito · riquadro: azione</small></h4>${tr}</div>
  <div class="stats"><div title="Punti già sicuri: circoscrizioni chiuse${S.mid?` ed elezioni intermedie (${midPts(i)})`:''}"><b>${locked}</b><small>punti fissati</small></div><div title="Token spesi nelle azioni 3 e 6: conta il colore minore (bonus equilibrio)"><b>${p.spent.Y}·${p.spent.P}·${p.spent.B}</b><small>equilibrio${nx?` · ${nx} per +1`:' · massimo'}</small></div><div title="Simboli tra candidati e messi da parte"><b><span class="af R">▲</span>${aff.R} <span class="af B">●</span>${aff.B} <span class="af V">◆</span>${aff.V}</b><small>affiliazioni</small></div></div>
  ${tiles?`<div class="sec"><h4>Tessere</h4><div class="tgs">${tiles}</div></div>`:''}${hand}</div>`;
}
function oppHTML(i){
  const p=pl(i),locked=lockedPts(i)+midPts(i),act=S.turn&&S.turn.pid===i;
  return `<div class="opp${p.passed?' pas':''}${act?' act':''}" style="--pc:${pc(i)}"><div class="oh"><span class="avt"></span><b>${esc(p.name)}</b>${p.passed?'<span class="tag">passato</span>':act?'<span class="tag on">di turno</span>':''}<span class="sp"></span>${pips(p.init,BASE,'ini sm')}</div>
  <div class="ob"><div class="resrow">${resHTML(i,false)}</div><div class="mtr">${[...COLS].map(c=>`<span class="mt">${[1,2,3,4,5,6].map(s=>`<i class="${p.tr[c]>=s?'f '+c:''}${s===3||s===6?' ac':''}"></i>`).join('')}</span>`).join('')}</div></div>
  <div class="om"><span>mano <b>${p.hand.length}</b></span><span>fissati <b>${locked}</b></span><span>spesi <b>${p.spent.Y}·${p.spent.P}·${p.spent.B}</b></span>${p.aside.length?`<span>da parte <b>${p.aside.length}</b></span>`:''}${p.tiles.map(t=>`<span class="tg sm" data-tt="tile|${t}">${t}</span>`).join('')}</div></div>`;
}
function hintFor(){
  if(!P)return'';const ks=P.keys;const any=r=>ks.some(k=>r.test(k));
  if(any(/^st:/))return P.collect?'Clicca le frecce sugli indicatori; quelle con il bordo colorato raccolgono un token.':'Clicca le frecce accanto agli indicatori.';
  if(any(/^c:/))return P.preview?'Clicca una circoscrizione evidenziata: il riquadro mostra distanze e assi vinti dal politico.':'Clicca una circoscrizione evidenziata.';
  if(any(/^k:/))return'Clicca un candidato evidenziato sul tabellone.';
  if(any(/^h:/))return'Clicca una carta della mano.';
  if(any(/^m:/))return'Clicca le carte del mercato (in alto a destra).';
  if(any(/^t:/))return'Clicca una tessera evidenziata nell’elenco Tessere.';
  if(any(/^l:/))return'Clicca una legge nel riquadro Legge elettorale o un pulsante.';
  return'';
}
/* Riscrive un riquadro solo se è cambiato: un ridisegno a vuoto (es. segnali di presenza online) farebbe perdere i clic in corso. */
const put=(el,h)=>{if(el._h===h)return false;el._h=h;el.innerHTML=h;return true};
function renderView(){
  const keep={};document.querySelectorAll('[data-sk]').forEach(e=>keep[e.dataset.sk]=e.scrollTop);
  if(!S){put($('#app'),`<header><h1>Candidates</h1></header>`);put($('#bar'),'');put($('#ov'),'');return}
  const tp=S.turn&&S.phase==='turns'?S.turn.pid:null,mp=S.phase==='over'?null:S.viewer!=null?S.viewer:tp,tg=targetCircs();
  const lawOn=t=>(S.law==='S'&&'AB'.includes(t))||S.law===t;
  const tpts=(t,i)=>lockedPts(i,t);
  const tileOpen=ui.tiles||(P&&P.keys.some(k=>k.startsWith('t:')));
  put($('#app'),`<header><div class="brand"><h1>Candidates</h1><span class="rd" title="Round">Round <b>${Math.min(S.round,ROUNDS)}</b> di ${ROUNDS}${pips(Math.min(S.round,ROUNDS),ROUNDS,'rp')}</span></div>
   <div class="ord" title="Ordine di turno del round: da chi ha meno token in riserva">${S.order.map((i,n)=>`<span class="oc${i===tp?' cur':''}${pl(i).passed?' pas':''}" style="--pc:${pc(i)}"><em>${n+1}</em>${esc(pl(i).name)}<small>${tot(pl(i).res)} token</small></span>`).join('<span class="arw">›</span>')}</div>
   <span class="sp"></span><button class="hb" id="bRules">Regole</button>${NET.on?netHeader():'<button class="hb" id="bNew">Nuova partita</button>'}</header>
  <div class="main">
   <aside class="me" data-sk="me">${mp!=null?meHTML(mp):(S.phase==='over'?`<div class="mepan idle"><h4>Classifica finale</h4>${standings().map((x,n)=>`<div class="rk" style="--pc:${pc(x.i)}"><span class="avt"></span><b>${n+1}. ${esc(pl(x.i).name)}</b><span>${x.tot} pt</span></div>`).join('')}</div>`:`<div class="mepan idle"><h4>${S.phase==='final'?'Spoglio finale':'Inizio round'}</h4><p><small>Nessun giocatore di turno in questo momento.</small></p></div>`)}</aside>
   <section class="board"><div class="terrs">${TERR.map(t=>{const lo=lawOn(t.id);const pts=S.players.map((p,i)=>tpts(t.id,i)?`<span class="tp" style="--pc:${pc(i)}" title="${esc(p.name)}: punti locali nel territorio">${tpts(t.id,i)}</span>`:'').join('');return `<div class="terr t${t.id}${lo?' lawon':''}"><h3>${t.n}<small>${t.k} circoscrizioni</small>${lo?`<span class="lw" title="Bonus della legge in vigore">premio legge ${finalB().law[S.law]} pt</span>`:''}<span class="sp"></span>${pts}</h3><div class="cgrid">${S.circs.map((c,i)=>c.terr===t.id?circHTML(i,tg):'').join('')}</div></div>`}).join('')}</div>
    <p class="legend"><span class="lg"><i class="lk a0 t"></i> token sul collegamento</span><span class="lg"><span class="lv a1 on mini">3</span> preferenza attuale</span><span class="lg"><span class="cms st"><i style="--pc:var(--mut)"></i></span> posizione di un candidato</span><span class="lg">${IC[0]} economia · ${IC[1]} diritti civili · ${IC[2]} politica estera</span><span class="lg"><span class="axw" style="--pc:var(--mut)"><b>A</b></span> chi vince l’asse · Σ deciso dalla distanza totale · ⚑ dalla forza</span></p></section>
   <aside class="side">
    ${S.rank?`<div class="box"><h2>Forza nei ballottaggi</h2><ol class="rkf">${S.rank.map((i,n)=>`<li class="${fxc('rank:'+i)}" style="--pc:${pc(i)}"><em>${n+1}</em>${esc(pl(i).name)}</li>`).join('')}</ol><p class="note">Decide gli assi ancora pari dopo la distanza totale, il bonus di legge e il punteggio finale in parità. Si sale con Rosa 3, Nero 3, Rete di informatori e Osservatorio elettorale.</p></div>`:''}
    <div class="box"><h2>Elezioni intermedie</h2>${S.mid?`<ol class="rkf mid">${S.players.map((_,i)=>i).sort((a,b)=>midPts(b)-midPts(a)||force(a)-force(b)).map(i=>`<li style="--pc:${pc(i)}"><em>+${midPts(i)}</em>${esc(pl(i).name)}</li>`).join('')}</ol><p class="note">Punti già assegnati, di circoscrizione e di legge insieme.</p>`:S.round<=midR()?`<p class="note">${S.round===midR()?'<b>Alla fine di questo round</b>':`Alla fine del round ${midR()}`} votano le circoscrizioni aperte con almeno 2 candidati, senza chiudersi: 2 punti per 3 assi, 1 punto per 2 assi. Legge: ${MIDLAW.S} + ${MIDLAW.S} nei territori piccoli, ${MIDLAW.M} nel medio o nel grande.</p>`:'<p class="note">In questa partita non si sono tenute.</p>'}</div>
    <div class="box"><h2>Legge elettorale</h2><div class="laws">${Object.keys(LAWS).map(l=>{const k='l:'+l;return `<div class="law${S.law===l?' on':''}${kc(k)}${fxc('law:'+l)}"${ka(k)}><div><b>${LAWS[l]}</b>${S.law===l?'<span class="tag on">in vigore</span>':''}</div><span class="lp">${pips(S.laws[l],0,'pref')}<b>${S.laws[l]}</b></span><small>${LAWD[l]}</small></div>`}).join('')}</div></div>
    <div class="box"><h2>Mercato dei politici <small>mazzo ${S.deck.length}</small></h2><p class="note">Il costo in token dipende dalla posizione. I posti svuotati restano vuoti fino a fine turno, poi le carte scorrono verso i posti economici.</p><div class="mkt">${S.market.map((id,i)=>id?cardHTML(id,{k:'m:'+i,cost:COST[i]}):`<div class="pc mkgone">Posto vuoto<small>si riempie a fine turno</small></div>`).join('')}</div></div>
    ${S.players.length>1?`<div class="box"><h2>Schieramenti</h2><div class="opps">${S.players.map((_,i)=>i).filter(i=>i!==mp).map(oppHTML).join('')}</div></div>`:''}
    <div class="box"><h2><button class="tgl" id="tTiles" aria-expanded="${tileOpen}">Tessere <span>${tileOpen?'−':'+'}</span></button></h2>${tileOpen?['P','I'].map(x=>`<h4 class="th">${x==='P'?'Posizionamenti politici · Nero 3':'Idee cardine · Nero 6'}</h4><div class="tiles">${Object.keys(TL).filter(t=>t[0]===x).map(t=>{const k='t:'+t,ow=S.players.map((p,i)=>p.tiles.includes(t)?`<i style="--pc:${pc(i)}" title="${esc(p.name)}"></i>`:'').join('');return `<div class="tile${S.tilesAvail[t]?'':' gone'}${kc(k)}"${ka(k)} data-tt="tile|${t}"><div class="tih"><span class="tid">${t}</span><b>${esc(TL[t].n)}</b><span class="ow">${ow}</span><span class="av" title="Copie disponibili">${S.tilesAvail[t]}</span></div><p>${esc(TL[t].t)}</p></div>`}).join('')}</div>`).join(''):''}</div>
    <div class="box"><h2><button class="tgl" id="tLog" aria-expanded="${ui.log}">Cronaca <span>${ui.log?'−':'+'}</span></button></h2>${ui.log?`<div class="log" data-sk="log">${S.log.slice().reverse().slice(0,100).map(l=>`<div${/^—/.test(l.t)?' class="rh"':''}><span class="r">R${l.r}</span> ${esc(l.t)}</div>`).join('')}</div>`:''}</div>
   </aside></div>`);
  if($('#bNew'))$('#bNew').onclick=()=>newGameDialog();$('#bRules').onclick=()=>rulesDialog();if(NET.on)netBindHeader();
  $('#tTiles').onclick=()=>{ui.tiles=!ui.tiles;render()};$('#tLog').onclick=()=>{ui.log=!ui.log;render()};
  /* bar */
  const bar=$('#bar');
  if(P&&!P.ov){const w=P.who!=null?P.who:tp;bar.style.setProperty('--pc',w!=null?pc(w):'var(--acc)');
    const order=['main','track','place','free','x','end'],names={main:'Azioni principali',track:'Azioni dei tracciati',place:'Colloca token (gratis)',free:'Gratis'};
    const grp={};P.buttons.forEach(b=>{(grp[b.g||'x']=grp[b.g||'x']||[]).push(b)});
    const cancel=acting&&!S.noCancel&&!P.turn&&!P.waiting?`<button class="btn ghost" data-k="cancel" title="Esc">Annulla azione</button>`:'';
    const hk=P.keys.filter(k=>k.startsWith('h:'));const strip=hk.length?`<div class="hstrip${mp===S.viewer?' dup':''}">${hk.map(k=>cardHTML(k.slice(2),{k})).join('')}</div>`:'';
    const last=S.log[S.log.length-1];
    put(bar,`<div class="bt"><span class="avt"></span><div><div class="tx">${w!=null?`<b class="who">${esc(pl(w).name)}</b> `:''}${esc(P.text||'')}</div>${hintFor()?`<div class="hint">${hintFor()}${cancel?' · Esc per annullare':''}</div>`:last?`<div class="hint">Ultimo evento: ${esc(last.t)}</div>`:''}</div></div>
    <div class="bb">${order.filter(g=>grp[g]).map(g=>`<div class="grp g-${g}">${names[g]?`<span class="gl">${names[g]}</span>`:''}<div class="gb">${grp[g].map(b=>`<button class="btn ${b.cls||''}${b.sub?' big':''}" data-k="${b.k}" ${b.dis?'disabled':''} data-tt="btn|${b.k}"${b.dis?` title="${esc(b.title||'')}"`:''}>${esc(b.l)}${b.sub?`<small>${esc(b.sub)}</small>`:''}</button>`).join('')}</div></div>`).join('')}${cancel?`<div class="grp"><div class="gb">${cancel}</div></div>`:''}</div>${strip}`)}
  else put(bar,'');
  /* overlay */
  const ov=$('#ov');
  if(P&&P.ov){const p=pl(P.ov.pid);const since=P.ov.recap?S.log.filter(l=>l.id>(p.seen||0)&&!/^—/.test(l.t)).slice(-8):[];
    put(ov,`<div class="ovw solid"><div class="hand-off" style="--pc:${pc(P.ov.pid)}"><span class="avt big"></span><p>Passa il dispositivo a</p><h2>${esc(p.name)}</h2><p class="sub">${esc(P.ov.title)}${P.ov.sub?' · '+esc(P.ov.sub):''}</p>${since.length?`<div class="recap"><h4>Nel frattempo</h4>${since.map(l=>`<div>${esc(l.t)}</div>`).join('')}</div>`:''}<button class="btn go big" data-k="ready">${esc(P.buttons[0].l)}<small>gli altri distolgano lo sguardo</small></button></div></div>`)}
  else if(P&&P.modal){const nu=put(ov,`<div class="ovw"><div class="dlg" role="dialog" aria-modal="true"><h2>${esc(P.modal.title)}</h2>${P.modal.html}<div class="acts">${P.buttons.map(b=>`<button class="btn ${b.cls||''}" data-k="${b.k}">${esc(b.l)}</button>`).join('')}${acting&&!S.noCancel&&!P.buttons.length&&!P.waiting?'<button class="btn ghost" data-k="cancel">Annulla azione</button>':''}${P.waiting?`<p class="waitn">In attesa che <b>${esc(pl(P.waitFor).name)}</b> prosegua…</p>`:''}</div></div></div>`);const f=ov.querySelector('.btn.go');if(f&&nu)f.focus({preventScroll:true})}
  else put(ov,'');
  document.querySelectorAll('[data-sk]').forEach(e=>{if(keep[e.dataset.sk])e.scrollTop=keep[e.dataset.sk]});
  if(tipCur&&!document.body.contains(tipCur))hideTip();
}
document.addEventListener('keydown',e=>{
  if(!P||$('#xo').innerHTML)return;
  if(e.key==='Escape'){const b=document.querySelector('[data-k=cancel]')||document.querySelector('#bar [data-k=done],#bar [data-k=skip]');if(b){e.preventDefault();b.click()}}
  if(e.key==='Enter'&&!e.target.closest('button,[tabindex],input')){const b=document.querySelector('#ov .btn.go:not([disabled])')||document.querySelector('#bar .btn.go:not([disabled])');if(b){e.preventDefault();b.click()}}
});
function flash(t,remote){if(NET.on&&NET.host&&!remote)netSend({t:'flash',x:t});let h=$('#toasts');if(!h){h=document.createElement('div');h.id='toasts';document.body.appendChild(h)}const d=document.createElement('div');d.className='flash';d.textContent=t;h.appendChild(d);setTimeout(()=>d.remove(),3800)}
function closeX(){$('#xo').innerHTML=''}
/* ---------- tooltips ---------- */
const EFFL={
M1:'Quando candidi questo politico prendi 1 token a scelta — giallo, rosa o nero — dalla riserva comune e lo metti nella tua riserva.',
M2:'Quando candidi questo politico sali di 1 nella forza nei ballottaggi: ti scambi di posto con chi sta subito sopra di te. Se sei già il più forte prendi invece 1 token a scelta.',
M3:'Quando candidi questo politico aggiungi 1 preferenza a una legge elettorale a tua scelta. Se quella legge supera le preferenze della legge in vigore, entra in vigore.',
S1:'Quando candidi questo politico sposti di 1 livello un indicatore della sua circoscrizione, avvicinandolo al valore del politico su quell’asse. Se attraversi un collegamento con un token, lo raccogli normalmente.',
S2:'Quando candidi questo politico scegli un’altra circoscrizione aperta dello stesso territorio e sposti di 1 livello un suo indicatore verso il valore di questo politico su quell’asse. Non raccogli token.',
S3:'Una volta, quando si risolve l’elezione della sua circoscrizione: se un avversario vince tutti e tre gli assi, ottiene al massimo 2 punti invece di 3. Non cambia chi vince e non dà punti al proprietario.',
S4:'Una volta, quando si risolve l’elezione della sua circoscrizione: se questo politico vince 2 assi su 3, ottiene 3 punti invece di 2. Non si applica se il proprietario ha dichiarato lui stesso l’elezione anticipata.'};
const TIER={Versatile:'Profilo vicino al centro: si adatta a molte circoscrizioni, perciò non ha effetti.',Mixed:'Profilo intermedio con un effetto una tantum di utilità moderata.',Polarized:'Profilo estremo, più difficile da piazzare, con un effetto una tantum più incisivo.'};
const SLOTL={
Y:{2:'Sposta di 1 livello un indicatore qualsiasi di una circoscrizione aperta, in qualunque direzione, anche dove non hai candidati. Non raccogli il token del collegamento, che resta al suo posto.',3:'Dai 1 preferenza a una legge elettorale a scelta. Se supera le preferenze di quella in vigore, la nuova legge entra in vigore. Con Rete di alleanze (P8) ne dai 2.',5:'Scarta un politico dalla mano e mettilo da parte: a fine partita il suo simbolo conta per il bonus di affiliazione come se fosse candidato, ma non occupa circoscrizioni e non vince elezioni.',6:'Dichiara un’elezione anticipata in una circoscrizione aperta con almeno 2 candidati. Si vota subito e la circoscrizione si chiude per sempre: indicatori, token e candidati non cambiano più. Chi la dichiara ottiene al massimo 2 punti lì. Il valore finale dipende comunque dalla legge in vigore a fine partita.'},
P:{2:'Scambia uno a uno quanti politici vuoi della tua mano con politici del mercato. Ogni carta ceduta prende il posto di quella presa: non paghi i prezzi del mercato.',3:'Scegli uno: sali di 1 nella forza nei ballottaggi (se sei già primo prendi 1 token), oppure sposta un tuo candidato in un’altra circoscrizione aperta; se lì hai già un candidato, i due si scambiano. Spostare un candidato non riattiva il suo effetto. Con Opposizione organizzata (I4) fai anche l’altra opzione.',5:'Candida gratuitamente un politico della mano in una circoscrizione aperta dove non hai candidati.',6:'Rimuovi un politico avversario da una circoscrizione aperta: va negli scarti. Il proprietario può subito sostituirlo gratuitamente con un politico della propria mano.'},
B:{2:'Scegli quante carte del mercato vuoi scartare. A fine turno le rimaste scorrono verso i posti economici e il mercato si riempie dal mazzo.',3:'Prendi una tessera Posizionamento politico (potenziamento permanente; non puoi averne due uguali) e sali di 1 nella forza nei ballottaggi. Se sei già primo prendi 1 token a scelta.',5:'Pesca 2 politici dal mazzo: candidane uno gratuitamente dove non hai candidati, e scarta l’altro.',6:'Prendi una tessera Idea cardine: effetti più potenti, una sola copia per partita.'}};
function curP(){return S&&S.turn?S.turn.pid:S?S.viewer:null}
function tipBox(title,meta,body,extra=''){return `<div class="tth"><b>${title}</b>${meta?`<span>${meta}</span>`:''}</div>${body?`<p>${body}</p>`:''}${extra}`}
function ownNotes(list){const i=curP();if(i==null||!S)return'';const own=list.filter(t=>has(i,t));return own.length?`<div class="ttn">${own.map(t=>`<b>${t} ${esc(TL[t].n)}</b>: ${esc(TL[t].t)}`).join('<br>')}</div>`:''}
function slotTip(c,s){
  const kind=s===2||s===5?'Bonus gratuito':s===3||s===6?`Azione principale · 1 iniziativa + ${s} token ${COLN[c]}`:'Avanzamento';
  const i=curP(),p=i!=null?pl(i):null;
  const st=p?(p.tr[c]>=s?'Raggiunto':`Mancano ${s-p.tr[c]} token ${COLN[c]}`)+((s===2||s===5)&&p.used[c+s]?' · già usato in questo round':''):'';
  const body=SLOTL[c][s]||'Nessun effetto: serve solo ad arrivare agli slot successivi.';
  const how=s===2||s===5?'Si attiva subito quando collochi il token in questo slot (una volta per round). Non consuma token.':s===3||s===6?`Quando hai almeno ${s} token, usala come azione principale: consuma ${s} token del tracciato, che contano per il bonus di equilibrio.`:'';
  return tipBox(`${COLN[c]} ${s}${SLOTCAP[c][s]?' · '+SLOTCAP[c][s]:''}`,kind,esc(body),`${how?`<p class="ttm">${how}</p>`:''}${st?`<div class="ttn">${st}</div>`:''}${c==='B'&&s===3?ownNotes([]):''}`);
}
function cardTip(id,ci){
  const c=CARD[id],e=c.e?EFF[c.e]:null;
  let near='';
  if(ci!=null&&S.circs[ci]){const cc=S.circs[ci];near=`<div class="ttn">Distanza dalle preferenze di ${esc(cc.name)}: ${[0,1,2].map(a=>`${AXS[a]} <b>${Math.abs(c.v[a]-cc.v[a])}</b>`).join(' · ')}</div>`}
  return `<div class="ttc">${portrait(id)}<div><b>${esc(c.n)}</b><span><span class="af ${c.a}">${AFS[c.a][1]}</span> Affiliazione ${AFS[c.a][0]} · ${c.f}</span></div></div>
  <div class="ttv">${[0,1,2].map(a=>`<div>${IC[a]}<span>${AXN[a]}</span><b>${c.v[a]}</b></div>`).join('')}</div>
  ${e?`<p><b>${esc(e.n)}</b> · si attiva ${effTime(c.e)}<br>${esc(EFFL[c.e])}</p>`:'<p><b>Nessun effetto.</b></p>'}<p class="ttm">${TIER[c.f]}</p>${near}`;
}
function btnTip(k){
  const i=curP();
  if(k==='a:inf')return tipBox('Influenzare l’elettorato','Azione principale · 1 iniziativa','Fai fino a 3 scatti di un livello sugli indicatori delle circoscrizioni aperte, in qualunque combinazione: anche lo stesso indicatore più volte, anche dove non hai candidati.',`<p class="ttm">Quando un indicatore attraversa un collegamento con un token, quel token va nella tua riserva. Il collegamento resta vuoto fino all’inizio del prossimo round, quindi chi torna indietro sullo stesso tratto non raccoglie nulla.</p>${ownNotes(['P0','P1','P2','I1'])}`);
  if(k==='a:sel')return tipBox('Selezionare politici','Azione principale · 1 iniziativa + token',`Prendi dal mercato quanti politici vuoi, uno alla volta: l’iniziativa si paga solo per il primo. Ognuno costa i token indicati dalla sua posizione (${COST.join(', ')}), pagabili con token di qualunque colore della riserva (non quelli già sui tracciati).`,`<p class="ttm">I prezzi non cambiano durante il turno. Quando lo chiudi, le carte rimaste scorrono verso i posti economici e il mercato si riempie dal mazzo. A inizio round chi ha più di ${HAND} politici in mano deve scartare l’eccesso.</p>${ownNotes(['P3','P4'])}`);
  if(k==='a:cand')return tipBox('Candidare un politico','Azione principale · 1 iniziativa','Metti un politico della mano in una circoscrizione aperta in cui non hai ancora un candidato. Tutti lo vedono e il suo effetto scatta subito, una sola volta.',`<p class="ttm">A fine partita chi non ha candidati in una circoscrizione la perde automaticamente: punta ad averne uno ovunque. Mentre scegli, ogni circoscrizione mostra quanto il politico è vicino alle sue preferenze.</p>${ownNotes(['I2','P5','P7'])}`);
  const m=k.match(/^a:([YPB])([36])$/);if(m)return slotTip(m[1],+m[2]);
  const r=k.match(/^r:(\d+):([YPB])$/);if(r&&S.turn&&+r[1]===S.turn.pid&&P&&P.turn){const p=pl(+r[1]),n=p.tr[r[2]]+1;return tipBox(`Colloca un token ${COLN[r[2]]}`,'Azione gratuita',`Sposta un token dalla riserva al tracciato ${COLN[r[2]]}, nello slot ${n}.`,`${SLOTL[r[2]][n]?`<div class="ttn"><b>Slot ${n}${n===2||n===5?' · bonus immediato':n===3||n===6?' · sblocca un’azione':''}</b>: ${esc(SLOTL[r[2]][n])}</div>`:''}`)}
  if(r)return tipBox(`Token ${COLN[r[2]]}`,'Riserva','Token raccolti spostando gli indicatori. Si spendono nel mercato o si collocano sui tracciati.');
  if(k==='f:conv')return tipBox('Converti politici in iniziativa','Azione gratuita','Elimina 3 politici dalla mano (vanno negli scarti) e ottieni subito 1 iniziativa in più per questo round.');
  if(k==='f:scroll')return tipBox('Scorri il mercato','Azione gratuita · 1 token','Paga 1 token di qualunque colore: la carta nel posto più economico viene scartata. A fine turno le altre scorrono e una nuova entra dal mazzo.','<p class="ttm">Regola del prototipo: il concept non fissa ancora il costo.</p>');
  if(k==='f:up6')return tipBox(TL.P6.n,'Azione gratuita · 1 token · tessera P6',esc(TL.P6.t));
  if(k==='f:agenda')return tipBox(TL.I3.n,'Azione gratuita · tessera I3',esc(TL.I3.t));
  if(k==='pass')return tipBox('Passa','Fine della tua partecipazione al round','Non farai altre azioni fino al prossimo round; l’iniziativa non spesa si perde. Il round finisce quando tutti hanno passato.');
  if(k==='end')return tipBox('Fine turno','','Chiudi il turno: tocca al prossimo giocatore nell’ordine. Tornerai a giocare finché non passi.');
  if(k==='undo')return tipBox('Annulla mossa','','Riporta la partita a prima della tua ultima mossa di questo turno. Non è possibile dopo aver pescato carte, rimosso un avversario o chiuso una circoscrizione.');
  return'';
}
function tipHTML(key){
  if(!S)return'';const [t,a,b]=key.split('|');
  if(t==='card')return cardTip(a,b!==undefined&&b!==''?+b:null);
  if(t==='slot')return slotTip(a,+b);
  if(t==='btn')return btnTip(a);
  if(t==='tile')return tipBox(`${a} · ${esc(TL[a].n)}`,a[0]==='P'?'Posizionamento politico · Nero 3':'Idea cardine · Nero 6',esc(TL[a].t),`<p class="ttm">${a[0]==='P'?`Copie: ${NP()>2?2:1}; non puoi averne due uguali.`:'Una sola copia per partita.'} Disponibili: ${S.tilesAvail[a]}.</p>`);
  return'';
}
const tipEl=document.createElement('div');tipEl.id='tip';tipEl.setAttribute('role','tooltip');document.body.appendChild(tipEl);
let tipCur=null,tipT=0;
function hideTip(){clearTimeout(tipT);tipCur=null;tipEl.classList.remove('on')}
function showTip(el){
  const h=tipHTML(el.dataset.tt);if(!h){hideTip();return}
  tipCur=el;tipEl.innerHTML=h;tipEl.classList.add('on');
  const r=el.getBoundingClientRect(),w=tipEl.offsetWidth,hh=tipEl.offsetHeight,m=10;
  let x=r.left+r.width/2-w/2;x=Math.max(m,Math.min(x,innerWidth-w-m));
  let y=r.top-hh-m;if(y<m)y=r.bottom+m;if(y+hh>innerHeight-m)y=Math.max(m,innerHeight-hh-m);
  tipEl.style.left=x+'px';tipEl.style.top=y+'px';
}
document.addEventListener('mouseover',e=>{const el=e.target.closest('[data-tt]');if(el===tipCur)return;clearTimeout(tipT);if(!el){hideTip();return}tipT=setTimeout(()=>{if(document.body.contains(el))showTip(el)},220)});
document.addEventListener('focusin',e=>{const el=e.target.closest('[data-tt]');if(el)showTip(el);else hideTip()});
document.addEventListener('pointerdown',hideTip);document.addEventListener('scroll',hideTip,true);document.addEventListener('keydown',e=>{if(e.key==='Escape')hideTip()});

function rulesDialog(){
  $('#xo').innerHTML=`<div class="ovw"><div class="dlg rules"><h2>Regole di questa versione</h2>
  <p>Configurazione sperimentale: 12 circoscrizioni in 4 territori (2, 2, 3, 5), indicatori da 1 a 5, 10 round, 3 iniziative di base. Le scelte segnate come <b>prototipo</b> colmano punti ancora aperti nel concept e sono facili da cambiare.</p>
  <h3>Round</h3><ul><li>Inizio: iniziativa a 3 (+ Organizzazione federale), ripristino di tutti i token delle circoscrizioni aperte, limite di 5 politici in mano, ordine di turno dal giocatore con meno token in riserva (parità: ordine precedente).</li><li>A turno ognuno fa <b>un’azione principale</b> (1 iniziativa) più azioni gratuite, oppure <b>passa</b>: chi passa è fuori fino al round successivo. L’iniziativa non spesa si perde.</li></ul>
  <h3>Azioni principali</h3><ul><li><b>Influenzare l’elettorato</b>: 3 scatti di un livello, anche sullo stesso indicatore. Attraversando un collegamento con un token lo raccogli; i collegamenti svuotati restano vuoti fino al round successivo.</li><li><b>Selezionare politici</b>: prendi quante carte vuoi dal mercato pagando il costo della loro posizione (0, 1, 1, 2, 2) in token di qualunque colore. L’iniziativa si paga una volta sola per turno. I posti svuotati restano vuoti e i prezzi non cambiano; quando chiudi il turno le carte rimaste scorrono e il mercato si rifornisce dal mazzo.</li><li><b>Candidare</b>: un politico dalla mano in una circoscrizione aperta dove non hai candidati. Il politico è visibile a tutti e il suo effetto scatta subito, una sola volta: vale anche per le candidature gratuite e per le sostituzioni. Spostarlo o scambiarlo non riattiva l’effetto.</li><li><b>Azioni dei tracciati</b> (slot 3 e 6): consumano 3 o 6 token del tracciato.</li></ul>
  <h3>Azioni gratuite</h3><ul><li>Collocare token dalla riserva sui tracciati: gli slot 2 e 5 danno un bonus immediato, una volta per round per slot.</li><li>Eliminare 3 politici dalla mano per 1 iniziativa.</li><li><b>Prototipo</b>: scorrere il mercato pagando 1 token (esce la carta più economica; il posto si riempie a fine turno).</li></ul>
  <h3>Elezione di una circoscrizione</h3><ul><li>Ogni asse va a un solo giocatore. Vince il candidato più vicino al valore della circoscrizione; in parità quello con la distanza totale minore sui tre assi; se la parità resta, il giocatore con più <b>forza nei ballottaggi</b>.</li><li>Ogni asse vinto vale 1 punto: nella stessa circoscrizione possono fare punti più giocatori.</li><li>Un candidato da solo vince tutti e tre gli assi. Chi non ha candidati non prende punti.</li><li>Conquista la circoscrizione chi vince più assi, con gli stessi spareggi: conta solo per la parità nel punteggio finale.</li><li>Elezione anticipata (Giallo 6): almeno 2 candidati, si vota subito e la circoscrizione si chiude; chi la dichiara ottiene al massimo 2 punti.</li></ul>
  <h3>Elezioni intermedie</h3><ul><li>Si tengono quando tutti hanno passato nel round 5 in due giocatori, nel round 4 in tre o quattro. Votano solo le circoscrizioni aperte con almeno 2 candidati; restano aperte e i candidati restano al loro posto.</li><li>Chi vince 3 assi prende 2 punti, chi ne vince 2 prende 1 punto, un solo asse non dà punti. Gli spareggi sono quelli normali.</li><li>Bonus della legge in vigore in quel momento: ${MIDLAW.S} + ${MIDLAW.S} nei due territori piccoli, oppure ${MIDLAW.M} nel medio o nel grande, a chi ha più punti intermedi nel territorio. In parità decide la forza nei ballottaggi.</li><li>Macchina elettorale e Leadership carismatica valgono solo all’elezione vera e propria.</li></ul>
  <h3>Forza nei ballottaggi</h3><ul><li>È una classifica senza ex aequo. All’inizio è l’inverso dell’ordine di turno del primo round: chi gioca per ultimo è il più forte.</li><li><b>Salire di 1</b> significa scambiarsi di posto con chi sta subito sopra. Chi è già primo prende invece 1 token a scelta.</li><li>Si sale con Rosa 3 (in alternativa allo spostamento), Nero 3 (insieme al Posizionamento), Rete di informatori al piazzamento e Osservatorio elettorale pagando 1 token.</li></ul>
  <h3>Legge elettorale</h3><ul><li><b>Prototipo</b>: all’inizio è in vigore una legge a caso; una legge entra in vigore quando supera le preferenze di quella attuale (a parità resta quella in vigore).</li><li>Bonus finale: 4+4 a chi prevale nei due territori piccoli, oppure 8 nel medio o nel grande; prevale chi ha più punti locali nel territorio. In parità il bonus va per intero a chi ha più forza nei ballottaggi.</li></ul>
  <h3>Punteggio finale</h3><ul><li>Punti locali + punti delle intermedie + bonus della legge + affiliazione (simbolo più frequente tra candidati e messi da parte: 4→1, 5→2, 6→3, 7→4, 8+→5) + equilibrio (minimo dei token spesi in azioni 3 e 6 per colore: 3→1, 6→2, 9→3, 12→4).</li></ul>
  <h3>Informazioni nascoste</h3><ul><li>Con “mani nascoste” attivo, a ogni cambio di giocatore compare una schermata di passaggio: solo chi è di turno vede la propria mano. I candidati sono sempre visibili a tutti.</li><li>Si parte con 1 politico in mano; <b>prototipo</b>: anche 1 token per colore. Il mercato ha 5 posti.</li></ul>
  <div class="acts"><button class="btn go" id="xClose">Chiudi</button></div></div></div>`;$('#xClose').onclick=closeX;
}
function newGameDialog(){
  if(NET.on){netNewGameDialog();return}
  let n=S?NP():2;let saved=null;try{saved=localStorage.getItem(KEY)}catch(e){}
  const canResume=!S&&saved;
  const draw=()=>{
    const val=i=>esc((document.getElementById('pn'+i)||{}).value||'Giocatore '+(i+1));
    $('#xo').innerHTML=`<div class="ovw solid"><div class="dlg setup"><div class="sh"><div><small>2–4 giocatori · stesso schermo oppure online</small><h2>Candidates</h2></div><div class="faces">${['POL-101','POL-042','POL-116','POL-030'].map(portrait).join('')}</div></div>
    <ol class="how"><li><b>Ingaggia</b> politici dal mercato pagando token.</li><li><b>Candidali</b> nelle 12 circoscrizioni: il loro effetto scatta subito.</li><li><b>Sposta le preferenze</b> verso i tuoi candidati e raccogli token per i tracciati.</li><li>Dopo 10 round si vota: conta anche <b>la legge elettorale</b>.</li></ol>
    <label>Numero di giocatori</label><div class="seg">${[2,3,4].map(k=>`<button class="btn ${k===n?'go':''}" data-n="${k}" aria-pressed="${k===n}">${k} giocatori</button>`).join('')}</div>
    <div class="pnames">${Array.from({length:n},(_,i)=>`<div class="pnr" style="--pc:${pc(i)}"><span class="avt"></span><label for="pn${i}">${PCOL[i][0]}</label><input type="text" id="pn${i}" maxlength="20" value="${val(i)}"></div>`).join('')}</div>
    <label class="chk"><input type="checkbox" id="hidOpt" ${(document.getElementById('hidOpt')||{checked:true}).checked?'checked':''}><span><b>Mani nascoste</b><small>Tra un giocatore e l’altro compare una schermata di passaggio con il riepilogo di cosa è successo.</small></span></label>
    ${savedHTML()}
    <div class="acts">${S?'<button class="btn ghost" id="xCancel">Annulla</button>':''}<button class="btn" id="xOnline">Gioca online…</button>${canResume?'<button class="btn" id="xResume">Riprendi la partita salvata</button>':''}<button class="btn go big" id="xStart">Inizia la campagna</button></div></div></div>`;
    document.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{n=+b.dataset.n;draw()});
    $('#xStart').onclick=()=>{const names=Array.from({length:n},(_,i)=>($('#pn'+i).value.trim()||'Giocatore '+(i+1)).slice(0,20));const hid=$('#hidOpt').checked;closeX();P=null;newGame(names,hid);checkpoint();mainLoop()};
    if(S)$('#xCancel').onclick=closeX;
    $('#xOnline').onclick=()=>onlineDialog();
    bindSaved(draw);
    if(canResume)$('#xResume').onclick=()=>{closeX();resume(saved)};
  };draw();
}
function checkpoint(){stable=JSON.stringify(S);if(NET.on){if(NET.host)netCheckpoint()}else{try{localStorage.setItem(KEY,stable)}catch(e){}}render()}
/* Porta un salvataggio in corso alle regole attuali. Le partite concluse restano com'erano. */
function upgradeRules(){
  if((S.v||1)>=RULES||S.phase==='over')return;
  const old=S.v||1;S.v=RULES;S.midR=old===5?5:midRound(S.players.length);if(!S.rank)S.rank=S.order.slice().reverse();
  S.circs.forEach(c=>c.cands.forEach(k=>{delete k.rev;delete k.used}));S.players.forEach(p=>{delete p.known}); // i candidati ancora coperti diventano palesi, senza attivare l'effetto
  const t='Partita iniziata con regole precedenti: prosegue con quelle attuali. '+(old<4?'I candidati già piazzati sono ora visibili a tutti, senza attivare effetti. ':'')+'Le circoscrizioni chiuse mantengono i loro punti e i bonus finali seguono i valori nuovi.'+(!S.mid&&S.round>midR()?' Le elezioni intermedie non si tengono, perché il loro round è già passato.':'');log(t);flash(t);
}
function resume(json){try{S=JSON.parse(json);upgradeRules();P=null;undo=[];render();mainLoop()}catch(e){console.error(e);S=null;newGameDialog()}}

/* ======================================================================
 * ONLINE — un dispositivo (host) esegue il motore; gli altri ricevono lo
 * stato e rispondono ai prompt che li riguardano. Trasporto: CandNet.
 * ====================================================================== */
const ONL=window.CandNet;
const nm=i=>(S&&S.players[i])?S.players[i].name:(NET.seats[i]&&NET.seats[i].name)||('Giocatore '+(i+1));
function answerer(){if(!P)return null;if(P.who!=null)return P.who;if(S&&S.turn&&S.phase==='turns')return S.turn.pid;return NET.hostSeat}
function iAnswer(){return answerer()===NET.seat}
function viewP(){
  if(!P||iAnswer())return P;const w=answerer(),base={keys:[],buttons:[],sel:[],ks:new Set(),waiting:true,waitFor:w};
  if(P.modal&&P.who==null)return Object.assign(base,{modal:P.modal,who:w,text:''});
  if(P.final)return Object.assign(base,{who:null,text:'Partita conclusa. L’host può avviare una nuova partita.'});
  return Object.assign(base,{who:w,text:'sta decidendo la prossima mossa…'});
}
function render(){
  if(!NET.on||!S){renderView();return}
  const sv=S.viewer,rp=P;S.viewer=NET.seat;P=viewP();
  try{renderView()}finally{S.viewer=sv;P=rp}
  const mine=!!P&&iAnswer();
  if(mine&&!NET.wasMine){try{navigator.vibrate&&navigator.vibrate(90)}catch(e){}if(document.hidden)document.title='● Tocca a te — Candidates'}
  NET.wasMine=mine;
  if(NET.host&&!NET.syncQ){NET.syncQ=true;queueMicrotask(()=>{NET.syncQ=false;netSync()})}
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)document.title='Candidates';else if(NET.on&&NET.host)netFlushSave()});
addEventListener('pagehide',()=>{if(NET.on&&NET.host)netFlushSave()});

function netSend(m){if(NET.ch)try{NET.ch.send(m)}catch(e){console.warn(e)}}
function netSync(){
  if(!NET.on||!NET.host||!S)return;
  const cur=JSON.stringify(S);
  const sOut=JSON.parse(cur);if(sOut.log.length>100)sOut.log=sOut.log.slice(-100);
  const pOut=P?{seq:P.seq,who:P.who,text:P.text,keys:P.keys,buttons:P.buttons,sel:P.sel,modal:P.modal,ov:P.ov,preview:P.preview,collect:P.collect,turn:P.turn,final:P.final}:null;
  netSend({t:'sync',seq:++NET.seq,S:sOut,P:pOut,a:acting,h:NET.hostSeat,cp:cur===stable,fx:NET.fx.splice(0)});
}
function netCheckpoint(){netMeta();NET.dirty=true;clearTimeout(NET.saveT);NET.saveT=setTimeout(netFlushSave,600)}
function netFlushSave(){
  clearTimeout(NET.saveT);if(!NET.dirty||!NET.host||!stable)return;NET.dirty=false;
  ONL.rpc('save_state',{p_code:NET.code,p_client:NET.me,p_state:JSON.parse(stable),p_status:S&&S.phase==='over'?'over':'playing',p_seq:++NET.cpSeq}).catch(e=>{console.warn('save_state',e);NET.dirty=true});
}
function netApplyRoom(v){NET.seat=v.you;NET.hostSeat=v.host_seat;NET.seats=v.seats||[];NET.host=!!v.is_host;NET.seatIds=v.seat_ids||[];NET.cpSeq=Math.max(NET.cpSeq,v.state_seq||0)}
const seatOnline=i=>i===NET.seat?NET.status==='online':NET.presence.some(p=>p.seat===i);
function hostGone(){return!NET.host&&NET.hostGoneAt&&Date.now()-NET.hostGoneAt>6000}

function netOnMessage(m){
  if(!m||!m.t)return;
  if(m.t==='sync'){
    if(NET.host)return;
    if((m.S.v||1)!==RULES&&m.S.phase!=='over'){if(!NET.verWarn){NET.verWarn=true;flash('L’host usa una versione diversa del gioco: ricaricate entrambi la pagina.')}return}
    if(m.h===NET.hostSeat&&m.seq<=NET.lastSeq)return;
    NET.lastSeq=m.seq;NET.hostSeat=m.h;
    S=m.S;acting=!!m.a;if(m.cp)NET.stable=JSON.stringify(m.S);
    if(m.P){P=Object.assign({},m.P);P.ks=new Set(P.keys);const ps=P.seq;P.res=k=>{netSend({t:'ans',from:NET.me,ps,k});render()};P.rej=()=>{netSend({t:'ans',from:NET.me,ps,k:'cancel'});render()}}else P=null;
    (m.fx||[]).forEach(k=>fx.set(k,performance.now()));
    if(NET.screen){NET.screen=null;closeX()}
    netMeta();
    render();return;
  }
  if(m.t==='flash'){if(!NET.host)flash(m.x,true);return}
  if(m.t==='ans'){
    if(!NET.host||!P||P.seq!==m.ps)return;
    const seat=NET.seatIds.indexOf(m.from);if(seat<0||seat===NET.seat||seat!==answerer())return;
    if(m.k==='cancel'){if(acting&&!S.noCancel){const r=P.rej;P=null;r(CANCEL)}return}
    if(P.ks.has(m.k)||P.buttons.some(b=>b.k===m.k&&!b.dis)){const r=P.res;P=null;r(m.k)}
    return;
  }
  if(m.t==='hello'){if(NET.host){if(m.from&&!NET.seatIds.includes(m.from))netRefreshRoom();netSync()}return}
  if(m.t==='lobby'){netRefreshRoom();return}
  if(m.t==='host'){
    if(m.id===NET.me)return;
    if(NET.host){NET.host=false;P=null;acting=false;flash(`${nm(m.seat)} ha preso il controllo della partita.`)}
    NET.hostSeat=m.seat;NET.lastSeq=-1;NET.hostGoneAt=0;render();return;
  }
}
async function netRefreshRoom(){
  try{const v=await ONL.rpc('get_room',{p_code:NET.code,p_client:NET.me});const wasHost=NET.host;netApplyRoom(v);if(wasHost&&!v.is_host)NET.host=false;if(NET.screen==='lobby'){if(v.status!=='lobby'&&!NET.host){NET.screen='wait';netWaitScreen()}else lobbyDialog()}render()}
  catch(e){console.warn(e);if(NET.screen==='lobby'){flash(e.message);netLeave(true)}}
}
function netConnect(name){
  if(NET.ch)NET.ch.close();
  NET.ch=ONL.channel(NET.code,{id:NET.me,seat:NET.seat,name},{
    message:netOnMessage,
    presence:list=>{
      NET.presence=list.filter(p=>p.id!==NET.me);
      const hp=NET.host||NET.presence.some(p=>p.seat===NET.hostSeat);
      if(hp)NET.hostGoneAt=0;else if(!NET.hostGoneAt){NET.hostGoneAt=Date.now();setTimeout(()=>{render();if(NET.screen==='wait')netWaitScreen()},6500)}
      if(NET.screen==='lobby')netRefreshRoom();else if(NET.screen==='wait')netWaitScreen();
      if(NET.host)netSync();
      render();
    },
    status:s=>{const was=NET.status;NET.status=s;if(s==='online'&&was!=='online'&&!NET.host)netSend({t:'hello',from:NET.me});render()}
  });
}
async function netEnter(v,name){
  NET.on=true;NET.code=v.code;NET.me=ONL.clientId();netApplyRoom(v);
  ONL.saveSession({code:v.code,name});ONL.saveRoom({code:v.code,name,status:v.status});
  const u=new URL(location.href);u.searchParams.set('room',v.code);history.replaceState(null,'',u);
  netConnect(name);
  if(v.status==='lobby'){NET.screen='lobby';lobbyDialog();setTimeout(()=>netSend({t:'lobby'}),400);return}
  if(NET.host&&v.state){NET.screen=null;closeX();netResumeAsHost(JSON.stringify(v.state));return}
  NET.screen='wait';netWaitScreen();
}
function netResumeAsHost(json){netSend({t:'host',id:NET.me,seat:NET.seat});S=JSON.parse(json);upgradeRules();P=null;undo=[];acting=false;NET.seq=Math.max(NET.seq,NET.lastSeq)+1;checkpoint();mainLoop()}
function shareLink(){const u=new URL(location.href.split(/[?#]/)[0]);u.searchParams.set('room',NET.code);if(ONL.mode==='local')u.searchParams.set('net','local');return u.toString()}

/* ---------- schermate ---------- */
function onlineDialog(prefill){
  const sess=ONL&&ONL.loadSession();
  if(!ONL||!ONL.available){
    $('#xo').innerHTML=`<div class="ovw solid"><div class="dlg setup"><h2>Gioco online</h2><p>La modalità online non è ancora configurata su questa installazione: servono le variabili <code>SUPABASE_URL</code> e <code>SUPABASE_ANON_KEY</code> al momento del build (vedi README).</p><p><small>Per provarla tra schede dello stesso browser apri la pagina con <code>?net=local</code>.</small></p><div class="acts"><button class="btn go" id="xBack">Indietro</button></div></div></div>`;
    $('#xBack').onclick=()=>newGameDialog();return;
  }
  const nameV=(sess&&sess.name)||'';
  $('#xo').innerHTML=`<div class="ovw solid"><div class="dlg setup online"><div class="sh"><div><small>Ognuno gioca dal proprio dispositivo</small><h2>Partita online</h2></div></div>
   <label for="onName">Il tuo nome</label><input class="tin" id="onName" maxlength="20" placeholder="Nome" value="${esc(nameV)}" autocomplete="nickname">
   <div class="ochoice">
    <div class="ocard"><h3>Crea una stanza</h3><p><small>Diventi l’host: il tuo dispositivo fa girare la partita. Condividi il codice con gli altri (2–4 giocatori).</small></p><button class="btn go big" id="onCreate">Crea stanza</button></div>
    <div class="ocard"><h3>Entra con un codice</h3><input class="tin code" id="onCode" maxlength="5" placeholder="ABCDE" value="${esc(prefill||'')}" autocapitalize="characters" autocomplete="off"><button class="btn go big" id="onJoin">Entra</button></div>
   </div>
   <p class="oerr" id="onErr" role="alert"></p>
   <div class="acts"><button class="btn ghost" id="xBack">Gioca sullo stesso schermo</button></div></div></div>`;
  const err=t=>{$('#onErr').textContent=t};
  const getName=()=>{const n=$('#onName').value.trim().slice(0,20);if(!n){err('Scrivi il tuo nome.');$('#onName').focus();return null}return n};
  const busy=b=>document.querySelectorAll('#xo .btn').forEach(x=>x.disabled=b);
  $('#xBack').onclick=()=>{const u=new URL(location.href);u.searchParams.delete('room');history.replaceState(null,'',u);newGameDialog()};
  $('#onCode').oninput=e=>{e.target.value=e.target.value.toUpperCase().replace(/[^A-Z0-9]/g,'')};
  $('#onCreate').onclick=async()=>{const n=getName();if(!n)return;busy(true);try{const v=await ONL.rpc('create_room',{p_client:ONL.clientId(),p_name:n});await netEnter(v,n)}catch(e){err(e.message);busy(false)}};
  $('#onJoin').onclick=async()=>{const n=getName();if(!n)return;const c=$('#onCode').value.trim();if(c.length!==5){err('Il codice ha 5 caratteri.');return}busy(true);try{const v=await ONL.rpc('join_room',{p_code:c,p_client:ONL.clientId(),p_name:n});await netEnter(v,n)}catch(e){err(e.message);busy(false)}};
  (prefill?$('#onName'):$('#onName')).focus();
}
function lobbyDialog(){
  const n=NET.seats.length,link=shareLink();
  $('#xo').innerHTML=`<div class="ovw solid"><div class="dlg setup lobby"><div class="sh"><div><small>Stanza online · ${n} di 4 giocatori</small><h2>Sala d’attesa</h2></div></div>
   <div class="rcode"><small>Codice stanza</small><b>${esc(NET.code)}</b><div class="ra"><button class="btn sm" id="lbShare">Condividi link</button><button class="btn sm ghost" id="lbCopy">Copia codice</button></div></div>
   <div class="pnames">${NET.seats.map((s,i)=>`<div class="pnr seat" style="--pc:${pc(i)}"><span class="avt"></span><label>${PCOL[i][0]}</label><span class="sn"><b>${esc(s.name)}</b>${i===NET.seat?' <small>(tu)</small>':''}${i===NET.hostSeat?' <small>· host</small>':''}<i class="dot${seatOnline(i)?' on':''}" title="${seatOnline(i)?'connesso':'non connesso'}"></i></span></div>`).join('')}</div>
   <p><small>${NET.host?(n<2?'Aspetta che entri almeno un altro giocatore.':'Quando ci sono tutti, avvia la partita. Le mani sono visibili solo sul dispositivo di ciascuno.'):'In attesa che l’host avvii la partita…'}</small></p>
   <div class="acts"><button class="btn ghost" id="lbLeave">Esci dalla stanza</button>${NET.host?`<button class="btn go big" id="lbStart" ${n<2?'disabled':''}>Inizia la campagna</button>`:''}</div></div></div>`;
  $('#lbLeave').onclick=()=>netLeave();
  $('#lbCopy').onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(NET.code).then(()=>flash('Codice copiato'))};
  $('#lbShare').onclick=()=>{if(navigator.share)navigator.share({title:'Candidates',text:`Entra nella mia partita di Candidates: codice ${NET.code}`,url:link}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(link).then(()=>flash('Link copiato'))};
  if(NET.host&&n>=2)$('#lbStart').onclick=netStart;
}
function netWaitScreen(){
  const gone=hostGone();
  $('#xo').innerHTML=`<div class="ovw solid"><div class="hand-off"><span class="avt big" style="--pc:${NET.seat!=null?pc(NET.seat):'var(--acc)'}"></span><p>Stanza ${esc(NET.code)}</p><h2>${gone?'Host non connesso':'Collegamento…'}</h2><p class="sub">${gone?`${esc(nm(NET.hostSeat))} non risulta connesso. Puoi aspettare oppure far girare tu la partita dall’ultimo salvataggio.`:'In attesa dello stato della partita dall’host.'}</p>${gone?'<button class="btn go big" id="wTake">Prendi il controllo</button>':''}<button class="btn ghost" id="wLeave" style="color:#fff">Esci</button></div></div>`;
  if(gone)$('#wTake').onclick=netTakeover;$('#wLeave').onclick=()=>netLeave();
}
async function netStart(){
  try{const v=await ONL.rpc('get_room',{p_code:NET.code,p_client:NET.me});netApplyRoom(v)}catch(e){flash(e.message);return}
  if(NET.seats.length<2){lobbyDialog();return}
  NET.screen=null;closeX();P=null;undo=[];
  newGame(NET.seats.map(s=>s.name),false);NET.seq=Math.max(NET.seq,NET.lastSeq)+1;
  checkpoint();netFlushSave();mainLoop();
}
function netRestart(){
  if(!NET.host)return;P=null;undo=[];acting=false;
  newGame(NET.seats.map(s=>s.name),false);checkpoint();netFlushSave();mainLoop();
}
function netNewGameDialog(){
  if(!NET.host)return;
  $('#xo').innerHTML=`<div class="ovw"><div class="dlg"><h2>Nuova partita</h2><p>Ricominciare da capo con gli stessi giocatori della stanza ${esc(NET.code)}? La partita in corso andrà persa.</p><div class="acts"><button class="btn ghost" id="xNo">Annulla</button><button class="btn go" id="xYes">Ricomincia</button></div></div></div>`;
  $('#xNo').onclick=closeX;$('#xYes').onclick=()=>{closeX();netRestart()};
}
async function netTakeover(){
  try{
    const v=await ONL.rpc('claim_host',{p_code:NET.code,p_client:NET.me});netApplyRoom(v);
    let src=NET.stable;const db=v.state?JSON.stringify(v.state):null;
    if(db&&(!src||(v.state.logN||0)>(JSON.parse(src).logN||0)))src=db;
    if(!src){flash('Nessun salvataggio disponibile da cui ripartire.');return}
    NET.host=true;NET.hostGoneAt=0;NET.screen=null;closeX();
    netSend({t:'host',id:NET.me,seat:NET.seat});
    if(NET.ch)NET.ch.track({seat:NET.seat,name:nm(NET.seat)});
    flash('Ora la partita gira su questo dispositivo.');
    netResumeAsHost(src);
  }catch(e){flash(e.message)}
}
async function netLeave(silent){
  const inLobby=NET.screen==='lobby';
  if(!silent&&!confirm(inLobby?'Uscire dalla sala d’attesa?':`Uscire dalla partita? Resta salvata: potrete riprenderla da “Partite online salvate” oppure entrando nella stanza ${NET.code} con lo stesso nome.`))return;
  if(inLobby||silent)ONL.forgetRoom(NET.code);
  if(NET.host)netFlushSave();
  try{if(NET.screen==='lobby')await ONL.rpc('leave_room',{p_code:NET.code,p_client:NET.me});netSend({t:'lobby'})}catch(e){}
  if(NET.ch)NET.ch.close();ONL.saveSession(null);
  const u=new URL(location.href);u.searchParams.delete('room');location.replace(u.toString());
}
function netHeader(){
  return `<span class="room" title="Codice della stanza online">Stanza <b>${esc(NET.code)}</b></span><span class="pres">${NET.seats.map((s,i)=>`<i class="${seatOnline(i)?'on':''}" style="--pc:${pc(i)}" title="${esc(s.name)}: ${seatOnline(i)?'connesso':'non connesso'}${i===NET.hostSeat?' · host':''}${i===NET.seat?' · tu':''}"></i>`).join('')}</span>${NET.status!=='online'?'<span class="netw">riconnessione…</span>':''}${hostGone()?'<button class="hb hot" id="bTake">Host disconnesso: prendi il controllo</button>':''}${NET.host?'<button class="hb" id="bNew">Nuova partita</button>':''}<button class="hb" id="bLeave">Esci</button>`;
}
function netBindHeader(){const t=$('#bTake');if(t)t.onclick=netTakeover;$('#bLeave').onclick=()=>netLeave()}
function netBoot(){
  if(!ONL||!ONL.available)return false;
  const code=ONL.roomFromUrl(),sess=ONL.loadSession();
  if(code&&sess&&sess.code===code){
    ONL.rpc('join_room',{p_code:code,p_client:ONL.clientId(),p_name:sess.name}).then(v=>netEnter(v,sess.name)).catch(e=>{ONL.saveSession(null);flash(e.message);onlineDialog(code)});
    $('#xo').innerHTML='<div class="ovw solid"><div class="hand-off"><h2>Collegamento…</h2></div></div>';return true;
  }
  if(code){onlineDialog(code);return true}
  return false;
}
function savedHTML(){
  const l=ONL&&ONL.available?ONL.rooms():[];if(!l.length)return'';
  const when=t=>new Date(t).toLocaleString('it-IT',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
  return `<div class="saved"><label>Partite online salvate su questo dispositivo</label>${l.map(r=>`<div class="svr"><div><b>Stanza ${esc(r.code)}</b> <small>· ${esc(r.name)}${r.phase==='over'?' · conclusa':r.round?` · round ${r.round} di ${ROUNDS}`:r.status==='lobby'?' · sala d’attesa':''}</small><small class="svp">${r.players?esc(r.players.join(', ')):''}${r.at?' · '+when(r.at):''}</small></div><button class="btn sm go" data-sv="${esc(r.code)}">Riprendi</button><button class="btn sm ghost" data-svx="${esc(r.code)}" title="Dimentica" aria-label="Dimentica la stanza ${esc(r.code)}">×</button></div>`).join('')}</div>`;
}
function bindSaved(redraw){
  document.querySelectorAll('[data-sv]').forEach(b=>b.onclick=()=>{const r=ONL.rooms().find(x=>x.code===b.dataset.sv);if(!r)return;ONL.saveSession({code:r.code,name:r.name});const u=new URL(location.href);u.searchParams.set('room',r.code);history.replaceState(null,'',u);netBoot()});
  document.querySelectorAll('[data-svx]').forEach(b=>b.onclick=()=>{ONL.forgetRoom(b.dataset.svx);redraw()});
}
function netMeta(){if(!S||!NET.code)return;const k=S.round+'|'+S.phase;if(NET.metaK===k)return;NET.metaK=k;ONL.saveRoom({code:NET.code,round:S.round,phase:S.phase,status:S.phase==='over'?'over':'playing',players:S.players.map(p=>p.name)})}

window.claude?.hot?.snapshot?.(()=>stable?{s:stable}:{});
const start=d=>{if(d&&d.s)resume(d.s);else{render();netBoot()||newGameDialog()}};
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
}
