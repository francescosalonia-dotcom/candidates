/* Candidates — livello di rete.
 * Due backend con la stessa interfaccia:
 *  - "supabase": Realtime (broadcast + presence) e funzioni RPC sul database.
 *  - "local": BroadcastChannel + localStorage, per provare il multiplayer tra schede
 *    dello stesso browser senza Supabase (aprire con ?net=local).
 * Il modulo non conosce le regole del gioco: trasporta messaggi e salva lo stato.
 */
(function(){
  const CFG=window.CANDIDATES_CONFIG||{};
  const qs=new URLSearchParams(location.search);
  const CID_KEY='candidates-client-id',SESS_KEY='candidates-online-session',ROOMS_KEY='candidates-online-rooms';

  const uuid=()=>crypto.randomUUID?crypto.randomUUID():'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const r=Math.random()*16|0;return(c==='x'?r:(r&3|8)).toString(16)});
  const mode=(qs.get('net')==='local'||CFG.forceLocal)?'local':(CFG.supabaseUrl&&CFG.supabaseAnonKey&&window.supabase?'supabase':null);
  // in modalità locale ogni scheda è un "dispositivo" diverso: identità per scheda
  const idStore=()=>{try{return mode==='local'?sessionStorage:localStorage}catch(e){return null}};
  function clientId(){const st=idStore();let id=null;try{id=st.getItem(CID_KEY)}catch(e){}if(!id){id=uuid();try{st.setItem(CID_KEY,id)}catch(e){}}return id}

  /* ---------- backend Supabase ---------- */
  function supabaseBackend(){
    const sb=window.supabase.createClient(CFG.supabaseUrl,CFG.supabaseAnonKey,{auth:{persistSession:false},realtime:{params:{eventsPerSecond:30}}});
    async function rpc(fn,args){
      let r;try{r=await sb.rpc(fn,args)}catch(e){r={error:e}}
      const{data,error}=r;
      if(error){const m=error.message||String(error);if(/failed to fetch|networkerror|load failed|fetch failed/i.test(m)||error.status===0||error.code==='')throw new Error('Il server di gioco non risponde. Controlla la connessione; se il problema continua, il database potrebbe essere in pausa: riprova tra qualche minuto.');throw new Error(m)}
      return data}
    function channel(code,me,h){
      const ch=sb.channel('candidates:'+code,{config:{broadcast:{self:false,ack:false},presence:{key:me.id}}});
      ch.on('broadcast',{event:'m'},({payload})=>h.message(payload));
      ch.on('presence',{event:'sync'},()=>{const st=ch.presenceState();h.presence(Object.keys(st).map(k=>Object.assign({id:k},st[k][0]||{})))});
      ch.subscribe(async s=>{if(s==='SUBSCRIBED'){await ch.track({seat:me.seat,name:me.name});h.status('online')}else if(s==='CHANNEL_ERROR'||s==='TIMED_OUT'||s==='CLOSED')h.status('offline')});
      return{
        send:p=>ch.send({type:'broadcast',event:'m',payload:p}),
        track:o=>ch.track(o),
        close:()=>sb.removeChannel(ch)
      };
    }
    return{name:'supabase',rpc,channel};
  }

  /* ---------- backend locale (schede dello stesso browser) ---------- */
  function localBackend(){
    const AL='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const dbk=c=>'candidates-localdb:'+c;
    const get=c=>{try{return JSON.parse(localStorage.getItem(dbk(c)))}catch(e){return null}};
    const put=(c,r)=>{r.updated_at=Date.now();localStorage.setItem(dbk(c),JSON.stringify(r))};
    const view=(r,cid)=>{const you=r.seats.findIndex(s=>s.id===cid);const host_seat=r.seats.findIndex(s=>s.id===r.host_id);return{code:r.code,status:r.status,you,host_seat,is_host:r.host_id===cid,seats:r.seats.map(s=>({name:s.name})),seat_ids:r.host_id===cid?r.seats.map(s=>s.id):null,state:r.state,state_seq:r.state_seq}};
    const fns={
      create_room({p_client,p_name}){let code;do{code=Array.from({length:5},()=>AL[Math.floor(Math.random()*AL.length)]).join('')}while(get(code));const r={code,host_id:p_client,seats:[{id:p_client,name:p_name}],status:'lobby',state:null,state_seq:0};put(code,r);return view(r,p_client)},
      join_room({p_code,p_client,p_name}){const r=get(p_code);if(!r)throw new Error('Stanza non trovata');const i=r.seats.findIndex(s=>s.id===p_client);if(i>=0){if(p_name)r.seats[i].name=p_name;put(p_code,r);return view(r,p_client)}if(r.status!=='lobby'){const j=r.seats.findIndex(s=>s.name.toLowerCase()===String(p_name||'').trim().toLowerCase());if(j>=0){if(r.seats[j].id===r.host_id)r.host_id=p_client;r.seats[j].id=p_client;put(p_code,r);return view(r,p_client)}throw new Error('La partita è già iniziata. Per riprenderla usa lo stesso nome con cui giocavi ('+r.seats.map(s=>s.name).join(', ')+').')}if(r.seats.length>=4)throw new Error('La stanza è piena (4 giocatori)');r.seats.push({id:p_client,name:p_name});put(p_code,r);return view(r,p_client)},
      get_room({p_code,p_client}){const r=get(p_code);if(!r)throw new Error('Stanza non trovata');if(!r.seats.some(s=>s.id===p_client))throw new Error('Non fai parte di questa stanza');return view(r,p_client)},
      leave_room({p_code,p_client}){const r=get(p_code);if(!r)return true;if(r.status!=='lobby')return false;if(r.host_id===p_client){localStorage.removeItem(dbk(p_code));return true}r.seats=r.seats.filter(s=>s.id!==p_client);put(p_code,r);return true},
      save_state({p_code,p_client,p_state,p_status,p_seq}){const r=get(p_code);if(!r||r.host_id!==p_client)throw new Error('Solo l’host può salvare');if(p_seq<r.state_seq)return false;r.state=p_state;r.status=p_status;r.state_seq=p_seq;put(p_code,r);return true},
      claim_host({p_code,p_client}){const r=get(p_code);if(!r||!r.seats.some(s=>s.id===p_client))throw new Error('Non fai parte di questa stanza');r.host_id=p_client;put(p_code,r);return view(r,p_client)}
    };
    async function rpc(fn,args){await new Promise(r=>setTimeout(r,30));return JSON.parse(JSON.stringify(fns[fn](args)))}
    function channel(code,me,h){
      const bc=new BroadcastChannel('candidates:'+code);let info={seat:me.seat,name:me.name};const peers=new Map();
      const emitPresence=()=>{const now=Date.now();for(const[k,v]of peers)if(now-v.t>6000)peers.delete(k);h.presence([{id:me.id,...info}].concat([...peers].map(([id,v])=>({id,...v.info}))))};
      const beat=()=>bc.postMessage({hb:1,id:me.id,info});
      bc.onmessage=e=>{const d=e.data;if(d.hb){const isNew=!peers.has(d.id);peers.set(d.id,{t:Date.now(),info:d.info});if(isNew){beat();emitPresence()}return}if(d.bye){peers.delete(d.id);emitPresence();return}h.message(d.m)};
      const iv=setInterval(()=>{beat();emitPresence()},2000);
      addEventListener('beforeunload',()=>bc.postMessage({bye:1,id:me.id}));
      setTimeout(()=>{beat();emitPresence();h.status('online')},50);
      return{send:p=>bc.postMessage({m:p}),track:o=>{info=o;beat()},close:()=>{clearInterval(iv);bc.postMessage({bye:1,id:me.id});bc.close()}};
    }
    return{name:'local',rpc,channel};
  }

  const backend=mode==='supabase'?supabaseBackend():mode==='local'?localBackend():null;

  window.CandNet={
    available:!!backend,
    mode,
    clientId,
    rpc:(fn,args)=>{if(!backend)throw new Error('Online non configurato');return backend.rpc(fn,args)},
    channel:(code,me,h)=>backend.channel(code,me,h),
    saveSession:s=>{try{s?idStore().setItem(SESS_KEY,JSON.stringify(s)):idStore().removeItem(SESS_KEY)}catch(e){}},
    loadSession:()=>{try{return JSON.parse(idStore().getItem(SESS_KEY))}catch(e){return null}},
    // elenco delle partite online di questo dispositivo, per riprenderle in seguito
    rooms:()=>{try{return JSON.parse(localStorage.getItem(ROOMS_KEY+(mode==='local'?'-local':'')))||[]}catch(e){return[]}},
    saveRoom:o=>{try{const k=ROOMS_KEY+(mode==='local'?'-local':'');let l=JSON.parse(localStorage.getItem(k))||[];const old=l.find(x=>x.code===o.code)||{};l=l.filter(x=>x.code!==o.code);l.unshift(Object.assign(old,o,{at:Date.now()}));localStorage.setItem(k,JSON.stringify(l.slice(0,20)))}catch(e){}},
    forgetRoom:c=>{try{const k=ROOMS_KEY+(mode==='local'?'-local':'');localStorage.setItem(k,JSON.stringify((JSON.parse(localStorage.getItem(k))||[]).filter(x=>x.code!==c)))}catch(e){}},
    roomFromUrl:()=>(qs.get('room')||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,5)||null
  };
})();
