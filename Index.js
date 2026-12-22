var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// index.js
var __defProp2 = Object.defineProperty;
var __name2 = /* @__PURE__ */ __name((target, value) => __defProp2(target, "name", { value, configurable: true }), "__name");
var ADMIN_CLAIMS_HTML = ["<!doctype html>", "<html lang=id>", "<head>", "<meta charset=utf-8>", "<meta name=viewport content='width=device-width,initial-scale=1'>", "<title>Klaim Komisi - Admin</title>", "<style>", "*{box-sizing:border-box}", "body{margin:0;padding:16px;background:#0b0b10;color:#e8e8ef;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}", "h1{font-size:16px;letter-spacing:.06em;margin:0 0 12px}", "h2{font-size:11px;letter-spacing:.08em;color:#6f7480;margin:16px 0 8px}", ".bar{display:flex;gap:8px;margin-bottom:10px}", "input{flex:1;padding:10px;border-radius:10px;border:1px solid #23232e;background:#14141b;color:#e8e8ef;font-size:13px}", "button{padding:10px 14px;border-radius:10px;border:0;background:#e8e8ef;color:#0b0b10;font-weight:800;font-size:12px;cursor:pointer}", "#sum{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px}", ".pill{padding:8px 12px;border-radius:999px;background:#14141b;border:1px solid #23232e;font-size:11px;font-weight:700;color:#9aa0aa}", ".chips{display:flex;gap:6px;margin-bottom:10px;flex-wrap:wrap}", ".chip{padding:7px 12px;border-radius:999px;background:#14141b;border:1px solid #23232e;color:#8b8b96;font-size:11px;font-weight:700;cursor:pointer}", ".chip.on{background:#e8e8ef;color:#0b0b10;border-color:#e8e8ef}", ".card{padding:12px;border-radius:12px;background:#14141b;border:1px solid #23232e;margin-bottom:8px}", ".row{display:flex;justify-content:space-between;gap:10px;align-items:center}", ".amt{font-weight:800;color:#4ade80;font-size:14px}", ".meta{font-size:11px;color:#6f7480;margin-top:4px}", ".acts{display:flex;gap:6px;margin-top:10px}", ".acts button{flex:1;font-size:11px}", ".ok{background:#10261a;color:#4ade80;border:1px solid #1d4a30}", ".no{background:#2a1214;color:#f87171;border:1px solid #4a1d22}", ".done{padding:8px;text-align:center;border-radius:10px;background:#10261a;color:#4ade80;font-size:11px;font-weight:800;margin-top:10px}", ".rej{padding:8px;text-align:center;border-radius:10px;background:#2a1214;color:#f87171;font-size:11px;font-weight:800;margin-top:10px}", ".mrow{display:flex;justify-content:space-between;padding:8px 12px;border-radius:10px;background:#14141b;border:1px solid #23232e;margin-bottom:6px;font-size:12px}", ".mrow b{color:#4ade80}", ".st,.err{padding:12px;border-radius:12px;background:#14141b;border:1px solid #23232e;font-size:12px;color:#9aa0aa}", ".err{background:#2a1214;border-color:#4a1d22;color:#f87171}", ".card{background:linear-gradient(160deg,rgba(12,36,50,.55),rgba(5,15,24,.68))!important;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}.panel,.box,.tile{background:rgba(10,26,38,.55)!important;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}body{background:linear-gradient(180deg,rgba(3,7,12,.22),rgba(3,7,12,.62)),url(https://cdn.imagetourls.com/uploads/tyImg/1eH02llGw.png) center center/cover no-repeat fixed,#05070C!important;background-attachment:fixed!important;background-size:cover!important;background-position:center center!important;background-repeat:no-repeat!important}/* BLACK-GOLD */.pcard .ic{width:100%!important;height:58px!important;display:flex!important;align-items:center!important;justify-content:center!important;background:transparent!important;border:0!important;margin:0!important}.pcard .ic img{width:100%!important;height:100%!important;object-fit:contain!important;display:block!important}.pcard .ic img{width:100%!important;height:100%!important;object-fit:contain!important;display:block!important}.prov-wrap{display:flex!important;align-items:center!important;gap:8px!important}.prov-arrow{flex:0 0 auto!important;width:32px!important;height:32px!important;border-radius:8px!important;border:1.5px solid #F5C542!important;background:linear-gradient(180deg,rgba(45,35,15,.9),rgba(20,16,8,.95))!important;color:#F5C542!important;font-size:14px!important;font-weight:700!important;display:flex!important;align-items:center!important;justify-content:center!important;box-shadow:0 0 10px rgba(255,215,0,.3)!important;padding:0!important}.prov-search{display:flex!important;align-items:center!important;height:42px!important;padding:0 16px!important;margin:0 0 12px!important;background:linear-gradient(180deg,rgba(20,32,48,.85),rgba(10,18,28,.9))!important;border:1.5px solid rgba(212,175,55,.65)!important;border-radius:10px!important;box-shadow:0 4px 15px rgba(0,0,0,.4),inset 0 0 8px rgba(255,215,0,.1)!important}.prov-search input{flex:1!important;background:transparent!important;border:0!important;outline:0!important;color:#fff!important;font-size:14px!important}.prov-search input::placeholder{color:rgba(255,255,255,.55)!important}#providers{flex:1!important;overflow-x:auto!important;scroll-behavior:smooth!important;scrollbar-width:none!important;padding:6px 2px!important}#providers::-webkit-scrollbar{display:none!important}.pcard{flex:0 0 92px!important;height:98px!important;border-radius:12px!important;padding:10px 6px 8px!important;justify-content:space-between!important}.pcard .nm{font-size:10.5px!important;font-weight:700!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;width:100%!important;text-align:center!important}.pcard .st{font-size:8.5px!important;font-weight:800!important;letter-spacing:.6px!important;padding:2px 10px!important;border-radius:20px!important;background:rgba(212,175,55,.15)!important;color:#B8860B!important;border:1px solid rgba(212,175,55,.4)!important}.pcard.on .st{background:linear-gradient(180deg,#F5C542,#B8860B)!important;color:#0F172A!important;border-color:#F5C542!important}.hero-art{aspect-ratio:16/9!important;height:auto!important;overflow:hidden!important}.hero-art img{width:100%!important;height:100%!important;object-fit:cover!important;display:block!important}.hero-art{padding:0!important;line-height:0!important;font-size:0!important;height:auto!important;background:#000!important}.hero-art img{display:block!important;width:100%!important;height:auto!important;object-fit:cover!important;margin:0!important;vertical-align:top!important}div:has(>.cat-card){overflow-x:auto!important;overflow-y:hidden!important;display:flex!important;flex-wrap:nowrap!important;gap:8px!important;-webkit-overflow-scrolling:touch!important;scrollbar-width:none!important;padding-bottom:4px!important}div:has(>.cat-card)::-webkit-scrollbar{display:none!important;height:0!important}.cat-card{flex:0 0 auto!important;min-width:76px!important;height:72px!important}.hero-art{border-radius:18px!important;overflow:hidden!important;border:1px solid rgba(255,248,232,.55)!important;box-shadow:0 0 18px rgba(255,248,232,.38)!important;margin-left:-12px!important;margin-right:-12px!important;width:calc(100% + 24px)!important}.hero-art img{border-radius:18px!important;display:block!important;width:100%!important}.wrap{max-width:100%!important;width:100%!important;padding:0 12px!important;margin:0!important}header{padding:0 12px!important;margin:0 -12px!important}.shell{margin:10px -12px!important;width:calc(100% + 24px)!important;border-radius:18px!important;border:1.5px solid rgba(255,255,255,.55)!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.18),0 0 22px rgba(255,255,255,.30)!important}.shell::before{background:linear-gradient(115deg,#F8FAFC,#F5C542 22%,#B8860B 45%,#F8FAFC 68%,#F5C542 88%,#F8FAFC)!important;background-size:300% 300%!important}.divider{background:linear-gradient(90deg,rgba(255,215,106,0),#F5C542,#B8860B,#F5C542,rgba(255,215,106,0))!important;background-size:300% 100%!important}.nav{background:linear-gradient(160deg,#0F172A,#060910)!important;border-color:rgba(255,215,106,.35)!important}.nav a,.nav .on,.nav button{color:#F5C542!important}.hbtn{background:linear-gradient(160deg,#1E293B,#080C14)!important;border:1px solid rgba(255,215,106,.55)!important;color:#F5C542!important;box-shadow:0 0 12px rgba(255,215,106,.35)!important}.cta button{background:linear-gradient(180deg,#F5C542,#B8860B)!important;color:#111C2E!important;border:1px solid #FFF3C4!important;box-shadow:0 0 18px rgba(255,215,106,.55)!important;font-weight:900!important}.shell{background:linear-gradient(160deg,rgba(21,16,6,.75),rgba(5,4,2,.85))!important;border-color:rgba(255,215,106,.25)!important}.brand,.brand b,.brand i{color:#F5C542!important}.sec{color:#F5C542!important}.tile{background:linear-gradient(160deg,#0F172A,#060910)!important;border-color:rgba(255,215,106,.3)!important}.status{color:#e8c46a!important}.chip,.pill{background:linear-gradient(160deg,#0F172A,#060910)!important;border-color:rgba(255,215,106,.4)!important;color:#F5C542!important}.chip.on{background:linear-gradient(180deg,#F5C542,#B8860B)!important;color:#111C2E!important;border-color:#FFF3C4!important}.ticker{color:#F5C542!important}.pcard{background:linear-gradient(160deg,#0F172A,#060910)!important;border-color:rgba(255,215,106,.38)!important}.pcard::before{background:linear-gradient(115deg,#F8FAFC,#F5C542 22%,#B8860B 45%,#F8FAFC 68%,#F5C542 88%,#F8FAFC)!important;background-size:300% 300%!important}.pcard.on{background:linear-gradient(160deg,#1E293B,#080C14)!important;border-color:rgba(255,215,106,.95)!important;box-shadow:0 0 20px rgba(255,215,106,.6),0 0 42px rgba(201,146,10,.35)!important}.pcard:hover{border-color:rgba(255,215,106,.85)!important;box-shadow:0 18px 34px -22px rgba(255,215,106,.85)!important}.pcard .ic{border-color:rgba(255,215,106,.55)!important;color:#F5C542!important;background:linear-gradient(160deg,#243044,#0A0F18)!important}.pcard .ic svg{stroke:#F5C542!important}.pcard.on .ic svg,.pcard:hover .ic svg{stroke:#FFF3C4!important}.pcard .nm{background:linear-gradient(180deg,#FFF3C4,#F5C542 45%,#B8860B 55%,#ffe89a)!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important;-webkit-text-fill-color:transparent!important}.pcard .st{color:#e8c46a!important}.pcard.on .st{color:#F5C542!important}.cat-card{background:linear-gradient(180deg,#0F172A 0%,#060910 100%)!important;border-color:#F5C542!important;box-shadow:0 0 12px rgba(255,215,106,.45),inset 0 0 10px rgba(255,215,106,.25)!important}.cat-card:hover,.cat-card.active{background:linear-gradient(180deg,#1E293B 0%,#080C14 100%)!important;border-color:#FFF3C4!important;box-shadow:0 0 20px rgba(255,215,106,.85),inset 0 0 12px rgba(255,215,106,.45)!important}.cat-card,.cat-card .cat-sub,.cat-card .cat-title{color:#F5C542!important}.cat-card:hover .cat-sub,.cat-card.active .cat-sub{color:#FFF3C4!important}.card{background:linear-gradient(160deg,#0F172A,#060910)!important;border-color:rgba(255,215,106,.28)!important}</style>", "</head>", "<body>", "<h1>KLAIM KOMISI REFERRAL</h1>", "<div class=bar><input id=tok type=password placeholder='ADMIN_API_TOKEN'><button id=load>MUAT</button></div>", "<div class=bar><input id=q placeholder='Cari nama ID...'><button id=clr>RESET</button></div>", "<div id=sum></div>", "<div class=chips id=chips></div>", "<h2>REKAP PER BULAN (SUDAH DIBAYAR)</h2>", "<div id=recap></div>", "<h2>DAFTAR KLAIM</h2>", "<div id=list><div class=st>Masukkan token admin lalu tekan MUAT.</div></div>", "<script>", "var tok=localStorage.getItem('rjp_admin_token')||'';", "var ALL=[],FILT='all',Q='';", "document.getElementById('tok').value=tok;", "function fmt(n){return 'Rp '+Number(n||0).toLocaleString('id-ID')}", "function esc(s){return String(s==null?'':s).replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}", "function chips(){", "  var defs=[['all','SEMUA'],['pending','PENDING'],['approved','DIBAYAR'],['rejected','DITOLAK']];", "  document.getElementById('chips').innerHTML=defs.map(function(d){return '<div class=chip data-k='+d[0]+'>'+d[1]+'</div>'}).join('');", "  Array.prototype.forEach.call(document.querySelectorAll('.chip'),function(c){", "    if(c.getAttribute('data-k')===FILT)c.classList.add('on');", "    c.onclick=function(){FILT=c.getAttribute('data-k');chips();render()};", "  });", "}", "function render(){", "  var rows=ALL.filter(function(x){", "    var st=String(x.status||'pending');", "    if(FILT!=='all'&&st!==FILT)return false;", "    if(Q&&String(x.user_code||'').toLowerCase().indexOf(Q)===-1)return false;", "    return true;", "  });", "  var pend=0,paid=0;", "  ALL.forEach(function(x){var st=String(x.status||'pending');if(st==='approved'){paid+=Number(x.amount||0)}else if(st==='pending'){pend+=Number(x.amount||0)}});", "  document.getElementById('sum').innerHTML='<span class=pill>PENDING: '+fmt(pend)+'</span><span class=pill>DIBAYAR: '+fmt(paid)+'</span><span class=pill>TOTAL KLAIM: '+ALL.length+'</span>';", "  var m={};", "  ALL.forEach(function(x){if(String(x.status||'')!=='approved')return;var k=String(x.created_at||'').slice(0,7);m[k]=(m[k]||0)+Number(x.amount||0)});", "  var keys=Object.keys(m).sort().reverse();", "  document.getElementById('recap').innerHTML=keys.length?keys.map(function(k){return '<div class=mrow><span>'+esc(k)+'</span><b>'+fmt(m[k])+'</b></div>'}).join(''):'<div class=st>Belum ada komisi dibayar.</div>';", "  var list=document.getElementById('list');", "  if(!rows.length){list.innerHTML='<div class=st>Tidak ada klaim yang cocok.</div>';return}", "  list.innerHTML=rows.map(function(x){", "    var st=String(x.status||'pending');", "    var act=st==='pending'?'<div class=acts><button class=ok data-id='+x.id+' data-st=approved>SUDAH DIBAYAR</button><button class=no data-id='+x.id+' data-st=rejected>TOLAK</button></div>':(st==='approved'?'<div class=done>SUDAH DIBAYAR</div>':'<div class=rej>DITOLAK</div>');", "    return '<div class=card><div class=row><b>'+esc(x.user_code)+'</b><span class=amt>'+fmt(x.amount)+'</span></div><div class=meta>#'+esc(x.id)+' &middot; '+esc(String(x.created_at||'').slice(0,16).replace('T',' '))+'</div>'+act+'</div>';", "  }).join('');", "  Array.prototype.forEach.call(document.querySelectorAll('.acts button'),function(b){b.onclick=function(){mark(b.getAttribute('data-id'),b.getAttribute('data-st'),b)}});", "}", "function load(){", "  tok=document.getElementById('tok').value.trim();", "  localStorage.setItem('rjp_admin_token',tok);", "  var list=document.getElementById('list');", "  list.innerHTML='<div class=st>Memuat...</div>';", "  fetch('/api/admin/refclaims',{headers:{'x-readyjp77-admin-token':tok}}).then(function(r){return r.json()}).then(function(d){", "    if(!d.ok){list.innerHTML='<div class=err>'+esc(d.error||'Gagal memuat')+'</div>';return}", "    ALL=d.claims||[];chips();render();", "  }).catch(function(e){list.innerHTML='<div class=err>'+esc(e.message)+'</div>'});", "}", "function mark(id,st,btn){", "  btn.disabled=true;var old=btn.textContent;btn.textContent='...';", "  fetch('/api/admin/refclaims/update',{method:'POST',headers:{'content-type':'application/json','x-readyjp77-admin-token':tok},body:JSON.stringify({id:Number(id),status:st})}).then(function(r){return r.json()}).then(function(d){", "    if(!d.ok){btn.disabled=false;btn.textContent=old;alert(d.error||'Gagal');return}", "    load();", "  }).catch(function(){btn.disabled=false;btn.textContent=old});", "}", "document.getElementById('load').onclick=load;", "document.getElementById('clr').onclick=function(){document.getElementById('q').value='';Q='';FILT='all';chips();render()};", "document.getElementById('q').oninput=function(e){Q=String(e.target.value||'').toLowerCase().trim();render()};", "if(tok)load();", "<\/script>", "<script>(function(){var n=0;var t=setInterval(function(){var b=document.getElementById('providers');if(!b){if(++n>60)clearInterval(t);return}if(b.parentNode&&b.parentNode.className==='prov-wrap'){clearInterval(t);return}var w=document.createElement('div');w.className='prov-wrap';var l=document.createElement('button');l.className='prov-arrow';l.innerHTML='&#10094;';l.onclick=function(){b.scrollBy({left:-220,behavior:'smooth'})};var r=document.createElement('button');r.className='prov-arrow';r.innerHTML='&#10095;';r.onclick=function(){b.scrollBy({left:220,behavior:'smooth'})};var p=b.parentNode;p.insertBefore(w,b);w.appendChild(l);w.appendChild(b);w.appendChild(r);var s=document.createElement('div');s.className='prov-search';var i=document.createElement('input');i.type='text';i.placeholder='Cari judul game...';i.oninput=function(){var q=this.value.toLowerCase();var c=b.querySelectorAll('.pcard');for(var k=0;k<c.length;k++){var nm=c[k].querySelector('.nm');var tx=nm?nm.textContent.toLowerCase():'';c[k].style.display=tx.indexOf(q)>-1?'':'none'}};s.appendChild(i);p.insertBefore(s,w);clearInterval(t)},300)})();<\/script></body>", "</html>"].join("\n");
var ALLOWED_ORIGINS = /* @__PURE__ */ new Set([
  "https://readyjp77-site.pages.dev",
  "https://lengkap-fix.readyjp77-site.pages.dev",
  "https://readyjp77-api.hayyakuza.workers.dev"
]);
function json(data, status = 200, origin = "") {
  const headers = {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
    "referrer-policy": "strict-origin-when-cross-origin"
  };
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    headers["access-control-allow-origin"] = origin;
    headers["access-control-allow-methods"] = "GET, POST, OPTIONS";
    headers["access-control-allow-headers"] = "content-type, authorization, x-readyjp77-admin-token";
    headers["vary"] = "Origin";
  }
  return new Response(JSON.stringify(data), { status, headers });
}
__name(json, "json");
__name2(json, "json");
function html(body, status = 200) {
  const txt = String(body);
  let hh = 2166136261;
  for (let i = 0; i < txt.length; i++) {
    hh ^= txt.charCodeAt(i);
    hh = Math.imul(hh, 16777619);
  }
  const etag = '"' + (hh >>> 0).toString(16) + "-" + txt.length.toString(16) + '"';
  return new Response(txt, { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=60", "etag": etag, "x-content-type-options": "nosniff" } });
}
__name(html, "html");
__name2(html, "html");
var RL = /* @__PURE__ */ new Map();
function rateLimit(key, limit, windowMs) {
  var now = Date.now();
  var e = RL.get(key);
  if (!e || now - e.t > windowMs) {
    e = { t: now, c: 0 };
    RL.set(key, e);
  }
  e.c++;
  if (RL.size > 5e3) RL.clear();
  return e.c <= limit;
}
__name(rateLimit, "rateLimit");
__name2(rateLimit, "rateLimit");
var PROVIDER_PRIORITY = ["PGSOFT", "PRAGMATIC", "PRAGMATICPLAY", "PP", "HABANERO", "JOKER", "SPADE"];
var GAME_PRIORITY = {
  PGSOFT: ["mahjong ways", "mahjong ways 2", "mahjong ways 3", "wild bounty showdown", "wild bounty", "wild ape", "mahjong wins 2", "mahjong wins"],
  PRAGMATIC: ["gates of olympus super scatter","sweet bonanza super scatter","starlight princess super scatter","sugar rush super scatter","mahjong wins super scatter","mahjong wins 3 black scatter","gates of gatot kaca super scatter","fortune ace super scatter","gates of sneaker super scatter","gates of olympus","gates of olympus 1000","sweet bonanza","sweet bonanza 1000","starlight princess","starlight princess 1000","sugar rush","sugar rush 1000","the dog house megaways","the dog house","big bass bonanza","wild west gold","mahjong wins 2","mahjong wins","zeus vs hades"],
  PRAGMATICPLAY: ["gates of olympus super scatter","sweet bonanza super scatter","starlight princess super scatter","sugar rush super scatter","mahjong wins super scatter","mahjong wins 3 black scatter","gates of gatot kaca super scatter","fortune ace super scatter","gates of sneaker super scatter","gates of olympus","gates of olympus 1000","sweet bonanza","sweet bonanza 1000","starlight princess","starlight princess 1000","sugar rush","sugar rush 1000","the dog house megaways","the dog house","big bass bonanza","wild west gold","mahjong wins 2","mahjong wins","zeus vs hades"],
  PLAYSON: ["treasures of fire scatter pays"],
  AMATIC: ["hot scatter"]
};
function normName(v) {
  return String(v || "").toLowerCase().replace(/[^a-z0-9]+/g, "");
}
__name(normName, "normName");
__name2(normName, "normName");
function priorityKey(v) {
  return normName(v).toUpperCase();
}
__name(priorityKey, "priorityKey");
__name2(priorityKey, "priorityKey");
function gameRank(name, list) {
  var n = normName(name);
  if (!n || !list || !list.length) return 1e6;
  for (var i = 0; i < list.length; i++) {
    if (n === normName(list[i])) return i * 2;
  }
  var best = -1, bestLen = 0;
  for (var j = 0; j < list.length; j++) {
    var q = normName(list[j]);
    if (q && n.indexOf(q) === 0 && q.length > bestLen) {
      best = j;
      bestLen = q.length;
    }
  }
  return best < 0 ? 1e6 : best * 2 + 1;
}
__name(gameRank, "gameRank");
__name2(gameRank, "gameRank");
function prioritizeGames(games, providerCode) {
  var list = GAME_PRIORITY[priorityKey(providerCode)] || [];
  var rows = games.map(function(g, i) {
    return { g, i, r: gameRank(g && g.name, list) };
  });
  rows.sort(function(a, b) {
    return a.r - b.r || a.i - b.i;
  });
  return rows.map(function(x) {
    return x.g;
  });
}
__name(prioritizeGames, "prioritizeGames");
__name2(prioritizeGames, "prioritizeGames");
function prioritizeProviders(providers) {
  var rows = providers.map(function(p, i) {
    var r = PROVIDER_PRIORITY.indexOf(priorityKey(p && p.code));
    return { p, i, r: r < 0 ? 1e6 : r };
  });
  rows.sort(function(a, b) {
    return a.r - b.r || a.i - b.i;
  });
  return rows.map(function(x) {
    return x.p;
  });
}
__name(prioritizeProviders, "prioritizeProviders");
__name2(prioritizeProviders, "prioritizeProviders");
var PLAY_PAGE = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>READYJP77 - Situs Platform Resmi Terpercaya 2026</title>
<meta property="og:type" content="website">
<meta property="og:site_name" content="READYJP77">
<meta property="og:title" content="READYJP77 - Situs Platform Resmi Terpercaya 2026">
<meta property="og:description" content="TerRoyal's withdraw tanpa rikbet. Dapatkan kemenangan maxwin hanya dengan 1x deposit. Platform terpercaya 2026.">
<meta property="og:url" content="https://readyjp77-api.hayyakuza.workers.dev/">
<meta property="og:image" content="https://cdn.imagetourls.com/uploads/tyImg/6qicjowG.jpg">
<meta property="og:image:secure_url" content="https://cdn.imagetourls.com/uploads/tyImg/6qicjowG.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="READYJP77 - Situs Platform Resmi Terpercaya 2026">
<meta property="og:locale" content="id_ID">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="READYJP77 - Situs Platform Resmi Terpercaya 2026">
<meta name="twitter:description" content="TerRoyal's withdraw tanpa rikbet. Dapatkan kemenangan maxwin hanya dengan 1x deposit. Platform terpercaya 2026.">
<meta name="twitter:image" content="https://cdn.imagetourls.com/uploads/tyImg/6qicjowG.jpg">
<meta name="description" content="TerRoyal's withdraw tanpa rikbet. Dapatkan kemenangan maxwin hanya dengan 1x deposit. Platform terpercaya 2026.">
<meta name="theme-color" content="#0b0b10">

<style>.cat-card{flex:1;min-width:66px;height:84px;background:linear-gradient(180deg,#0F172A 0%,#070B14 100%);border:1.5px solid #22D3EE;border-radius:16px;padding:6px 2px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-decoration:none;box-shadow:0 0 10px rgba(34,211,238,.18),inset 0 0 8px rgba(34,211,238,.18);transition:all .2s ease;cursor:pointer;-webkit-tap-highlight-color:transparent}.cat-icon-box{width:44px;height:34px;display:flex;align-items:center;justify-content:center;margin-bottom:4px;filter:drop-shadow(0 2px 4px rgba(0,0,0,.85));transition:transform .2s ease}.cat-icon-box svg{width:100%;height:100%;overflow:visible}.cat-title{color:#fff;font-size:9px;font-weight:800;letter-spacing:.1px;text-transform:uppercase;line-height:1.1;margin-bottom:3px;text-align:center;white-space:nowrap}.cat-sub{color:#94a3b8;font-size:8px;font-weight:600;letter-spacing:.4px;text-transform:uppercase;line-height:1}.cat-card:hover,.cat-card.active{border-color:#fff;background:linear-gradient(180deg,#0F172A 0%,#0F172A 100%);box-shadow:0 0 16px rgba(34,211,238,.65),inset 0 0 10px rgba(186,230,253,.35);transform:translateY(-1px)}.cat-card:hover .cat-icon-box,.cat-card.active .cat-icon-box{transform:scale(1.08)}.cat-card:hover .cat-sub,.cat-card.active .cat-sub{color:#22D3EE}body{background:linear-gradient(180deg,rgba(3,7,12,.22),rgba(3,7,12,.62)),url(https://cdn.imagetourls.com/uploads/tyImg/1eH02llGw.png) center center/cover no-repeat fixed,#05070C!important;background-attachment:fixed!important;background-size:cover!important;background-position:center center!important;background-repeat:no-repeat!important}/* BLACK-GOLD */.pcard .ic{width:100%!important;height:58px!important;display:flex!important;align-items:center!important;justify-content:center!important;background:transparent!important;border:0!important;margin:0!important}.pcard .ic img{width:100%!important;height:100%!important;object-fit:contain!important;display:block!important}.pcard .ic img{width:100%!important;height:100%!important;object-fit:contain!important;display:block!important}.prov-wrap{display:flex!important;align-items:center!important;gap:8px!important}.prov-arrow{flex:0 0 auto!important;width:32px!important;height:32px!important;border-radius:8px!important;border:1.5px solid #F5C542!important;background:linear-gradient(180deg,rgba(45,35,15,.9),rgba(20,16,8,.95))!important;color:#F5C542!important;font-size:14px!important;font-weight:700!important;display:flex!important;align-items:center!important;justify-content:center!important;box-shadow:0 0 10px rgba(255,215,0,.3)!important;padding:0!important}.prov-search{display:flex!important;align-items:center!important;height:42px!important;padding:0 16px!important;margin:0 0 12px!important;background:linear-gradient(180deg,rgba(20,32,48,.85),rgba(10,18,28,.9))!important;border:1.5px solid rgba(212,175,55,.65)!important;border-radius:10px!important;box-shadow:0 4px 15px rgba(0,0,0,.4),inset 0 0 8px rgba(255,215,0,.1)!important}.prov-search input{flex:1!important;background:transparent!important;border:0!important;outline:0!important;color:#fff!important;font-size:14px!important}.prov-search input::placeholder{color:rgba(255,255,255,.55)!important}#providers{flex:1!important;overflow-x:auto!important;scroll-behavior:smooth!important;scrollbar-width:none!important;padding:6px 2px!important}#providers::-webkit-scrollbar{display:none!important}.pcard{flex:0 0 92px!important;height:98px!important;border-radius:12px!important;padding:10px 6px 8px!important;justify-content:space-between!important}.pcard .nm{font-size:10.5px!important;font-weight:700!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;width:100%!important;text-align:center!important}.pcard .st{font-size:8.5px!important;font-weight:800!important;letter-spacing:.6px!important;padding:2px 10px!important;border-radius:20px!important;background:rgba(212,175,55,.15)!important;color:#B8860B!important;border:1px solid rgba(212,175,55,.4)!important}.pcard.on .st{background:linear-gradient(180deg,#F5C542,#B8860B)!important;color:#0F172A!important;border-color:#F5C542!important}.hero-art{aspect-ratio:16/9!important;height:auto!important;overflow:hidden!important}.hero-art img{width:100%!important;height:100%!important;object-fit:cover!important;display:block!important}.hero-art{padding:0!important;line-height:0!important;font-size:0!important;height:auto!important;background:#000!important}.hero-art img{display:block!important;width:100%!important;height:auto!important;object-fit:cover!important;margin:0!important;vertical-align:top!important}div:has(>.cat-card){overflow-x:auto!important;overflow-y:hidden!important;display:flex!important;flex-wrap:nowrap!important;gap:8px!important;-webkit-overflow-scrolling:touch!important;scrollbar-width:none!important;padding-bottom:4px!important}div:has(>.cat-card)::-webkit-scrollbar{display:none!important;height:0!important}.cat-card{flex:0 0 auto!important;min-width:76px!important;height:72px!important}.hero-art{border-radius:18px!important;overflow:hidden!important;border:1px solid rgba(255,248,232,.55)!important;box-shadow:0 0 18px rgba(255,248,232,.38)!important;margin-left:-12px!important;margin-right:-12px!important;width:calc(100% + 24px)!important}.hero-art img{border-radius:18px!important;display:block!important;width:100%!important}.wrap{max-width:100%!important;width:100%!important;padding:0 12px!important;margin:0!important}header{padding:0 12px!important;margin:0 -12px!important}.shell{margin:10px -12px!important;width:calc(100% + 24px)!important;border-radius:18px!important;border:1.5px solid rgba(255,255,255,.55)!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.18),0 0 22px rgba(255,255,255,.30)!important}.shell::before{background:linear-gradient(115deg,#F8FAFC,#F5C542 22%,#B8860B 45%,#F8FAFC 68%,#F5C542 88%,#F8FAFC)!important;background-size:300% 300%!important}.divider{background:linear-gradient(90deg,rgba(255,215,106,0),#F5C542,#B8860B,#F5C542,rgba(255,215,106,0))!important;background-size:300% 100%!important}.nav{background:linear-gradient(160deg,#0F172A,#060910)!important;border-color:rgba(255,215,106,.35)!important}.nav a,.nav .on,.nav button{color:#F5C542!important}.hbtn{background:linear-gradient(160deg,#1E293B,#080C14)!important;border:1px solid rgba(255,215,106,.55)!important;color:#F5C542!important;box-shadow:0 0 12px rgba(255,215,106,.35)!important}.cta button{background:linear-gradient(180deg,#F5C542,#B8860B)!important;color:#111C2E!important;border:1px solid #FFF3C4!important;box-shadow:0 0 18px rgba(255,215,106,.55)!important;font-weight:900!important}.shell{background:linear-gradient(160deg,rgba(21,16,6,.75),rgba(5,4,2,.85))!important;border-color:rgba(255,215,106,.25)!important}.brand,.brand b,.brand i{color:#F5C542!important}.sec{color:#F5C542!important}.tile{background:linear-gradient(160deg,#0F172A,#060910)!important;border-color:rgba(255,215,106,.3)!important}.status{color:#e8c46a!important}.chip,.pill{background:linear-gradient(160deg,#0F172A,#060910)!important;border-color:rgba(255,215,106,.4)!important;color:#F5C542!important}.chip.on{background:linear-gradient(180deg,#F5C542,#B8860B)!important;color:#111C2E!important;border-color:#FFF3C4!important}.ticker{color:#F5C542!important}.pcard{background:linear-gradient(160deg,#0F172A,#060910)!important;border-color:rgba(255,215,106,.38)!important}.pcard::before{background:linear-gradient(115deg,#F8FAFC,#F5C542 22%,#B8860B 45%,#F8FAFC 68%,#F5C542 88%,#F8FAFC)!important;background-size:300% 300%!important}.pcard.on{background:linear-gradient(160deg,#1E293B,#080C14)!important;border-color:rgba(255,215,106,.95)!important;box-shadow:0 0 20px rgba(255,215,106,.6),0 0 42px rgba(201,146,10,.35)!important}.pcard:hover{border-color:rgba(255,215,106,.85)!important;box-shadow:0 18px 34px -22px rgba(255,215,106,.85)!important}.pcard .ic{border-color:rgba(255,215,106,.55)!important;color:#F5C542!important;background:linear-gradient(160deg,#243044,#0A0F18)!important}.pcard .ic svg{stroke:#F5C542!important}.pcard.on .ic svg,.pcard:hover .ic svg{stroke:#FFF3C4!important}.pcard .nm{background:linear-gradient(180deg,#FFF3C4,#F5C542 45%,#B8860B 55%,#ffe89a)!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important;-webkit-text-fill-color:transparent!important}.pcard .st{color:#e8c46a!important}.pcard.on .st{color:#F5C542!important}.cat-card{background:linear-gradient(180deg,#0F172A 0%,#060910 100%)!important;border-color:#F5C542!important;box-shadow:0 0 12px rgba(255,215,106,.45),inset 0 0 10px rgba(255,215,106,.25)!important}.cat-card:hover,.cat-card.active{background:linear-gradient(180deg,#1E293B 0%,#080C14 100%)!important;border-color:#FFF3C4!important;box-shadow:0 0 20px rgba(255,215,106,.85),inset 0 0 12px rgba(255,215,106,.45)!important}.cat-card,.cat-card .cat-sub,.cat-card .cat-title{color:#F5C542!important}.cat-card:hover .cat-sub,.cat-card.active .cat-sub{color:#FFF3C4!important}.card{background:linear-gradient(160deg,#0F172A,#060910)!important;border-color:rgba(255,215,106,.28)!important}</style><link rel='stylesheet' href='/app.css?v=48'>
</head>
<body>
<div class="wrap">
  <header>
    <button class="hbtn hmini" id="btnChat" style="display:none" aria-label="Live Chat"><svg viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-8 8H7l-4 3v-6.5A8 8 0 0 1 13 4a8 8 0 0 1 8 8z"/></svg><span>LIVE<br>CHAT</span></button>
    <div class="brand">
      
      
      <img class="logoGif" src="https://cdn.imagetourls.com/uploads/tyImg/pnUPyppq.gif" alt="READYJP77" style="height:58px;width:auto;display:block"><div class="fb" id="logoFb" style="display:flex"><img src="https://cdn.imagetourls.com/uploads/tyImg/EcmEECvT.gif" alt="READYJP77" style="height:58px;width:auto;max-width:100%;display:block"></div>
    </div>
    <div class="hbtns">
      <div class="acct" id="acctBox" style="display:none"><div class="row"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg><span>ID : <b id="acctId">-</b></span></div><div class="row"><svg viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></svg><span>Saldo : <b id="acctBal">0</b></span></div></div>
      <button class="hbtn hmini hround" id="btnProfil"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg><span>PROFIL</span></button>
    </div>
  </header>
  <style>.ticker{overflow:hidden;display:flex;align-items:center;gap:8px}.tickwrap{overflow:hidden;flex:1;white-space:nowrap}.ticktrack{display:inline-flex;white-space:nowrap;animation:tickmove 30s linear infinite!important;will-change:transform}@media (prefers-reduced-motion:reduce){.ticktrack{animation:tickmove 30s linear infinite!important}}.ticktrack span{padding-right:80px}@keyframes tickmove{from{transform:translateX(0)}to{transform:translateX(-50%)}}/* BLACK-GOLD */.pcard .ic{width:100%!important;height:58px!important;display:flex!important;align-items:center!important;justify-content:center!important;background:transparent!important;border:0!important;margin:0!important}.pcard .ic img{width:100%!important;height:100%!important;object-fit:contain!important;display:block!important}.pcard .ic img{width:100%!important;height:100%!important;object-fit:contain!important;display:block!important}.prov-wrap{display:flex!important;align-items:center!important;gap:8px!important}.prov-arrow{flex:0 0 auto!important;width:32px!important;height:32px!important;border-radius:8px!important;border:1.5px solid #F5C542!important;background:linear-gradient(180deg,rgba(45,35,15,.9),rgba(20,16,8,.95))!important;color:#F5C542!important;font-size:14px!important;font-weight:700!important;display:flex!important;align-items:center!important;justify-content:center!important;box-shadow:0 0 10px rgba(255,215,0,.3)!important;padding:0!important}.prov-search{display:flex!important;align-items:center!important;height:42px!important;padding:0 16px!important;margin:0 0 12px!important;background:linear-gradient(180deg,rgba(20,32,48,.85),rgba(10,18,28,.9))!important;border:1.5px solid rgba(212,175,55,.65)!important;border-radius:10px!important;box-shadow:0 4px 15px rgba(0,0,0,.4),inset 0 0 8px rgba(255,215,0,.1)!important}.prov-search input{flex:1!important;background:transparent!important;border:0!important;outline:0!important;color:#fff!important;font-size:14px!important}.prov-search input::placeholder{color:rgba(255,255,255,.55)!important}#providers{flex:1!important;overflow-x:auto!important;scroll-behavior:smooth!important;scrollbar-width:none!important;padding:6px 2px!important}#providers::-webkit-scrollbar{display:none!important}.pcard{flex:0 0 92px!important;height:98px!important;border-radius:12px!important;padding:10px 6px 8px!important;justify-content:space-between!important}.pcard .nm{font-size:10.5px!important;font-weight:700!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;width:100%!important;text-align:center!important}.pcard .st{font-size:8.5px!important;font-weight:800!important;letter-spacing:.6px!important;padding:2px 10px!important;border-radius:20px!important;background:rgba(212,175,55,.15)!important;color:#B8860B!important;border:1px solid rgba(212,175,55,.4)!important}.pcard.on .st{background:linear-gradient(180deg,#F5C542,#B8860B)!important;color:#0F172A!important;border-color:#F5C542!important}.hero-art{aspect-ratio:16/9!important;height:auto!important;overflow:hidden!important}.hero-art img{width:100%!important;height:100%!important;object-fit:cover!important;display:block!important}.hero-art{padding:0!important;line-height:0!important;font-size:0!important;height:auto!important;background:#000!important}.hero-art img{display:block!important;width:100%!important;height:auto!important;object-fit:cover!important;margin:0!important;vertical-align:top!important}div:has(>.cat-card){overflow-x:auto!important;overflow-y:hidden!important;display:flex!important;flex-wrap:nowrap!important;gap:8px!important;-webkit-overflow-scrolling:touch!important;scrollbar-width:none!important;padding-bottom:4px!important}div:has(>.cat-card)::-webkit-scrollbar{display:none!important;height:0!important}.cat-card{flex:0 0 auto!important;min-width:76px!important;height:72px!important}.hero-art{border-radius:18px!important;overflow:hidden!important;border:1px solid rgba(255,248,232,.55)!important;box-shadow:0 0 18px rgba(255,248,232,.38)!important;margin-left:-12px!important;margin-right:-12px!important;width:calc(100% + 24px)!important}.hero-art img{border-radius:18px!important;display:block!important;width:100%!important}.wrap{max-width:100%!important;width:100%!important;padding:0 12px!important;margin:0!important}header{padding:0 12px!important;margin:0 -12px!important}.shell{margin:10px -12px!important;width:calc(100% + 24px)!important;border-radius:18px!important;border:1.5px solid rgba(255,255,255,.55)!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.18),0 0 22px rgba(255,255,255,.30)!important}.shell::before{background:linear-gradient(115deg,#F8FAFC,#F5C542 22%,#B8860B 45%,#F8FAFC 68%,#F5C542 88%,#F8FAFC)!important;background-size:300% 300%!important}.divider{background:linear-gradient(90deg,rgba(255,215,106,0),#F5C542,#B8860B,#F5C542,rgba(255,215,106,0))!important;background-size:300% 100%!important}.nav{background:linear-gradient(160deg,#0F172A,#060910)!important;border-color:rgba(255,215,106,.35)!important}.nav a,.nav .on,.nav button{color:#F5C542!important}.hbtn{background:linear-gradient(160deg,#1E293B,#080C14)!important;border:1px solid rgba(255,215,106,.55)!important;color:#F5C542!important;box-shadow:0 0 12px rgba(255,215,106,.35)!important}.cta button{background:linear-gradient(180deg,#F5C542,#B8860B)!important;color:#111C2E!important;border:1px solid #FFF3C4!important;box-shadow:0 0 18px rgba(255,215,106,.55)!important;font-weight:900!important}.shell{background:linear-gradient(160deg,rgba(21,16,6,.75),rgba(5,4,2,.85))!important;border-color:rgba(255,215,106,.25)!important}.brand,.brand b,.brand i{color:#F5C542!important}.sec{color:#F5C542!important}.tile{background:linear-gradient(160deg,#0F172A,#060910)!important;border-color:rgba(255,215,106,.3)!important}.status{color:#e8c46a!important}.chip,.pill{background:linear-gradient(160deg,#0F172A,#060910)!important;border-color:rgba(255,215,106,.4)!important;color:#F5C542!important}.chip.on{background:linear-gradient(180deg,#F5C542,#B8860B)!important;color:#111C2E!important;border-color:#FFF3C4!important}.ticker{color:#F5C542!important}.pcard{background:linear-gradient(160deg,#0F172A,#060910)!important;border-color:rgba(255,215,106,.38)!important}.pcard::before{background:linear-gradient(115deg,#F8FAFC,#F5C542 22%,#B8860B 45%,#F8FAFC 68%,#F5C542 88%,#F8FAFC)!important;background-size:300% 300%!important}.pcard.on{background:linear-gradient(160deg,#1E293B,#080C14)!important;border-color:rgba(255,215,106,.95)!important;box-shadow:0 0 20px rgba(255,215,106,.6),0 0 42px rgba(201,146,10,.35)!important}.pcard:hover{border-color:rgba(255,215,106,.85)!important;box-shadow:0 18px 34px -22px rgba(255,215,106,.85)!important}.pcard .ic{border-color:rgba(255,215,106,.55)!important;color:#F5C542!important;background:linear-gradient(160deg,#243044,#0A0F18)!important}.pcard .ic svg{stroke:#F5C542!important}.pcard.on .ic svg,.pcard:hover .ic svg{stroke:#FFF3C4!important}.pcard .nm{background:linear-gradient(180deg,#FFF3C4,#F5C542 45%,#B8860B 55%,#ffe89a)!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important;-webkit-text-fill-color:transparent!important}.pcard .st{color:#e8c46a!important}.pcard.on .st{color:#F5C542!important}.cat-card{background:linear-gradient(180deg,#0F172A 0%,#060910 100%)!important;border-color:#F5C542!important;box-shadow:0 0 12px rgba(255,215,106,.45),inset 0 0 10px rgba(255,215,106,.25)!important}.cat-card:hover,.cat-card.active{background:linear-gradient(180deg,#1E293B 0%,#080C14 100%)!important;border-color:#FFF3C4!important;box-shadow:0 0 20px rgba(255,215,106,.85),inset 0 0 12px rgba(255,215,106,.45)!important}.cat-card,.cat-card .cat-sub,.cat-card .cat-title{color:#F5C542!important}.cat-card:hover .cat-sub,.cat-card.active .cat-sub{color:#FFF3C4!important}.card{background:linear-gradient(160deg,#0F172A,#060910)!important;border-color:rgba(255,215,106,.28)!important}</style><div class="ticker"><div class="tickwrap"><div class="ticktrack"><span>Readyjp77 platform terpercaya se Asia. Nikmati event menarik sportsbook dan slot. Dan claim bonus slot khusus untuk member tanpa ribet. Janji gacor. Withdraw tanpa ribet approve secepat kilat...</span><span>Readyjp77 platform terpercaya se Asia. Nikmati event menarik sportsbook dan slot. Dan claim bonus slot khusus untuk member tanpa ribet. Janji gacor. Withdraw tanpa ribet approve secepat kilat...</span></div></div><span class="musik" id="health">&#9834; MUSIK OFF</span></div>
  <div class="shell">
    <div class="hero-art"><img id="heroImg" alt="" src="https://cdn.imagetourls.com/uploads/tyImg/NWpb7FWG.png" onerror="this.style.display='none'"></div><div class=hero-art style=margin-top:10px><img alt src=https://cdn.imagetourls.com/uploads/tyImg/pVFDk7ml.png></div>
    <div class="cta"><button class="in" id="btnMasuk"><span class="orb"></span><span class="lbl">LOGIN</span></button><button class="up" id="btnDaftar"><span class="lbl">DAFTAR</span><span class="orb"></span></button></div><div class='tgstrip'><div class='tgh'><span class='tgd'></span><b>PASARAN TOGEL</b><span class='tgt'>LIVE</span></div><div class='tgwrap'><div class='tgtrack' id='tgTrack'></div></div></div>
    
    <div class="divider"></div>
    
    <div class="inside"><h2>READYJP77 &middot; HOT GAME</h2><p>Jelajahi informasi koleksi permainan dan studio hiburan digital.</p></div>
  </div>
  <div class="editor">
    <div class="txt">
      </div>
    
  </div>
  <div class="search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input id="search" placeholder="Cari judul game..."></div><div class="prov" id="cats" data-cats="1"><svg width='0' height='0' style='position:absolute'><defs><linearGradient id='goldGrad' x1='0%' y1='0%' x2='0%' y2='100%'><stop offset='0%' stop-color='#FFE89A'/><stop offset='50%' stop-color='#F5C542'/><stop offset='100%' stop-color='#B8860B'/></linearGradient><linearGradient id='redGrad' x1='0%' y1='0%' x2='0%' y2='100%'><stop offset='0%' stop-color='#f87171'/><stop offset='50%' stop-color='#dc2626'/><stop offset='100%' stop-color='#7f1d1d'/></linearGradient><linearGradient id='silverGrad' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' stop-color='#ffffff'/><stop offset='50%' stop-color='#cbd5e1'/><stop offset='100%' stop-color='#64748b'/></linearGradient><linearGradient id='sharkGrad' x1='0%' y1='0%' x2='0%' y2='100%'><stop offset='0%' stop-color='#38bdf8'/><stop offset='60%' stop-color='#0284c7'/><stop offset='100%' stop-color='#e0f2fe'/></linearGradient></defs></svg><div class='cat-card active' data-code='slot' data-title='SLOT' onclick='window.__catSel&&window.__catSel(this)'><div class='cat-icon-box'><svg viewBox='0 0 64 48'><path d='M16 12 Q32 4 48 12 L45 16 L19 16 Z' fill='url(#goldGrad)' stroke='#78350f' stroke-width='1'/><rect x='12' y='15' width='40' height='24' rx='4' fill='url(#redGrad)' stroke='url(#goldGrad)' stroke-width='2'/><rect x='16' y='19' width='32' height='14' rx='2' fill='#ffffff'/><line x1='26.5' y1='19' x2='26.5' y2='33' stroke='#94a3b8' stroke-width='1'/><line x1='37.5' y1='19' x2='37.5' y2='33' stroke='#94a3b8' stroke-width='1'/><text x='21' y='30' font-size='11' font-weight='900' fill='#dc2626' text-anchor='middle'>7</text><text x='32' y='30' font-size='11' font-weight='900' fill='#dc2626' text-anchor='middle'>7</text><text x='43' y='30' font-size='11' font-weight='900' fill='#dc2626' text-anchor='middle'>7</text><path d='M52 24 L57 24 L57 14' fill='none' stroke='url(#silverGrad)' stroke-width='2.5' stroke-linecap='round'/><circle cx='57' cy='13' r='3' fill='url(#redGrad)'/><circle cx='13' cy='39' r='4.5' fill='url(#goldGrad)' stroke='#78350f' stroke-width='1'/><circle cx='50' cy='40' r='4' fill='url(#goldGrad)' stroke='#78350f' stroke-width='1'/></svg></div><span class='cat-title'>SLOT</span><span class='cat-sub'>BUKA</span></div><div class='cat-card' data-code='live' data-title='CASINO' onclick='window.__catSel&&window.__catSel(this)'><div class='cat-icon-box'><svg viewBox='0 0 64 48'><rect x='16' y='8' width='18' height='25' rx='2.5' transform='rotate(-14 25 20)' fill='#f8fafc' stroke='#94a3b8' stroke-width='1'/><rect x='24' y='7' width='19' height='26' rx='2.5' transform='rotate(6 33 20)' fill='#ffffff' stroke='#cbd5e1' stroke-width='1'/><path d='M33.5 14 C31 18 29 19.5 29 21.5 A2.2 2.2 0 0 0 33 22.5 L32.5 25 L34.5 25 L34 22.5 A2.2 2.2 0 0 0 38 21.5 C38 19.5 36 18 33.5 14 Z' fill='#0f172a'/><circle cx='43' cy='33' r='10' fill='#78350f' stroke='url(#goldGrad)' stroke-width='2'/><circle cx='43' cy='33' r='6' fill='#dc2626' stroke='#ffffff' stroke-width='1' stroke-dasharray='2 2'/><circle cx='43' cy='33' r='2.5' fill='url(#goldGrad)'/><circle cx='18' cy='35' r='7.5' fill='url(#redGrad)' stroke='#ffffff' stroke-width='1.5' stroke-dasharray='3 2'/><circle cx='18' cy='35' r='4' fill='none' stroke='#ffffff' stroke-width='1'/></svg></div><span class='cat-title'>CASINO</span><span class='cat-sub'>BUKA</span></div><div class='cat-card' data-code='LT' data-title='TOGEL' onclick='window.__catSel&&window.__catSel(this)'><div class='cat-icon-box'><svg viewBox='0 0 64 48'><circle cx='21' cy='18' r='8' fill='#16a34a'/><circle cx='21' cy='18' r='4.5' fill='#ffffff'/><text x='21' y='20.5' font-size='7' font-weight='800' fill='#0f172a' text-anchor='middle'>7</text><circle cx='42' cy='16' r='7.5' fill='#eab308'/><circle cx='42' cy='16' r='4' fill='#ffffff'/><text x='42' y='18.5' font-size='6.5' font-weight='800' fill='#0f172a' text-anchor='middle'>3</text><circle cx='19' cy='33' r='7.5' fill='#dc2626'/><circle cx='19' cy='33' r='4' fill='#ffffff'/><text x='19' y='35.5' font-size='6.5' font-weight='800' fill='#0f172a' text-anchor='middle'>1</text><circle cx='32' cy='25' r='9.5' fill='#1e293b' stroke='#38bdf8' stroke-width='1.2'/><circle cx='32' cy='25' r='5.5' fill='#ffffff'/><text x='32' y='28' font-size='8.5' font-weight='900' fill='#0f172a' text-anchor='middle'>8</text><rect x='38' y='28' width='13' height='13' rx='2.5' transform='rotate(12 44 34)' fill='#ffffff' stroke='#94a3b8' stroke-width='1'/><circle cx='42' cy='32' r='1.2' fill='#dc2626'/><circle cx='47' cy='33' r='1.2' fill='#0f172a'/><circle cx='44' cy='35' r='1.2' fill='#dc2626'/><circle cx='41' cy='37' r='1.2' fill='#0f172a'/><circle cx='46' cy='38' r='1.2' fill='#dc2626'/></svg></div><span class='cat-title'>TOGEL</span><span class='cat-sub'>BUKA</span></div><div class='cat-card' data-code='SB' data-title='SPORTS' onclick='window.__catSel&&window.__catSel(this)'><div class='cat-icon-box'><svg viewBox='0 0 64 48'><path d='M20 12 C13 12 13 22 21 23' fill='none' stroke='url(#goldGrad)' stroke-width='2.2'/><path d='M36 12 C43 12 43 22 35 23' fill='none' stroke='url(#goldGrad)' stroke-width='2.2'/><path d='M19 9 L37 9 L34 24 C33 28 23 28 22 24 Z' fill='url(#goldGrad)'/><rect x='26.5' y='26' width='3' height='8' fill='url(#goldGrad)'/><path d='M21 34 L35 34 L37 39 L19 39 Z' fill='#78350f' stroke='url(#goldGrad)' stroke-width='1'/><circle cx='43' cy='33' r='9.5' fill='#ffffff' stroke='#334155' stroke-width='1'/><polygon points='43,29 46.5,31.5 45,35.5 41,35.5 39.5,31.5' fill='#0f172a'/><path d='M43 29 L43 24 M46.5 31.5 L51 30 M45 35.5 L48 39.5 M41 35.5 L38 39.5 M39.5 31.5 L35 30' stroke='#0f172a' stroke-width='1.2'/></svg></div><span class='cat-title'>SPORTS</span><span class='cat-sub'>BUKA</span></div><div class='cat-card' data-code='FH' data-title='FISH HUNTER' onclick='window.__catSel&&window.__catSel(this)'><div class='cat-icon-box'><svg viewBox='0 0 64 48'><path d='M10 26 Q22 12 40 16 L47 10 L45 19 Q54 23 52 27 Q40 32 26 30 L20 36 L21 28 Q14 29 10 26 Z' fill='url(#sharkGrad)'/><path d='M27 15 L31 6 L36 15 Z' fill='#0284c7'/><circle cx='18' cy='23' r='1.6' fill='#0f172a'/><path d='M14 27 L21 28' stroke='#ffffff' stroke-width='1.5' stroke-dasharray='1.5 1.5'/><path d='M44 41 L58 27' stroke='#94a3b8' stroke-width='2.5' stroke-linecap='round'/><path d='M56 25 L61 20 L62 28 Z' fill='#e2e8f0'/><path d='M46 43 L41 47' stroke='#38bdf8' stroke-width='2' stroke-linecap='round'/></svg></div><span class='cat-title'>FISH HUNTER</span><span class='cat-sub'>BUKA</span></div></div><div class="prov" id="providers"></div>
  <div id="status">Memuat provider...</div>
  <div class="grid" id="games"></div><div class='nav'><div class='on'><svg viewBox='0 0 24 24'><path d='M3 10L12 3l9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10z'/></svg></div><div><svg viewBox='0 0 24 24'><circle cx='12' cy='12' r='9'/><circle cx='12' cy='12' r='6' stroke-dasharray='1.5 2.5'/><polyline points='12 8 12 12 15 13.5'/></svg></div><div class='center-btn'><img class='cnimg' src='https://cdn.imagetourls.com/uploads/tyImg/1PHURzgg.png' alt='Promosi' loading='lazy' decoding='async'></div><div><svg viewBox='0 0 24 24'><path d='M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z'/><path d='M9 12v-1a3 3 0 0 1 6 0v1'/><path d='M15 12a1 1 0 0 1-1 1h-1'/></svg></div><div><svg viewBox='0 0 24 24'><path d='M4 7V5a1 1 0 0 1 1-1h2M20 7V5a1 1 0 0 0-1-1h-2M4 17v2a1 1 0 0 0 1 1h2M20 17v2a1 1 0 0 1-1 1h-2'/><circle cx='12' cy='9' r='3'/><path d='M7 18a5 5 0 0 1 10 0'/></svg></div></div>
</div>

<div class="page" id="page">
  <div class="page-head"><button id="pageBack">&#8249;</button><h2 id="pageTitle">LIVE CHAT</h2></div>
  <div class="page-body" id="pageBody"></div>
</div>

















<script src='/app.js?v=15' defer><\/script>
<script>/*PROV_LOGO_IMG*/(function(){var M={PGSOFT:'https://cdn.imagetourls.com/uploads/tyImg/9U25iHI7.png'};function fill(){var c=document.querySelectorAll('.pcard');for(var i=0;i<c.length;i++){var card=c[i];var nm=card.querySelector('.nm');var ic=card.querySelector('.ic');if(!nm||!ic)continue;var t=(nm.textContent||'').toUpperCase().replace(/[^A-Z0-9]/g,'');for(var k in M){if(t.indexOf(k)>-1&&ic.getAttribute('data-img')!==M[k]){ic.innerHTML='<img src='+M[k]+' style=width:100%;height:100%;object-fit:contain>';ic.setAttribute('data-img',M[k])}}}}setInterval(fill,600);fill()})();<\/script><style>html body::before{background-image:url('https://cdn.imagetourls.com/uploads/tyImg/a2boaKbe.jpg')!important;background-size:cover!important;background-position:center center!important;background-repeat:no-repeat!important;filter:none!important;transform:none!important;inset:0!important}</style></body>
</html>`;
var APP_CSS = `
:root{--gold:#7fd4f5;--gold2:#8a6f3a;--blue:#4fb8e8;--cyan:#bfe9ff;--muted:#9fb3c2;--line:rgba(120,190,225,.32)}
*{box-sizing:border-box}
body{margin:0;background:#03070c;color:#fff;font-family:Inter,system-ui,Arial,sans-serif;padding-bottom:88px;position:relative;min-height:100vh}body::before{content:'';position:fixed;inset:0;background:url(https://cdn.imagetourls.com/uploads/tyImg/1eH02llGw.png) center center/cover no-repeat;z-index:-2;pointer-events:none}body::after{content:'';position:fixed;inset:0;background:linear-gradient(180deg,rgba(3,7,12,.35) 0%,rgba(3,7,12,.68) 100%);z-index:-1;pointer-events:none}
.wrap{max-width:760px;margin:auto;padding:0 12px}
header{display:flex;align-items:center;gap:10px;padding:10px 0}
.brand{flex:1;display:flex;align-items:center;min-width:0;overflow:hidden}
.brand img{height:62px;width:auto;max-width:100%;object-fit:contain;object-position:left}
.brand .fb{display:flex;flex-direction:column;line-height:1}
.brand .fb b{font-size:28px;font-weight:1000;font-style:italic;background:linear-gradient(100deg,#fff 5%,#bfe9ff 30%,#4fb8e8 58%,#7fd4f5 95%);-webkit-background-clip:text;background-clip:text;color:transparent}
.brand .fb i{font-style:normal;font-size:8px;letter-spacing:3px;color:#0a1a26;background:linear-gradient(90deg,#8a6f3a,#7fd4f5,#8a6f3a);padding:3px 12px;border-radius:2px;margin-top:5px;font-weight:900;align-self:flex-start}
.hbtns{display:flex;gap:7px}
.hbtn{border:1px solid rgba(120,190,225,.45);border-radius:16px;background:linear-gradient(160deg,#0a1c28,#050e16);color:#eaf6ff;padding:0 9px;font-size:9px;font-weight:800;display:flex;align-items:center;justify-content:center;gap:4px;width:70px;height:52px;font-size:9px;line-height:1.1;cursor:pointer}
.hbtn svg{width:15px;height:15px;stroke:#cfeaff;fill:none;stroke-width:1.8;flex-shrink:0}
.hbtn.hmini{width:28px;height:28px;padding:0;border-radius:9px;flex-shrink:0;flex-direction:column;gap:0}
.hbtn.hmini svg{width:12px;height:12px}
.hbtn.hmini span{display:none}
.hbtn.hround{width:28px;height:28px;border-radius:50%;padding:0}
.hbtn.hround span{display:none}
.hbtn.hround svg{width:12px;height:12px}
.acct{display:none;flex-direction:column;gap:0;padding:2px 5px;border:1px solid rgba(120,190,225,.5);border-radius:8px;background:linear-gradient(160deg,#0a1c28,#050e16);flex-shrink:0}
.acct .row{display:flex;align-items:center;gap:2px;font-size:7px;font-weight:800;color:#dceeff;white-space:nowrap;line-height:1.2}
.acct .row svg{width:7px;height:7px;stroke:#8fd4ff;fill:none;stroke-width:1.8;flex-shrink:0}
.acct .row b{color:#7fd4f5;font-weight:900}
.logoGif{height:36px;max-width:150px;object-fit:contain;display:block}
.ticker{display:flex;align-items:center;gap:10px;padding:11px 2px;font-size:11px;letter-spacing:1px;color:#cfe0ea;border-top:1px solid var(--line);border-bottom:1px solid var(--line);white-space:nowrap;overflow:hidden}
.ticker b{color:#fff}
.ticker .musik{margin-left:auto;border:1px solid rgba(120,190,225,.5);border-radius:10px;padding:7px 10px;font-size:10px;color:#dff6ff;background:#061320;font-weight:800}
.shell{margin:14px 0;border-radius:24px;border:1px solid var(--line);background:linear-gradient(180deg,rgba(6,21,32,.55),rgba(4,13,20,.75));overflow:hidden}
.hero-art{position:relative;aspect-ratio:16/10;margin:20px 12px 12px;border-radius:18px;overflow:hidden;background:radial-gradient(circle at 25% 45%,rgba(79,184,232,.5),transparent 46%),radial-gradient(circle at 72% 38%,rgba(191,233,255,.32),transparent 48%),linear-gradient(155deg,#0a3b55,#051520 62%,#020a11)}
.hero-art img{width:100%;height:100%;object-fit:cover;display:block}
.cta{display:flex;gap:14px;padding:0 12px 16px;margin-bottom:0;padding-bottom:0;}
.cta button{flex:1;height:46px;border-radius:14px;border:none;font-weight:900;font-size:15px;letter-spacing:1px;cursor:pointer}
.cta .in{background:linear-gradient(160deg,#ffffff,#f2fbff 40%,#cfe6f2);color:#0a1a26;box-shadow:0 0 22px rgba(200,240,255,.35)}
.cta .up{background:linear-gradient(160deg,#8fd4ee,#4fb8e8 55%,#3a9fcc);color:#04121c;box-shadow:0 0 22px rgba(79,184,232,.35)}
.dots{display:flex;justify-content:center;gap:14px;padding:0 0 18px}
.dots i{width:10px;height:10px;border-radius:50%;background:#2a4354;display:block}
.dots i.on{background:#5ec8f5;box-shadow:0 0 14px #5ec8f5}
.divider{height:1px;background:var(--line);margin:0 12px;position:relative;top:-8px}
.prov{display:flex;gap:12px;overflow-x:auto;padding:18px 12px 10px;scrollbar-width:none}
.prov::-webkit-scrollbar{display:none}
.pcard{min-width:94px;border:1px solid rgba(120,190,225,.2);border-radius:18px;background:linear-gradient(160deg,#0a1e2b,#050f18);padding:16px 10px;text-align:center;cursor:pointer}
.pcard.on{border-color:rgba(127,212,245,.75);box-shadow:0 0 12px rgba(127,212,245,.14)}
.pcard .ic{width:46px;height:25px;margin:0 auto 12px;border-radius:7px;border:1px solid rgba(120,190,225,.24);display:grid;place-items:center;font-size:11px;font-weight:900;color:var(--gold);background:#050b12}
.pcard .nm{font-size:10.5px;font-weight:800;line-height:1.25}
.pcard .st{font-size:9px;color:var(--muted);margin-top:7px}
.pcard.on .st{color:#7ee2a8}
.inside{padding:18px 16px 22px}
.inside h2{margin:0;font-size:17px;letter-spacing:.2px}
.inside p{margin:7px 0 0;font-size:11.5px;color:#cfe0ea;line-height:1.5}
.editor{display:flex;align-items:center;gap:16px;margin:20px 0 14px;padding:6px 2px}
.editor .txt{flex:1;min-width:0}
.editor .k{font-size:10.5px;letter-spacing:2px;color:#5ec8f5;font-weight:800}
.editor h3{margin:6px 0;font-size:21px;letter-spacing:-.8px;line-height:1.1}
.editor p{margin:0;font-size:11.5px;color:#cfe0ea;line-height:1.5}
.badge{width:70px;height:70px;border-radius:50%;border:1px solid rgba(120,190,225,.5);display:flex;flex-direction:column;align-items:center;justify-content:center;flex-shrink:0;background:radial-gradient(circle at 40% 28%,rgba(79,184,232,.4),transparent 62%),#050b12;box-shadow:0 0 28px rgba(79,184,232,.35)}
.badge svg{width:30px;height:30px;fill:#dff6ff}
.badge b{font-size:20px;color:#fff;line-height:1;margin-top:3px}
.badge span{font-size:11px;color:#5ec8f5;letter-spacing:2px;font-weight:800;margin-top:4px}
.search{display:flex;align-items:center;gap:14px;background:#050b12;border:1px solid rgba(120,190,225,.45);border-radius:999px;padding:11px 15px;margin-bottom:14px}
.search svg{width:22px;height:22px;stroke:#9fb3c2;fill:none;stroke-width:2}
.search input{flex:1;background:none;border:none;outline:none;color:#fff;font-size:13px}
.search input::placeholder{color:#8fa4b5}
#status{font-size:13px;color:var(--muted);margin-bottom:10px;min-height:18px;padding:0 2px}
#status.err{color:#ff8f8f}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(108px,1fr));gap:10px}
.card{background:linear-gradient(160deg,#0a1e2b,#050f18);border:1px solid var(--line);border-radius:14px;overflow:hidden;cursor:pointer}
.thumb{aspect-ratio:1/1;background:linear-gradient(135deg,#0d2b3d,#05121b);display:grid;place-items:center;overflow:hidden}
.thumb img{width:100%;height:100%;object-fit:cover}
.thumb .ini{font-size:18px;font-weight:900;color:#2f5a72}
.meta{padding:8px}
.meta .n{font-size:11.5px;font-weight:700;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:28px}
.empty{grid-column:1/-1;text-align:center;color:var(--muted);font-size:13px;padding:38px 10px;border:1px dashed var(--line);border-radius:14px}
.nav{position:fixed;left:0;right:0;bottom:0;display:flex;background:rgba(3,7,12,.97);border-top:1px solid var(--line);padding:7px 4px 9px;z-index:40}
.nav div{flex:1;text-align:center;cursor:pointer;color:#6d8798;font-size:11px;font-weight:700}
.nav div svg{width:21px;height:21px;display:block;margin:0 auto;stroke:#6d8798;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.nav div.on svg{stroke:#5ec8f5;filter:drop-shadow(0 0 8px rgba(94,200,245,.7))}
.page{position:fixed;inset:0;background:#03070c;z-index:100;display:none;flex-direction:column}
.page.open{display:flex}
.page-head{display:flex;align-items:center;gap:12px;padding:14px;border-bottom:1px solid var(--line);background:#050b12}
.page-head button{background:none;border:1px solid var(--line);color:#dff6ff;border-radius:10px;width:38px;height:38px;font-size:21px;cursor:pointer}
.page-head h2{margin:0;font-size:17px}
.page-body{flex:1;overflow-y:auto;padding:18px 14px 26px}
.field{margin-bottom:16px}
.field label{display:block;font-size:11px;letter-spacing:1.5px;color:#5ec8f5;font-weight:800;margin-bottom:7px}
.field .val{background:#050b12;border:1px solid var(--line);border-radius:12px;padding:15px 16px;font-size:15px;font-weight:700}
.field .hint{font-size:11.5px;color:var(--muted);margin-top:7px;line-height:1.45}
.btn-row{display:flex;gap:10px;margin-top:10px}
.btn-row button{flex:1;padding:15px;border-radius:13px;border:none;font-weight:800;font-size:14px;cursor:pointer}
.btn-row .p{background:linear-gradient(115deg,#8fdcf5,#4fb8e8 60%,#2f8fbe);color:#04121c}
.btn-row .s{background:#050b12;border:1px solid var(--line);color:#dff6ff}
.chat{display:flex;flex-direction:column;gap:10px}
.msg{max-width:82%;padding:12px 15px;border-radius:14px;font-size:13px;line-height:1.45}
.msg.bot{background:#0a1e2b;border:1px solid var(--line);align-self:flex-start}
.msg.me{background:linear-gradient(135deg,#2f8fbe,#4fb8e8);color:#04121c;align-self:flex-end;font-weight:600}
.chat-input{display:flex;gap:9px;padding-top:14px}
.chat-input input{flex:1;background:#050b12;border:1px solid var(--line);border-radius:12px;padding:14px 16px;color:#fff;font-size:14px;outline:none}
.chat-input button{padding:0 20px;border-radius:12px;border:none;background:linear-gradient(115deg,#8fdcf5,#4fb8e8);color:#04121c;font-weight:800;cursor:pointer}
.brand img{height:50px}
.hbtn{width:76px;height:52px;font-size:9px;gap:5px;padding:0 6px}
.hbtn svg{width:15px;height:15px}
.cta button{height:48px;font-size:15px;border-radius:12px}
.dots i{width:8px;height:8px}
.pcard{min-width:78px;padding:8px 6px}
.pcard .ic{width:40px;height:22px;font-size:8px;margin-bottom:6px}
.pcard .nm{font-size:9.5px}
.pcard .st{font-size:8px;margin-top:4px}
.inside h2{font-size:15px}
.inside p{font-size:10.5px}
.editor .k{font-size:9.5px}
.editor h3{font-size:18px}
.editor p{font-size:10.5px}
.badge{width:60px;height:60px}
.search{padding:9px 13px}
.search input{font-size:12px}
.nav{padding:6px 4px 8px}
.nav div{font-size:9px}
.nav div svg{width:19px;height:19px}
.ticker{padding:9px 2px;font-size:10px}
.ticker .musik{padding:5px 8px;font-size:9px}
body{padding-bottom:78px}
.hbtn{width:70px;height:52px;font-size:9px;gap:4px;padding:0 5px;border-radius:14px}
.hbtn svg{width:13px;height:13px}
.cta{display:flex;gap:10px;padding:0 12px 16px;align-items:center}
.cta .in,.cta .up{position:relative;flex:1;display:flex;align-items:center;justify-content:center;height:40px;border-radius:999px;border:1.5px solid rgba(130,205,245,.95);background:linear-gradient(180deg,#ffffff 0%,#f0f9ff 52%,#dceefb 100%);box-shadow:0 0 12px rgba(90,190,240,.5),0 2px 6px rgba(0,0,0,.35),inset 0 1px 0 #ffffff;color:#0a1a26;font-weight:900;font-size:12.5px;letter-spacing:1.4px;cursor:pointer;padding:0;text-shadow:none}
.cta .in{padding-left:24px}
.cta .up{padding-right:24px}
.cta .lbl{position:relative;z-index:2}
.cta .orb{position:absolute;top:50%;width:42px;height:42px;border-radius:50%;transform:translateY(-50%);background:radial-gradient(circle at 34% 28%,#ffffff 0%,#f4faff 42%,#d9ecf9 72%,#bcdcef 100%);border:1.5px solid rgba(130,205,245,.95);box-shadow:0 0 10px rgba(90,190,240,.65),inset 0 -3px 5px rgba(120,170,200,.3);pointer-events:none;z-index:1}
.cta .in .orb{left:-5px}
.cta .up .orb{right:-5px}
@keyframes orbFloat{0%,100%{transform:translateY(-50%) scale(1);box-shadow:0 0 10px rgba(90,190,240,.65),inset 0 -3px 5px rgba(120,170,200,.3)}50%{transform:translateY(-50%) scale(1.09);box-shadow:0 0 20px rgba(90,190,240,.95),inset 0 -3px 5px rgba(120,170,200,.3)}}
.cta .orb{animation:orbFloat 2.6s ease-in-out infinite}
.inp{width:100%;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:#050d14;color:#eaf7ff;font-size:15px;outline:none;font-family:inherit}
.inp::placeholder{color:#5d7484}
.inp:focus{border-color:#4fb8e8;box-shadow:0 0 0 3px rgba(79,184,232,.18)}
.field.bad .inp{border-color:#ff8a8a;box-shadow:0 0 0 3px rgba(255,138,138,.14)}
.field .err{display:none;color:#ff8a8a;font-size:11.5px;margin-top:6px}
.field.bad .err{display:block}
select.inp{appearance:none;-webkit-appearance:none;padding-right:40px;background-image:linear-gradient(45deg,transparent 50%,#5ec8f5 50%),linear-gradient(135deg,#5ec8f5 50%,transparent 50%);background-position:calc(100% - 20px) 50%,calc(100% - 14px) 50%;background-size:6px 6px,6px 6px;background-repeat:no-repeat}
select.inp option,select.inp optgroup{background:#050d14;color:#eaf7ff}
.chk{display:flex;gap:10px;align-items:flex-start;margin:0 0 16px;font-size:12.5px;color:#9fb3c2;line-height:1.5}
.chk input{width:18px;height:18px;accent-color:#4fb8e8;margin-top:1px;flex:0 0 auto}
.submit{width:100%;height:48px;border-radius:14px;border:1px solid rgba(127,212,245,.55);background:linear-gradient(180deg,#f3dfa8,#7fd4f5 45%,#c9a24e);color:#111C2E;font-weight:900;font-size:14px;letter-spacing:1.6px;cursor:pointer;box-shadow:0 6px 18px rgba(127,212,245,.22);margin-top:6px}
.submit:active{transform:translateY(1px)}
.sec{font-size:11px;letter-spacing:1.6px;color:#7fd4f5;font-weight:900;margin:22px 0 14px;padding-bottom:8px;border-bottom:1px solid var(--line)}
.sec:first-child{margin-top:0}
.status{margin-top:14px;font-size:13px;color:#9fb3c2;min-height:18px;line-height:1.5}
.status.err{color:#ff8a8a}
.pw{position:relative}
.pw .inp{padding-right:48px}
.pw .eye{position:absolute;right:4px;top:50%;transform:translateY(-50%);background:transparent;border:0;color:#8fb6cc;cursor:pointer;padding:10px;display:flex;align-items:center}
.pw .eye svg{display:block}
.pw .eye.on .slash{display:none}
/* ===== UI POLISH OVERRIDE ===== */ html{scroll-behavior:smooth} body{background:linear-gradient(180deg,rgba(3,7,12,.05),rgba(3,7,12,.22)),url(https://cdn.imagetourls.com/uploads/tyImg/1eH02llGw.png) center center/cover no-repeat fixed,#03070c;background-attachment:fixed;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility} body::before{content:'';position:fixed;inset:0;pointer-events:none;z-index:0;background-image:none} .wrap{position:relative;z-index:1} header{position:sticky;top:0;z-index:30;background:linear-gradient(180deg,rgba(3,7,12,.94),rgba(3,7,12,.55));border-bottom:1px solid var(--line);padding:8px 0} .brand .fb b{background:linear-gradient(100deg,#fff 0%,#bfe9ff 26%,#4fb8e8 55%,#7fd4f5 78%,#fff 100%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:rjpShine 6s linear infinite;filter:drop-shadow(0 0 18px rgba(79,184,232,.35))} @keyframes rjpShine{0%{background-position:0% 50%}100%{background-position:220% 50%}} .hbtn{transition:transform .18s ease,box-shadow .22s ease,border-color .22s ease} .hbtn:hover{transform:translateY(-2px);border-color:rgba(127,212,245,.85);box-shadow:0 10px 24px -12px rgba(79,184,232,.85)} .ticker{background:linear-gradient(90deg,rgba(79,184,232,.09),transparent 42%,rgba(127,212,245,.09));letter-spacing:.6px} .shell{border-radius:26px;background:linear-gradient(180deg,rgba(9,28,40,.86),rgba(4,13,20,.92));border:1px solid rgba(120,190,225,.22);box-shadow:0 30px 70px -40px rgba(0,0,0,.9),inset 0 1px 0 rgba(255,255,255,.05);} .hero-art{border-radius:20px;box-shadow:0 24px 60px -30px rgba(79,184,232,.7),inset 0 0 0 1px rgba(191,233,255,.12)} .hero-art::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent 45%,rgba(3,7,12,.55));pointer-events:none} .cta button{position:relative;overflow:hidden;transition:transform .18s ease,box-shadow .25s ease;letter-spacing:1.4px} .cta button:hover{transform:translateY(-2px) scale(1.01)} .cta button::after{content:'';position:absolute;top:0;left:-60%;width:40%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.6),transparent);transform:skewX(-18deg);animation:rjpSweep 3.8s ease-in-out infinite} @keyframes rjpSweep{0%{left:-60%}55%{left:130%}100%{left:130%}} .cta .in{background:linear-gradient(160deg,#ffffff,#eaf9ff 45%,#bfe0f0);color:#06131d;box-shadow:0 14px 34px -16px rgba(200,240,255,.9)} .cta .up{background:linear-gradient(160deg,#a7e6ff,#4fb8e8 55%,#2f8fbb);color:#03121c;box-shadow:0 14px 34px -16px rgba(79,184,232,.95)} .pcard{transition:transform .2s ease,box-shadow .25s ease,border-color .2s ease;background:linear-gradient(160deg,rgba(12,36,50,.9),rgba(5,15,24,.95))} .pcard:hover{transform:translateY(-4px);border-color:rgba(127,212,245,.6);box-shadow:0 18px 34px -22px rgba(79,184,232,.9)} .pcard.on{background:linear-gradient(160deg,rgba(20,60,82,.95),rgba(6,20,30,.95));border-color:rgba(127,212,245,.85);box-shadow:0 0 0 1px rgba(127,212,245,.35),0 18px 40px -22px rgba(127,212,245,.85)} .pcard .ic{background:linear-gradient(160deg,#0b2230,#050b12);box-shadow:inset 0 1px 0 rgba(255,255,255,.06)} .badge{animation:rjpPulse 3.4s ease-in-out infinite} @keyframes rjpPulse{0%,100%{box-shadow:0 0 24px rgba(79,184,232,.3)}50%{box-shadow:0 0 44px rgba(79,184,232,.62)}} .search{background:rgba(5,11,18,.85);transition:border-color .2s ease,box-shadow .2s ease} .search:focus-within{border-color:rgba(127,212,245,.85);box-shadow:0 0 0 3px rgba(79,184,232,.15)} .card{transition:transform .2s ease,box-shadow .25s ease,border-color .2s ease;background:linear-gradient(160deg,rgba(12,36,50,.9),rgba(5,15,24,.95));border-color:rgba(120,190,225,.22)} .card:hover{transform:translateY(-5px);border-color:rgba(127,212,245,.65);box-shadow:0 22px 44px -26px rgba(79,184,232,.95)} .card:hover .thumb img{transform:scale(1.06)} .thumb img{transition:transform .45s cubic-bezier(.2,.7,.2,1)} .nav{background:rgba(3,7,12,.9);border-top:1px solid rgba(120,190,225,.22);box-shadow:0 -18px 40px -30px rgba(0,0,0,.9)} .nav div{transition:color .2s ease,transform .2s ease} .nav div.on{color:#bfe9ff} .nav div.on svg{stroke:#5ec8f5;filter:drop-shadow(0 0 10px rgba(94,200,245,.85))} .page{background:radial-gradient(900px 500px at 50% -10%,rgba(79,184,232,.16),transparent 60%),#03070c} ::-webkit-scrollbar{width:8px;height:8px} ::-webkit-scrollbar-thumb{background:rgba(120,190,225,.35);border-radius:99px} ::-webkit-scrollbar-track{background:transparent} @media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}/* ===== LOGO GLOW FIX ===== */ .brand{position:relative;overflow:visible} .brand::before{content:'';position:absolute;left:-20px;top:-18px;width:210px;height:calc(100% + 36px);background:radial-gradient(50% 50% at 38% 50%,rgba(79,184,232,.55),transparent 72%);filter:none;pointer-events:none;animation:rjpHalo 3.6s ease-in-out infinite} .brand img,.brand .fb{position:relative;z-index:1} .logoGif{animation:rjpLogoPulse 3.6s ease-in-out infinite} @keyframes rjpLogoPulse{0%,100%{filter:drop-shadow(0 0 8px rgba(127,212,245,.65)) drop-shadow(0 0 20px rgba(79,184,232,.4))}50%{filter:drop-shadow(0 0 15px rgba(127,212,245,1)) drop-shadow(0 0 34px rgba(79,184,232,.75))}} @keyframes rjpHalo{0%,100%{opacity:.5}50%{opacity:1}} .brand .fb b{filter:drop-shadow(0 0 14px rgba(79,184,232,.75))}/* ===== FIX LAYOUT & RTP BUTTON ===== */ .brand{overflow:hidden!important;position:relative!important;height:46px!important;display:flex!important;align-items:center!important} .logoGif{height:46px!important;width:auto!important;max-width:100%!important;object-fit:contain!important;animation:rjpLogoPulse 3.6s ease-in-out infinite!important} .brand::before{display:none!important} #btnRtp{position:absolute!important;top:12px!important;right:12px!important;left:auto!important;margin:0!important;transform:none!important;width:auto!important;height:auto!important;min-width:0!important;padding:6px 12px!important;border-radius:999px!important;display:inline-flex!important;align-items:center!important;gap:6px!important;background:linear-gradient(160deg,rgba(10,28,40,.95),rgba(4,13,20,.95))!important;border:1px solid rgba(127,212,245,.6)!important;box-shadow:0 0 15px rgba(79,184,232,.3)!important;cursor:pointer!important;animation:none!important}#btnRtp{display:inline-flex!important;align-items:center!important;justify-content:center!important;padding:9px 16px!important;border-radius:12px!important;border:1px solid rgba(191,233,255,.55)!important;background:linear-gradient(135deg,rgba(12,74,110,.95),rgba(2,10,17,.95))!important;color:#eaf6ff!important;font-size:11px!important;font-weight:900!important;letter-spacing:1.2px!important;box-shadow:0 0 16px rgba(34,211,238,.5)!important;cursor:pointer!important;z-index:6!important;text-transform:uppercase!important;white-space:nowrap!important}#btnRtp:active{transform:scale(.95)!important} #btnRtp b{font-size:11px!important;color:#fff!important;margin:0!important;line-height:1!important;letter-spacing:1px!important} #btnRtp span{font-size:8px!important;color:#7fd4f5!important;margin:0!important;line-height:1!important;letter-spacing:1.2px!important} #btnRtp svg{width:14px!important;height:14px!important;fill:#bfe9ff!important;margin:0!important} .inside{position:relative!important} .inside h2{padding-right:110px!important}/* ===== SPINNING RING + LOGO NAME ===== */ .brand{display:flex!important;align-items:center!important;gap:9px!important;overflow:visible!important;height:auto!important;min-height:50px!important;padding:0!important;background:none!important;position:relative!important} .brand::before{display:none!important} .logoGif{width:46px!important;height:46px!important;border-radius:50%!important;object-fit:contain!important;background:radial-gradient(circle at 50% 45%,#0d2b3d,#040d15)!important;padding:5px!important;box-sizing:border-box!important;position:relative!important;z-index:2!important;filter:drop-shadow(0 0 10px rgba(79,184,232,.55))!important;animation:none!important} .brand::after{content:''!important;position:absolute!important;left:-3px!important;top:50%!important;width:52px!important;height:52px!important;margin-top:-26px!important;border-radius:50%!important;background:conic-gradient(from 0deg,rgba(127,212,245,0) 0deg,rgba(127,212,245,1) 70deg,rgba(79,184,232,.08) 150deg,rgba(191,233,255,.95) 250deg,rgba(79,184,232,0) 360deg)!important;-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 2.5px),#000 calc(100% - 2px))!important;mask:radial-gradient(farthest-side,transparent calc(100% - 2.5px),#000 calc(100% - 2px))!important;animation:rjpRing 3.2s linear infinite!important;pointer-events:none!important;z-index:1!important;filter:drop-shadow(0 0 5px rgba(127,212,245,.85))!important} @keyframes rjpRing{to{transform:rotate(360deg)}} .brand .fb{display:flex!important;flex-direction:column!important;justify-content:center!important;line-height:1.05!important;min-width:0!important;overflow:hidden!important} .brand .fb b{font-size:14px!important;font-weight:900!important;letter-spacing:.4px!important;background:linear-gradient(100deg,#fff,#bfe9ff 40%,#4fb8e8 70%,#fff)!important;background-size:200% 100%!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important;animation:rjpShine 6s linear infinite!important;white-space:nowrap!important;filter:none!important} .brand .fb i{font-size:7.5px!important;font-style:normal!important;letter-spacing:2px!important;color:#7fd4f5!important;opacity:.85!important;white-space:nowrap!important;margin-top:3px!important}/* ===== PASARAN TOGEL BEAM ===== */ .tgcard{position:relative!important;overflow:hidden!important;border-radius:14px!important;background:#061521!important;border:0!important;isolation:isolate!important;box-shadow:0 0 16px -6px rgba(79,184,232,.65),0 8px 20px -12px rgba(0,0,0,.95)!important;transition:transform .2s ease,box-shadow .25s ease!important} .tgcard::before{content:''!important;position:absolute!important;inset:-60%!important;background:conic-gradient(from 0deg,rgba(127,212,245,0) 0deg,rgba(127,212,245,.05) 25deg,#7fd4f5 95deg,rgba(79,184,232,.12) 165deg,#bfe9ff 245deg,rgba(79,184,232,0) 325deg)!important;animation:tgBeam 3.4s linear infinite!important;z-index:-1!important} .tgcard::after{content:''!important;position:absolute!important;inset:1.5px!important;border-radius:12.5px!important;background:linear-gradient(160deg,#0c2434,#050d15)!important;z-index:-1!important} @keyframes tgBeam{to{transform:rotate(360deg)}} .tgcard>*{position:relative!important;z-index:2!important} .tgcard:hover{transform:translateY(-2px)!important;box-shadow:0 0 22px -4px rgba(127,212,245,.9),0 10px 24px -12px rgba(0,0,0,.95)!important} .tgcard:hover::before{animation-duration:1.5s!important} .tgpas{text-shadow:0 0 10px rgba(127,212,245,.45)!important} .tgper{box-shadow:0 0 10px rgba(79,184,232,.55)!important}/* ===== CHROME ORB + LIGHTNING ===== */ .cta button{height:56px!important;border-radius:16px!important;position:relative!important;overflow:hidden!important;font-size:14px!important;letter-spacing:1.6px!important} .cta .in{padding-left:60px!important} .cta .up{padding-right:60px!important} .cta .orb{width:46px!important;height:46px!important;top:50%!important;overflow:hidden!important;border:2px solid rgba(255,255,255,.92)!important;background:radial-gradient(circle at 32% 24%,#ffffff 0%,#f7fcff 28%,#e2f0f9 52%,#bcd8e9 76%,#8fb3c9 100%)!important;animation:orbChrome 2.6s ease-in-out infinite!important;z-index:3!important} .cta .in .orb{left:5px!important} .cta .up .orb{right:5px!important} @keyframes orbChrome{0%,100%{transform:translateY(-50%) scale(1);box-shadow:0 0 16px rgba(150,220,255,.8),0 0 30px rgba(79,184,232,.4),inset 0 -6px 10px rgba(90,130,155,.35),inset 0 4px 8px rgba(255,255,255,.95)}50%{transform:translateY(-50%) scale(1.07);box-shadow:0 0 26px rgba(190,235,255,1),0 0 48px rgba(79,184,232,.7),inset 0 -6px 10px rgba(90,130,155,.35),inset 0 4px 8px rgba(255,255,255,.95)}} .cta .orb::before{content:''!important;position:absolute!important;inset:0!important;border-radius:50%!important;background:linear-gradient(120deg,transparent 34%,rgba(255,255,255,.95) 47%,transparent 60%)!important;animation:orbSheen 2.8s linear infinite!important} @keyframes orbSheen{0%{transform:translateX(-120%)}60%{transform:translateX(120%)}100%{transform:translateX(120%)}} .cta .orb::after{content:''!important;position:absolute!important;left:50%!important;top:50%!important;width:15px!important;height:22px!important;margin:-11px 0 0 -7.5px!important;background:linear-gradient(160deg,#ffffff,#cfe4f2 45%,#7fa3ba)!important;clip-path:polygon(58% 0,20% 56%,46% 56%,36% 100%,80% 42%,52% 42%)!important;filter:drop-shadow(0 0 4px rgba(120,200,240,.95))!important;z-index:2!important} .cta .in{background:linear-gradient(160deg,#ffffff,#f4fbff 38%,#dcecf7 70%,#c2dcea)!important;box-shadow:0 0 24px rgba(200,240,255,.45),inset 0 1px 0 rgba(255,255,255,.9)!important} .cta .up{background:linear-gradient(160deg,#a9e2f7,#5cc0ea 50%,#3a9fcc)!important;box-shadow:0 0 24px rgba(79,184,232,.5),inset 0 1px 0 rgba(255,255,255,.55)!important}/* ===== ORB: back to original look, just bigger ===== */ .cta button{height:46px!important;border-radius:14px!important;font-size:15px!important;letter-spacing:1px!important} .cta .in{padding-left:24px!important;background:linear-gradient(160deg,#ffffff,#f2fbff 40%,#cfe6f2)!important;box-shadow:0 0 22px rgba(200,240,255,.35)!important} .cta .up{padding-right:24px!important;background:linear-gradient(160deg,#8fd4ee,#4fb8e8 55%,#3a9fcc)!important;box-shadow:0 0 22px rgba(79,184,232,.35)!important} .cta .orb{width:52px!important;height:52px!important;overflow:visible!important;border:1.5px solid rgba(130,205,245,.95)!important;background:radial-gradient(circle at 34% 28%,#ffffff 0%,#f4faff 42%,#d9ecf9 72%,#bcdcef 100%)!important;animation:orbFloat 2.6s ease-in-out infinite!important;z-index:1!important} .cta .in .orb{left:-5px!important} .cta .up .orb{right:-5px!important} .cta .orb::before{display:none!important} .cta .orb::after{display:none!important}/* ===== BIG END ORB (reference style) ===== */ .cta{overflow:visible!important} .cta button{overflow:visible!important;border-radius:999px!important;height:46px!important;position:relative!important;font-size:15px!important;letter-spacing:1px!important} .cta button::after{display:none!important} .cta .in{padding-left:36px!important;background:linear-gradient(160deg,#ffffff,#f2fbff 40%,#cfe6f2)!important;box-shadow:0 0 22px rgba(200,240,255,.35)!important} .cta .up{padding-right:36px!important;background:linear-gradient(160deg,#8fd4ee,#4fb8e8 55%,#3a9fcc)!important;box-shadow:0 0 22px rgba(79,184,232,.35)!important} .cta .orb{width:64px!important;height:64px!important;overflow:visible!important;border:3px solid #ffffff!important;background:radial-gradient(circle at 34% 28%,#ffffff 0%,#f4faff 42%,#d9ecf9 72%,#bcdcef 100%)!important;animation:orbBig 2.6s ease-in-out infinite!important;z-index:3!important} .cta .in .orb{left:-10px!important;right:auto!important} .cta .up .orb{right:-10px!important;left:auto!important} .cta .orb::before{display:none!important} .cta .orb::after{display:none!important} @keyframes orbBig{0%,100%{transform:translateY(-50%) scale(1);box-shadow:0 0 0 1px rgba(130,205,245,.9),0 0 18px rgba(90,190,240,.75),inset 0 -4px 8px rgba(120,170,200,.35)}50%{transform:translateY(-50%) scale(1.05);box-shadow:0 0 0 1px rgba(160,220,250,1),0 0 30px rgba(90,190,240,1),inset 0 -4px 8px rgba(120,170,200,.35)}}/* ===== BIG END ORB (reference style) ===== */ .cta{overflow:visible!important} .cta button{overflow:visible!important;border-radius:999px!important;height:46px!important;position:relative!important;font-size:15px!important;letter-spacing:1px!important} .cta button::after{display:none!important} .cta .in{padding-left:36px!important;background:linear-gradient(160deg,#ffffff,#f2fbff 40%,#cfe6f2)!important;box-shadow:0 0 22px rgba(200,240,255,.35)!important} .cta .up{padding-right:36px!important;background:linear-gradient(160deg,#8fd4ee,#4fb8e8 55%,#3a9fcc)!important;box-shadow:0 0 22px rgba(79,184,232,.35)!important} .cta .orb{width:64px!important;height:64px!important;overflow:visible!important;border:3px solid #ffffff!important;background:radial-gradient(circle at 34% 28%,#ffffff 0%,#f4faff 42%,#d9ecf9 72%,#bcdcef 100%)!important;animation:orbBig 2.6s ease-in-out infinite!important;z-index:3!important} .cta .in .orb{left:-10px!important;right:auto!important} .cta .up .orb{right:-10px!important;left:auto!important} .cta .orb::before{display:none!important} .cta .orb::after{display:none!important} @keyframes orbBig{0%,100%{transform:translateY(-50%) scale(1);box-shadow:0 0 0 1px rgba(130,205,245,.9),0 0 18px rgba(90,190,240,.75),inset 0 -4px 8px rgba(120,170,200,.35)}50%{transform:translateY(-50%) scale(1.05);box-shadow:0 0 0 1px rgba(160,220,250,1),0 0 30px rgba(90,190,240,1),inset 0 -4px 8px rgba(120,170,200,.35)}}/* ===== SMALLER ORB + BAR ===== */ .cta button{height:40px!important;border-radius:999px!important;font-size:13px!important;letter-spacing:.8px!important} .cta .in{padding-left:32px!important} .cta .up{padding-right:32px!important} .cta .orb{width:54px!important;height:54px!important;border:2.5px solid #ffffff!important} .cta .in .orb{left:-8px!important} .cta .up .orb{right:-8px!important}/* ===== SMALLER ORB ONLY ===== */ .cta .orb{width:46px!important;height:46px!important;border:2px solid #ffffff!important} .cta .in .orb{left:-6px!important} .cta .up .orb{right:-6px!important}/* ===== WHITE SILVER CHROME ===== */ .cta .in,.cta .up{background:linear-gradient(180deg,#ffffff 0%,#e6f0f7 16%,#ffffff 30%,#c6d8e4 48%,#f2f9fd 64%,#ffffff 80%,#b3c9d8 100%)!important;color:#0a1a24!important;border:1px solid rgba(255,255,255,.95)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,1),inset 0 -3px 7px rgba(85,115,135,.35),0 6px 16px -8px rgba(0,0,0,.75)!important;text-shadow:0 1px 0 rgba(255,255,255,.85)!important} .cta .orb{background:radial-gradient(circle at 32% 22%,#ffffff 0%,#f7fcff 20%,#dde9f1 38%,#ffffff 50%,#c0d4e1 66%,#eef7fc 80%,#9db4c3 100%)!important;border:2px solid #ffffff!important;animation:orbChrome2 2.6s ease-in-out infinite!important} @keyframes orbChrome2{0%,100%{transform:translateY(-50%) scale(1);box-shadow:0 0 0 1px rgba(150,190,210,.85),0 0 14px rgba(120,200,240,.65),inset 0 -4px 8px rgba(80,110,130,.4),inset 0 3px 6px rgba(255,255,255,1)}50%{transform:translateY(-50%) scale(1.04);box-shadow:0 0 0 1px rgba(180,215,235,1),0 0 24px rgba(120,200,240,.95),inset 0 -4px 8px rgba(80,110,130,.4),inset 0 3px 6px rgba(255,255,255,1)}}
.tgstrip{margin:0 0 2px;pointer-events:none;user-select:none;-webkit-user-select:none}.tgstrip .tgh{display:flex;align-items:center;gap:8px;margin-bottom:6px}.tgstrip .tgd{width:8px;height:8px;border-radius:50%;background:#7fd4f5;animation:tgPulse 1.6s infinite}.tgstrip .tgh b{font-size:12px;font-weight:900;letter-spacing:1.4px;color:#fff}.tgstrip .tgt{margin-left:auto;font-size:9px;font-weight:900;letter-spacing:1px;color:#0a1a26;background:linear-gradient(90deg,#7fd4f5,#d9f4ff);border-radius:6px;padding:3px 7px}.tgwrap{overflow:hidden;scrollbar-width:none;-ms-overflow-style:none}.tgwrap::-webkit-scrollbar{display:none}.tgtrack{display:flex;gap:9px;width:max-content;animation:tgRun 46s linear infinite}@keyframes tgRun{from{transform:translateX(0)}to{transform:translateX(-50%)}}.tgcard{flex:0 0 auto;width:98px;border:1px solid rgba(127,212,245,.45);border-radius:11px;background:linear-gradient(160deg,#123048,#061521);padding:9px 6px;text-align:center;box-shadow:0 0 10px rgba(127,212,245,.18),inset 0 1px 0 rgba(255,255,255,.08)}.tgcard .tgpas{font-size:10.5px;font-weight:900;letter-spacing:.6px;color:#fff;text-shadow:0 0 8px rgba(127,212,245,.55);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tgcard .tgres{font-size:13px;font-weight:900;color:#fff;letter-spacing:1px;margin-top:3px}.tgcard .tgper{font-size:7.5px;font-weight:800;color:#7fd4f5;letter-spacing:1px;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}@keyframes rjpGlow{0%,100%{box-shadow:0 0 8px rgba(127,212,245,.35)}50%{box-shadow:0 0 22px rgba(127,212,245,.9)}}.badge{animation:rjpGlow 2.6s ease-in-out infinite}.tgcard{animation:rjpGlow 3.2s ease-in-out infinite}.brand{position:relative;border-radius:50%;padding:2px}.brand::before{content:'';position:absolute;inset:-4px;border-radius:50%;background:conic-gradient(from 0deg,#7fd4f5,#ffffff,#4fb8e8,#7fd4f5);animation:rjpSpin 3s linear infinite;filter:none;z-index:0}.brand::after{content:'';position:absolute;inset:0;border-radius:50%;background:#061521;z-index:1}.brand>*{position:relative;z-index:2}@keyframes rjpSpin{to{transform:rotate(360deg)}}@keyframes tgPulse{0%{box-shadow:0 0 0 0 rgba(127,212,245,.7)}70%{box-shadow:0 0 0 9px rgba(127,212,245,0)}100%{box-shadow:0 0 0 0 rgba(127,212,245,0)}}
.editor{position:relative}.rtpbadge{position:relative;width:64px;height:64px;flex-shrink:0;margin-left:auto;margin-top:-40px;align-self:flex-start;padding:0;border:0;border-radius:50%;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 28%,#a8e8ff,#4fb8e8 48%,#1c7aa8 100%);box-shadow:0 0 0 2px rgba(191,233,255,.5),0 0 12px rgba(79,184,232,.85),0 0 26px rgba(79,184,232,.55),0 0 46px rgba(79,184,232,.3),inset 0 2px 6px rgba(255,255,255,.6),inset 0 -7px 14px rgba(0,0,0,.35);animation:rtpGlow 2.2s ease-in-out infinite;transition:transform .15s ease;-webkit-tap-highlight-color:transparent}.rtpbadge b{font-size:15px;font-weight:900;line-height:1;letter-spacing:.5px;color:#fff;text-shadow:0 1px 3px rgba(0,25,45,.65)}.rtpbadge .lbl{font-size:8px;font-weight:900;letter-spacing:2px;line-height:1;margin-top:3px;color:#eaf9ff;text-shadow:0 1px 3px rgba(0,25,45,.65)}.rtpbadge:hover{transform:translateY(-2px)}.rtpbadge:active{transform:scale(.94)}@keyframes rtpGlow{0%,100%{box-shadow:0 0 0 2px rgba(191,233,255,.45),0 0 10px rgba(79,184,232,.7),0 0 22px rgba(79,184,232,.45),0 0 38px rgba(79,184,232,.22),inset 0 2px 6px rgba(255,255,255,.6),inset 0 -7px 14px rgba(0,0,0,.35)}50%{box-shadow:0 0 0 2px rgba(220,245,255,.85),0 0 18px rgba(127,212,245,1),0 0 40px rgba(79,184,232,.85),0 0 70px rgba(79,184,232,.5),inset 0 2px 6px rgba(255,255,255,.7),inset 0 -7px 14px rgba(0,0,0,.35)}}
#cats{display:flex;gap:8px;align-items:stretch;padding:2px 2px 8px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;-ms-overflow-style:none;scroll-behavior:auto}#cats::-webkit-scrollbar{display:none}#providers{display:flex;gap:10px;overflow-x:auto;overflow-y:hidden;padding:10px 2px 6px;scrollbar-width:none;-ms-overflow-style:none}#providers::-webkit-scrollbar{display:none}#providers .pcard{flex:0 0 auto;width:104px;min-width:104px;max-width:104px}

.nav{overflow-x:auto;overflow-y:hidden;scrollbar-width:none;-ms-overflow-style:none}
.nav::-webkit-scrollbar{display:none}
.nav>div{flex:0 0 auto;min-width:62px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;padding:7px 2px;position:relative;transition:transform .2s ease,filter .25s ease}
.nav>div svg{width:21px;height:21px;filter:drop-shadow(0 0 4px rgba(255,255,255,.4))}
.nav>div .nlbl{font-size:9px;font-weight:800;letter-spacing:.7px;color:#9fb6c4;line-height:1;white-space:nowrap}
.nav>div.on .nlbl{color:#ffffff}
.nav>div.on svg{filter:drop-shadow(0 0 5px rgba(255,255,255,.95)) drop-shadow(0 0 12px rgba(191,233,255,.8))}
.nav>div.on:after{content:'';position:absolute;bottom:1px;left:50%;transform:translateX(-50%);width:24px;height:2px;border-radius:2px;background:linear-gradient(90deg,rgba(255,255,255,0),#ffffff,#bfe9ff,rgba(255,255,255,0))}
.nav>div:active{transform:scale(.93)}.nav{position:fixed;left:0;right:0;bottom:0;display:flex;justify-content:space-around;align-items:center;height:76px;background:linear-gradient(180deg,#0b1626 0%,#050911 100%);border-top:1px solid rgba(34,211,238,.45);box-shadow:0 -6px 25px rgba(34,211,238,.2),inset 0 1px 12px rgba(34,211,238,.2);padding:8px 6px calc(10px + env(safe-area-inset-bottom,0px));z-index:40;overflow:visible}.nav>div{position:relative;flex:1 1 0;min-width:0;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:0;cursor:pointer;color:#94a3b8;-webkit-tap-highlight-color:transparent;transition:transform .25s ease}.nav>div svg{width:44px;height:32px;padding:4px 10px;box-sizing:border-box;border-radius:16px;border:1px solid transparent;stroke:#93c5fd;fill:rgba(34,211,238,.15);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;transition:all .25s ease;filter:none;margin:0;display:block}.nav>div .nlbl{font-size:10px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;color:#94a3b8;line-height:1;white-space:nowrap;transition:all .25s ease}.nav>div.on svg{background:radial-gradient(circle at top,rgba(125,211,252,.35),rgba(14,116,144,.25));border:1px solid rgba(186,230,253,.65);box-shadow:0 0 15px rgba(34,211,238,.55),inset 0 0 8px rgba(255,255,255,.3);stroke:#ffffff;fill:rgba(125,211,252,.55);filter:drop-shadow(0 0 6px #38bdf8)}.nav>div.on .nlbl{color:#ffffff;text-shadow:0 0 10px rgba(34,211,238,.9)}.nav>div.on:after{content:'';position:absolute;bottom:-6px;left:50%;transform:translateX(-50%);width:40px;height:3.5px;border-radius:4px 4px 0 0;background:linear-gradient(90deg,#0284c7,#e0f2fe,#0284c7);box-shadow:0 0 12px #38bdf8}.nav>div:active{transform:scale(.94)}.nav{position:fixed;left:0;right:0;bottom:0;display:flex;justify-content:space-around;align-items:center;height:76px;background:linear-gradient(180deg,#0b1626 0%,#050911 100%);border-top:1px solid rgba(34,211,238,.45);box-shadow:0 -6px 25px rgba(34,211,238,.2),inset 0 1px 12px rgba(34,211,238,.2);padding:8px 6px calc(10px + env(safe-area-inset-bottom,0px));z-index:40;overflow:visible}.nav>div{position:relative;flex:1 1 0;min-width:0;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:pointer;color:#94a3b8;-webkit-tap-highlight-color:transparent;transition:transform .25s ease}.nav>div svg{width:48px;height:32px;padding:4px 12px;box-sizing:border-box;border-radius:16px;border:1px solid transparent;stroke:#93c5fd;fill:rgba(34,211,238,.15);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;transition:all .25s ease;margin:0;display:block}.nav>div .nlbl{font-size:10px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;color:#94a3b8;line-height:1;white-space:nowrap;transition:all .25s ease}.nav>div.on svg{background:radial-gradient(circle at top,rgba(125,211,252,.35),rgba(14,116,144,.25));border:1px solid rgba(186,230,253,.65);box-shadow:0 0 15px rgba(34,211,238,.55),inset 0 0 8px rgba(255,255,255,.3);stroke:#fff;fill:rgba(125,211,252,.55);filter:drop-shadow(0 0 6px #38bdf8)}.nav>div.on .nlbl{color:#fff;text-shadow:0 0 10px rgba(34,211,238,.9)}.nav>div.on:after{content:'';position:absolute;bottom:-6px;left:50%;transform:translateX(-50%);width:40px;height:3.5px;border-radius:4px 4px 0 0;background:linear-gradient(90deg,#0284c7,#e0f2fe,#0284c7);box-shadow:0 0 12px #38bdf8}.nav>div:active{transform:scale(.94)}.nav>div.center-btn{justify-content:flex-end}.nav>div.center-btn:before{content:'';position:absolute;top:-26px;left:50%;transform:translateX(-50%);width:58px;height:58px;border-radius:50%;background:radial-gradient(circle at 30% 25%,#e0f2fe 0%,#38bdf8 45%,#0369a1 100%);border:2px solid #fff;box-shadow:0 0 20px rgba(34,211,238,.8),0 6px 15px rgba(0,0,0,.7),inset 0 2px 8px rgba(255,255,255,.8);z-index:1}.nav>div.center-btn svg{position:absolute;top:-11px;left:50%;transform:translateX(-50%);width:28px;height:28px;padding:0;border:0;background:none;box-shadow:none;stroke:#fff;fill:rgba(255,255,255,.25);stroke-width:2;filter:drop-shadow(0 2px 4px rgba(3,105,161,.8));z-index:2}.nav>div.center-btn .nlbl{color:#e0f2fe;margin-bottom:0}.nav>div.center-btn.on:before{transform:translateX(-50%) translateY(-3px) scale(1.05);box-shadow:0 0 28px #22D3EE,0 0 40px rgba(34,211,238,.7),inset 0 2px 10px #fff}.nav>div.center-btn.on:after{display:none}
.promo{margin:0 0 14px}
.promo .pc{position:relative;border:1px solid rgba(191,233,255,.28);border-radius:14px;padding:12px 14px;margin-bottom:10px;background:linear-gradient(135deg,rgba(10,59,85,.85),rgba(2,10,17,.9));box-shadow:0 6px 18px rgba(0,0,0,.35)}
.promo .pt{display:inline-block;font-size:9px;font-weight:900;letter-spacing:1.2px;color:#0a1a26;background:linear-gradient(90deg,#7fd4f5,#d9f4ff);border-radius:6px;padding:3px 7px;margin-bottom:7px}
.promo .ph{font-size:15px;font-weight:900;color:#ffffff;margin:0 0 4px}
.promo .pd{font-size:12px;line-height:1.5;color:#bfe9ff;margin:0}
.promo .pn{font-size:11px;color:#8fa8b6;margin-top:6px}



button,.submit,.cta button,.btn-row button{position:relative;overflow:visible}
button::before,.submit::before{content:'';position:absolute;inset:-4px;border-radius:inherit;z-index:-1;pointer-events:none;background:radial-gradient(60% 60% at 50% 50%,rgba(255,255,255,.55),rgba(191,233,255,.6) 45%,rgba(76,195,255,.4) 68%,rgba(0,0,0,0) 82%);filter:blur(8px);opacity:.45;animation:rjpPulse 3s ease-in-out infinite}
button::after,.submit::after{content:'';position:absolute;inset:-2px;border-radius:inherit;padding:2px;pointer-events:none;background:linear-gradient(115deg,#ffffff,#bfe9ff 22%,#4cc3ff 45%,#ffffff 68%,#bfe9ff 88%,#ffffff);background-size:300% 300%;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude;animation:rjpFlow 4.5s linear infinite;opacity:.9}
@keyframes rjpPulse{0%,100%{opacity:.35;transform:scale(.985)}50%{opacity:.95;transform:scale(1.045)}}
@keyframes rjpFlow{0%{background-position:0% 50%}100%{background-position:300% 50%}}
.hero,.hero-art{position:relative;overflow:hidden}
.hero-art{border-radius:inherit;box-shadow:0 0 0 1px rgba(255,255,255,.2),0 0 26px rgba(191,233,255,.4),inset 0 0 34px rgba(191,233,255,.14)}
.hero::after,.hero-art::after{content:'';position:absolute;top:-60%;left:-60%;width:55%;height:220%;pointer-events:none;transform:rotate(14deg);background:linear-gradient(100deg,rgba(255,255,255,0),rgba(255,255,255,.38),rgba(191,233,255,.2),rgba(255,255,255,0));mix-blend-mode:screen;animation:rjpSweep 5.5s ease-in-out infinite}
@keyframes rjpSweep{0%{left:-60%}55%{left:125%}100%{left:125%}}
.nav>div.on::before{content:'';position:absolute;inset:-2px;border-radius:12px;pointer-events:none;background:radial-gradient(60% 60% at 50% 40%,rgba(191,233,255,.55),rgba(0,0,0,0) 72%);filter:none;animation:rjpPulse 3s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){button::before,button::after,.submit::before,.submit::after,.hero::after,.hero-art::after,.nav>div.on::before{animation:none}}


.promo .pc{cursor:pointer;transition:box-shadow .25s ease,border-color .25s ease,transform .2s ease}
.promo .pc:active{transform:scale(.985)}
.promo .pc.on{border-color:rgba(255,255,255,.85);box-shadow:0 0 0 1px rgba(255,255,255,.6),0 0 24px rgba(191,233,255,.7),0 0 46px rgba(76,195,255,.45)}


.shell{position:relative}
.shell::before{content:'';position:absolute;inset:0;border-radius:inherit;padding:2px;pointer-events:none;z-index:4;background:linear-gradient(115deg,#ffffff,#bfe9ff 22%,#4cc3ff 45%,#ffffff 68%,#bfe9ff 88%,#ffffff);background-size:300% 300%;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude;animation:rjpShellRing 4.5s linear infinite}
@keyframes rjpShellRing{0%{background-position:0% 50%}100%{background-position:300% 50%}}
.shell .divider,.editor .divider,.divider{height:1px;border:0;position:relative;top:-8px;background:linear-gradient(90deg,rgba(255,255,255,0),#bfe9ff,#4cc3ff,#bfe9ff,rgba(255,255,255,0));background-size:300% 100%;animation:rjpShellRing 4.5s linear infinite}
@media (prefers-reduced-motion:reduce){.shell::before,.divider{animation:none}}


.pcard{position:relative}
.pcard::before{content:'';position:absolute;inset:0;border-radius:inherit;padding:1.5px;pointer-events:none;z-index:3;background:linear-gradient(115deg,#ffffff,#bfe9ff 22%,#4cc3ff 45%,#ffffff 68%,#bfe9ff 88%,#ffffff);background-size:300% 300%;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude;animation:rjpCardRing 4.5s linear infinite}
@keyframes rjpCardRing{0%{background-position:0% 50%}100%{background-position:300% 50%}}
.pcard.on{border-color:rgba(255,255,255,.85);box-shadow:0 0 20px rgba(191,233,255,.55),0 0 42px rgba(76,195,255,.3)}
@media (prefers-reduced-motion:reduce){.pcard::before{animation:none}}


.rjpNoop{}


#providers{overflow-x:auto;overflow-y:hidden;scrollbar-width:none;-ms-overflow-style:none;scroll-behavior:auto}
#providers::-webkit-scrollbar{display:none}


#providers{display:flex;gap:8px;align-items:stretch;padding:2px 2px 8px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;-ms-overflow-style:none;scroll-behavior:auto}
#providers::-webkit-scrollbar{display:none}
#providers .pcard{flex:0 0 calc((100% - 24px)/4);min-width:calc((100% - 24px)/4);max-width:calc((100% - 24px)/4);box-sizing:border-box;padding:8px 5px;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:4px;text-align:center}
#providers .pcard .ic{width:36px;height:24px;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:9px;font-weight:900;letter-spacing:.5px;background:rgba(255,255,255,.08);border:1px solid rgba(191,233,255,.35);color:#bfe9ff}
#providers .pcard .nm{font-size:10px;font-weight:800;letter-spacing:.2px;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
#providers .pcard .st{font-size:8px;font-weight:700;letter-spacing:.4px;opacity:.65}


.lc-card{position:relative;border:1px solid rgba(191,233,255,.3);border-radius:16px;padding:18px;background:linear-gradient(150deg,rgba(10,59,85,.9),rgba(2,10,17,.95));box-shadow:0 0 24px rgba(76,195,255,.18)}
.lc-top{display:flex;align-items:center;gap:8px;margin-bottom:10px}
.lc-dot{width:9px;height:9px;border-radius:50%;background:#5a6b78;display:inline-block}
.lc-dot.on{background:#7dffb0;box-shadow:0 0 10px #7dffb0;animation:lcPulse 1.8s ease-in-out infinite}
@keyframes lcPulse{0%,100%{opacity:1}50%{opacity:.35}}
.lc-state{font-size:10px;font-weight:900;letter-spacing:1.4px;color:#bfe9ff}
.lc-title{font-size:20px;font-weight:900;color:#fff;margin-bottom:6px}
.lc-hours{font-size:12px;color:#9fb6c4;margin-bottom:14px}
.lc-go{width:100%;height:50px;border:none;border-radius:14px;font-size:15px;font-weight:900;letter-spacing:.6px;color:#04121c;background:linear-gradient(115deg,#ffffff,#bfe9ff 45%,#4cc3ff);cursor:pointer;box-shadow:0 0 22px rgba(191,233,255,.45)}
.lc-go:active{transform:scale(.98)}
.lc-note{font-size:12px;line-height:1.5;color:#8fa8b6;margin-top:12px}

#btnRtp{position:absolute!important;top:-18px!important;right:0!important;left:auto!important;margin:0!important;width:66px!important;height:66px!important;min-width:0!important;max-width:none!important;padding:0!important;border-radius:50%!important;border:1px solid rgba(127,212,245,.5)!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;background:linear-gradient(160deg,#2f9ecb,#0b4a6b)!important;box-shadow:none!important;animation:none!important;transform:none!important;cursor:pointer!important;z-index:7!important;overflow:hidden!important;line-height:0!important}#btnRtp img{width:100%!important;height:100%!important;object-fit:cover!important;border-radius:50%!important;display:block!important}#btnRtp b{font-size:15px!important;font-weight:900!important;color:#fff!important;margin:0!important;line-height:1!important;letter-spacing:.5px!important;text-shadow:0 1px 3px rgba(0,25,45,.65)!important}#btnRtp span{font-size:8px!important;font-weight:900!important;color:#eaf9ff!important;margin:3px 0 0!important;line-height:1!important;letter-spacing:2px!important;text-shadow:0 1px 3px rgba(0,25,45,.65)!important}#btnRtp:active{transform:scale(.94)!important}.pcard .ic svg{width:24px;height:24px;fill:none;stroke:#7fd4f5;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;display:block}.pcard.on .ic svg,.pcard:hover .ic svg{stroke:#bfe9ff}
.nav>div.center-btn .cnimg{position:absolute;top:-26px;left:50%;transform:translateX(-50%);width:58px;height:58px;border-radius:50%;object-fit:cover;z-index:2;border:2px solid #fff;box-shadow:0 0 20px rgba(34,211,238,.8),0 6px 15px rgba(0,0,0,.7);pointer-events:none;display:block}
.hero-slider{position:relative;margin:20px 12px 12px;border-radius:20px;overflow:hidden;touch-action:pan-y}.hero-track{display:flex;transition:transform .55s cubic-bezier(.22,.61,.36,1);will-change:transform}.hero-track>.hero-art{flex:0 0 100%;width:100%;margin:0!important;border-radius:0!important;aspect-ratio:16/10;box-shadow:none!important;background:#08131d;display:flex;align-items:center;justify-content:center;overflow:hidden}.hero-track>.hero-art img{width:100%;height:100%;object-fit:contain;display:block}.hero-slider.drag .hero-track{transition:none}.hero-slider .hero-art::after{animation:none}
html,body{background:#000!important}.shell{background:#000!important}
:root{--gold:#dfe4ea;--gold2:#9aa4b0;--blue:#b9c2cc;--cyan:#f2f5f8;--muted:#9aa0a8;--line:rgba(200,210,222,.22)}html,body{background:linear-gradient(180deg,rgba(3,7,12,.22),rgba(3,7,12,.62)),url(https://cdn.imagetourls.com/uploads/tyImg/1eH02llGw.png) center center/cover no-repeat fixed,#05070C!important;background-attachment:fixed!important;background-size:cover!important;background-position:center center!important;background-repeat:no-repeat!important}.shell{background:linear-gradient(180deg,#0d0e10 0%,#070708 55%,#05070C 100%)!important;border:1px solid rgba(200,210,222,.18)!important;box-shadow:0 26px 70px rgba(0,0,0,.85),inset 0 1px 0 rgba(238,241,245,.09)!important}.card{background:linear-gradient(160deg,#141518,#08080a)!important;border:1px solid rgba(200,210,222,.14)!important}.divider{background:linear-gradient(90deg,transparent,rgba(223,228,234,.45),transparent)!important}.dots i{background:#33373c!important}.dots i.on{background:linear-gradient(90deg,#eef1f5,#9aa4b0)!important}.hero-art{background:radial-gradient(circle at 25% 45%,rgba(223,228,234,.18),transparent 46%),radial-gradient(circle at 72% 38%,rgba(242,245,248,.12),transparent 48%),#0a0a0b!important}#jpPop{background:radial-gradient(circle at 50% 40%,rgba(90,100,115,.45),rgba(3,3,4,.9))!important}#jpPop .jp-card{border:1px solid rgba(223,228,234,.4)!important;box-shadow:0 0 22px rgba(200,210,222,.3),0 0 60px rgba(154,164,176,.2),0 18px 60px rgba(0,0,0,.7)!important}#jpPop .jp-x{border:1px solid rgba(223,228,234,.4)!important}#jpPop .jp-cap{color:#a9b0b8!important}
/* buttons-v2 */.hbtns{display:flex!important;align-items:center!important;justify-content:flex-end!important;gap:8px!important;flex-wrap:nowrap!important}.hbtn{height:34px!important;padding:0 12px!important;border-radius:12px!important;border:1px solid rgba(200,210,222,.28)!important;background:linear-gradient(180deg,rgba(223,228,234,.10),rgba(223,228,234,.03))!important;color:#dfe4ea!important;font-size:9.5px!important;letter-spacing:.8px!important;transition:transform .16s ease,border-color .2s ease!important}.hbtn.hround{border-radius:999px!important}.hbtn:active{transform:scale(.97)!important}.nav{background:rgba(6,7,9,.96)!important;border-top:1px solid rgba(200,210,222,.14)!important;padding:8px 6px 10px!important;justify-content:space-around!important;align-items:center!important;gap:2px!important}.nav>*{flex:1 1 0!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:3px!important;min-width:0!important}.btn-row{display:grid!important;grid-template-columns:1fr 1fr!important;gap:10px!important}.btn-row button{height:44px!important;border-radius:12px!important;font-weight:800!important;border:1px solid rgba(200,210,222,.28)!important;background:linear-gradient(180deg,rgba(223,228,234,.10),rgba(223,228,234,.03))!important;color:#e7ecf2!important}.tgstrip .tgd{background:#dfe4ea!important}
/* hero-trim-v1 */.hero-art{border:0!important;box-shadow:none!important;margin-top:6px!important}.hero-slider{margin-top:6px!important}
/* cta-silver-v1 */.cta .in{background:linear-gradient(180deg,#eef1f5,#c9d0d8 55%,#9aa4b0)!important;color:#14171a!important;border:0!important;box-shadow:0 8px 22px rgba(200,210,222,.22),inset 0 1px 0 #fff!important}.cta .up{background:linear-gradient(180deg,#3c4147,#22262a)!important;color:#e7ecf2!important;border:1px solid rgba(200,210,222,.35)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.08)!important}.cta .orb{opacity:.22!important;filter:blur(14px)!important}
/* cta-silver-v2 */.cta .in,.cta .up{background:linear-gradient(180deg,#eef1f5,#c9d0d8 55%,#9aa4b0)!important;color:#14171a!important;border:0!important;box-shadow:0 8px 22px rgba(200,210,222,.22),inset 0 1px 0 #fff!important}.cta .in .lbl,.cta .up .lbl{color:#14171a!important}.cta .orb{opacity:.18!important;filter:blur(14px)!important}
/* cats-above-search-v1 */#cats{margin-bottom:12px!important}.search{margin-top:0!important}
/* cats-up-v2 */.editor{display:none!important}#cats{margin-top:-6px!important}
.hero-art2{margin-top:10px}
/* rjp-bg-image-v2 */
html{background:#03070c}
body{
  background:#03070c;
  position:relative;
  min-height:100vh;
}
body::before{
  content:"";
  position:fixed;
  inset:-8%;
  z-index:-2;
  background-image:url("https://cdn.imagetourls.com/uploads/tyImg/1eH02llGw.png");
  background-size:cover;
  background-position:center center;
  background-repeat:no-repeat;
  filter:blur(14px) saturate(112%);
  transform:scale(1.08);
  pointer-events:none;
}
body::after{
  content:"";
  position:fixed;
  inset:0;
  z-index:-1;
  background:
    radial-gradient(900px 480px at 50% -10%,rgba(3,7,12,.30),rgba(3,7,12,.80) 72%),
    linear-gradient(180deg,rgba(3,7,12,.70),rgba(3,7,12,.88));
  pointer-events:none;
}
.shell{
  background:linear-gradient(180deg,rgba(6,21,32,.70),rgba(4,13,20,.80));
  box-shadow:0 12px 34px rgba(0,0,0,.45);
}
.card{
  background:linear-gradient(160deg,rgba(10,30,43,.72),rgba(5,15,24,.82));
  transition:transform .18s cubic-bezier(.22,.61,.36,1),border-color .18s cubic-bezier(.22,.61,.36,1),box-shadow .18s cubic-bezier(.22,.61,.36,1);
}
.card:hover{
  transform:translateY(-3px);
  border-color:rgba(127,212,245,.72);
  box-shadow:0 0 0 1px rgba(127,212,245,.35),0 8px 26px rgba(79,184,232,.22);
}
.card:active{transform:translateY(-1px) scale(.985)}
.thumb img{transition:transform .35s cubic-bezier(.22,.61,.36,1)}
.card:hover .thumb img{transform:scale(1.06)}
.thumb:empty,.thumb.loading{
  background:linear-gradient(100deg,#0a1f2c 20%,#123044 38%,#0a1f2c 56%);
  background-size:220% 100%;
  animation:rjpShimmer 1.25s linear infinite;
}
@keyframes rjpShimmer{from{background-position:120% 0}to{background-position:-40% 0}}
.pcard{
  background:linear-gradient(160deg,rgba(10,30,43,.72),rgba(5,15,24,.82));
  transition:transform .18s cubic-bezier(.22,.61,.36,1),border-color .18s cubic-bezier(.22,.61,.36,1);
}
.pcard:hover{transform:translateY(-2px);border-color:rgba(127,212,245,.72)}
.search{
  background:rgba(5,11,18,.72);
  transition:border-color .18s cubic-bezier(.22,.61,.36,1),box-shadow .18s cubic-bezier(.22,.61,.36,1);
}
.search:focus-within{
  border-color:rgba(127,212,245,.72);
  box-shadow:0 0 0 3px rgba(79,184,232,.18);
}
#status{font-size:12.5px;line-height:1.45;letter-spacing:.1px}
#status.err{
  color:#ffb4b4;
  background:rgba(255,90,90,.10);
  border:1px solid rgba(255,120,120,.30);
  border-radius:12px;
  padding:10px 12px;
}
.empty{padding:28px 12px;text-align:center;color:var(--muted);font-size:12.5px;line-height:1.6}
:focus-visible{outline:2px solid #5ec8f5;outline-offset:2px}
@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{
    animation-duration:.001ms!important;
    animation-iteration-count:1!important;
    transition-duration:.001ms!important;
  }
}

/* rjp-bg-image-v3-fix */
html{background:#03070c!important}
html body{background:transparent!important;position:relative;min-height:100vh}
html body::before{
  content:""!important;
  position:fixed!important;
  inset:-8%!important;
  z-index:-2!important;
  background-color:#0a1a26!important;
  background-image:url("https://cdn.imagetourls.com/uploads/tyImg/1eH02llGw.png")!important;
  background-size:cover!important;
  background-position:center center!important;
  background-repeat:no-repeat!important;
  filter:blur(14px) saturate(112%)!important;
  transform:scale(1.08)!important;
  pointer-events:none!important;
}
html body::after{
  content:""!important;
  position:fixed!important;
  inset:0!important;
  z-index:-1!important;
  background:linear-gradient(180deg,rgba(3,7,12,.70),rgba(3,7,12,.88))!important;
  pointer-events:none!important;
}

/* rjp-cats-bigger */
.cat-card{min-width:88px!important;height:84px!important;padding:6px 8px!important}
.cat-card .cat-title{font-size:12.5px!important;line-height:1.15!important}
.cat-card .cat-sub{font-size:9.5px!important}

/* rjp-bg-final */
html{background:#03070c!important}
html body{background:transparent!important}
html body::before{
  content:""!important;
  position:fixed!important;
  inset:-6%!important;
  z-index:-2!important;
  background-color:#0a1a26!important;
  background-image:url("https://cdn.imagetourls.com/uploads/tyImg/1eH02llGw.png")!important;
  background-size:cover!important;
  background-position:center center!important;
  background-repeat:no-repeat!important;
  filter:blur(6px) saturate(108%)!important;
  transform:scale(1.05)!important;
  pointer-events:none!important;
}
html body::after{
  content:""!important;
  position:fixed!important;
  inset:0!important;
  z-index:-1!important;
  background:linear-gradient(180deg,rgba(3,7,12,.45),rgba(3,7,12,.62))!important;
  pointer-events:none!important;
}

/* rjp-bg-noblur */
html body::before{
  inset:0!important;
  filter:none!important;
  -webkit-filter:none!important;
  transform:none!important;
  background-size:cover!important;
  background-position:center center!important;
  background-repeat:no-repeat!important;
}

/* rjp-bg-lighter */
html body::after{
  background:linear-gradient(180deg,rgba(3,7,12,.28),rgba(3,7,12,.42))!important;
}

/* rjp-cats-bigger-2 */
.cat-card{min-width:100px!important;height:96px!important;padding:8px 10px!important}
.cat-card .cat-title{font-size:13.5px!important;line-height:1.15!important}
.cat-card .cat-sub{font-size:10.5px!important}
#cats{gap:10px!important}




`;
APP_CSS += "\n/* ==== RJP perf + layout patch ==== */\n.prov{-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain}\n.pcard{contain:layout}\n.pcard .ic{overflow:hidden}\n.pcard .ic img{width:100%;height:100%;object-fit:contain;display:block}\n.cta{padding:0 12px 18px;background:transparent}\n.cta button{height:48px;min-width:0;padding:0 12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;letter-spacing:.6px;font-size:15px;line-height:1;display:flex;align-items:center;justify-content:center}\n.hbtn{width:auto;min-width:64px;height:52px;padding:0 10px;font-size:9px;line-height:1.15;white-space:nowrap}\n.hbtn.hmini{width:auto;min-width:52px;height:44px;padding:0 8px}\n.hbtn span{white-space:nowrap}\nheader{background:linear-gradient(180deg,rgba(3,7,12,.98),rgba(3,7,12,.93))}\n.nav{background:rgba(3,7,12,.97)!important}\n@media (max-width:768px){\n  .cta button{height:46px;font-size:14px;letter-spacing:.4px}\n  .hbtn{min-width:56px;height:46px}\n  .hbtn.hmini{min-width:46px;height:40px}\n  .pcard{min-width:88px;padding:12px 8px}\n}\n@media (max-width:768px),(prefers-reduced-motion:reduce){\n  *,*::before,*::after{animation:none!important;transition:none!important}\n  .pcard,.card,.shell,.cta button,.hbtn,.nav{box-shadow:none!important}\n  #tgTrack,.tgtrack{animation:tgRun 46s linear infinite!important}\n}\n";
APP_CSS += `
/* READYJP77 midnight champagne visual refresh */
:root{--gold:#e6c982!important;--gold2:#a8833d!important;--blue:#d6bd82!important;--cyan:#f5e8c5!important;--muted:#b8b2a1!important;--line:rgba(218,190,126,.22)!important}
html{background:#08090d!important}
html body{background:transparent!important}
html body::before{
  background-color:#08090d!important;
  background-image:radial-gradient(ellipse at 12% 8%,rgba(139,103,43,.23),transparent 36%),radial-gradient(ellipse at 88% 28%,rgba(87,66,34,.19),transparent 34%),radial-gradient(ellipse at 48% 100%,rgba(73,57,34,.16),transparent 42%),linear-gradient(145deg,#090b10 0%,#111116 48%,#08090d 100%)!important;
}
html body::after{background:linear-gradient(180deg,rgba(5,6,9,.2),rgba(5,6,9,.52))!important}
header{background:linear-gradient(180deg,rgba(10,11,15,.94),rgba(10,11,15,.76))!important}
.shell{background:linear-gradient(150deg,rgba(28,25,20,.88),rgba(10,11,15,.94))!important;border-color:rgba(230,201,130,.3)!important;box-shadow:0 26px 70px rgba(0,0,0,.62),inset 0 1px 0 rgba(255,244,215,.08)!important}
.shell::before{background:linear-gradient(115deg,#fff1c8,#c9a85d 24%,#80622e 48%,#f4dfaa 70%,#a8833d 88%,#fff1c8)!important}
.hero-art{border-color:rgba(230,201,130,.28)!important;box-shadow:0 0 24px rgba(174,132,58,.12)!important}
.cta .in{background:linear-gradient(180deg,#f3e4bb,#d4b568 58%,#a8833d)!important;color:#17130b!important;box-shadow:0 8px 24px rgba(176,137,61,.24),inset 0 1px 0 rgba(255,255,255,.62)!important}
.cta .up{background:linear-gradient(155deg,#25221b,#111217 76%)!important;color:#f1dfb1!important;border-color:rgba(230,201,130,.64)!important;box-shadow:0 8px 24px rgba(0,0,0,.36),inset 0 1px 0 rgba(255,255,255,.08)!important}
.cta .orb{background:radial-gradient(circle at 34% 28%,#fff8e4,#e8ce8e 70%,#a8833d)!important;border-color:rgba(255,241,200,.82)!important;box-shadow:0 0 14px rgba(230,201,130,.38),inset 0 -3px 5px rgba(93,68,24,.24)!important}
.ticker{color:#d8d0bc!important;border-color:rgba(230,201,130,.22)!important}
.ticker b,.ticker .musik{color:#f0d99e!important}
.ticker .musik{background:linear-gradient(150deg,#201c14,#111217)!important;border-color:rgba(230,201,130,.34)!important}
.divider{background:linear-gradient(90deg,transparent,rgba(230,201,130,.62),rgba(168,131,61,.75),rgba(230,201,130,.62),transparent)!important}
.inside h2,.editor h3{color:#f5eedf!important}
.inside p,.editor p{color:#c1b9a7!important}
.pcard,.cat-card{background:linear-gradient(155deg,rgba(35,31,24,.94),rgba(14,15,19,.98))!important;border-color:rgba(230,201,130,.28)!important;box-shadow:inset 0 1px 0 rgba(255,245,219,.045)!important}
.pcard::before{background:linear-gradient(115deg,#fff1c8,#c9a85d 24%,#80622e 48%,#f4dfaa 70%,#a8833d 88%,#fff1c8)!important}
.pcard.on,.cat-card.active{background:linear-gradient(155deg,#3a3020,#17150f)!important;border-color:rgba(244,220,163,.9)!important;box-shadow:0 0 18px rgba(197,157,76,.22),inset 0 1px 0 rgba(255,245,219,.1)!important}
.pcard .nm,.pcard .st,.cat-card,.cat-card .cat-sub,.cat-card .cat-title{color:#e6d6ad!important}
.pcard .nm{background:linear-gradient(180deg,#fff1c8,#d9bd79 72%,#b28b43)!important;-webkit-background-clip:text!important;background-clip:text!important}
.pcard .st{color:#c4aa6d!important}
.pcard.on .st,.cat-card.active .cat-sub{color:#f4dfaa!important}
.pcard .ic{color:#e6c982!important;border-color:rgba(230,201,130,.32)!important}
.pcard .ic svg{stroke:#e6c982!important}
.search,.prov-search{background:rgba(15,16,19,.88)!important;border-color:rgba(230,201,130,.32)!important;box-shadow:inset 0 1px 0 rgba(255,245,219,.045)!important}
.search:focus-within{border-color:rgba(244,220,163,.72)!important;box-shadow:0 0 0 3px rgba(197,157,76,.14)!important}
.search svg{stroke:#c9b986!important}
.search input,.prov-search input{color:#f5eedf!important}
.search input::placeholder,.prov-search input::placeholder{color:#9e9683!important}
.card,.tile{background:linear-gradient(155deg,rgba(34,31,26,.94),rgba(14,15,18,.98))!important;border-color:rgba(230,201,130,.2)!important;box-shadow:inset 0 1px 0 rgba(255,245,219,.035)!important}
.card:hover{border-color:rgba(230,201,130,.52)!important;box-shadow:0 8px 26px rgba(0,0,0,.34)!important}
.thumb{background:linear-gradient(135deg,#282216,#101116)!important}
.thumb .ini{color:#c4a960!important}
.meta .n{color:#f0eadc!important}
.empty{border-color:rgba(230,201,130,.28)!important;color:#b8b2a1!important}
.nav{background:rgba(9,10,13,.97)!important;border-top-color:rgba(230,201,130,.2)!important}
.nav div{color:#928a78!important}
.nav div svg{stroke:#928a78!important}
.nav div.on,.nav div.on svg,.nav div.on::after{color:#e6c982!important;stroke:#e6c982!important}
.nav div.on svg{filter:drop-shadow(0 0 7px rgba(230,201,130,.4))!important}
.hbtn{background:linear-gradient(155deg,rgba(52,43,27,.92),rgba(18,18,19,.98))!important;border-color:rgba(230,201,130,.42)!important;color:#ead9ad!important;box-shadow:0 4px 14px rgba(0,0,0,.26)!important}
.hbtn svg{stroke:#e6c982!important}
.acct{background:linear-gradient(155deg,#282319,#121316)!important;border-color:rgba(230,201,130,.35)!important}
.acct .row,.acct .row b{color:#e6d6ad!important}
.acct .row svg{stroke:#d6bd82!important}
.prov-arrow{background:linear-gradient(155deg,#342b1a,#151419)!important;border-color:rgba(230,201,130,.48)!important;color:#e6c982!important}
.page{background:#0b0c10!important}
.page-head{background:linear-gradient(155deg,#211d16,#111217)!important;border-bottom-color:rgba(230,201,130,.22)!important}
.page-head h2,.page-head button{color:#f0dfb5!important}
.page-head button{border-color:rgba(230,201,130,.35)!important}
.field label,.sec{color:#d6bd82!important}
.field .val,.inp,.chat-input input,.btn-row .s{background:linear-gradient(155deg,#1d1b17,#111217)!important;border-color:rgba(230,201,130,.24)!important;color:#f2ecdf!important}
.inp::placeholder,.chat-input input::placeholder{color:#928b7c!important}
.inp:focus{border-color:rgba(230,201,130,.68)!important;box-shadow:0 0 0 3px rgba(197,157,76,.14)!important}
.submit,.btn-row .p,.chat-input button,.lc-go{background:linear-gradient(180deg,#f3e4bb,#d4b568 58%,#a8833d)!important;color:#17130b!important;border-color:rgba(255,241,200,.7)!important;box-shadow:0 6px 18px rgba(176,137,61,.22)!important}
.status:not(.err){color:#c4b998!important}
.msg.bot{background:linear-gradient(155deg,#282319,#151419)!important;border-color:rgba(230,201,130,.22)!important}
.msg.me{background:linear-gradient(135deg,#d4b568,#a8833d)!important;color:#17130b!important}
.lc-card{background:linear-gradient(150deg,rgba(42,34,22,.94),rgba(13,14,17,.98))!important;border-color:rgba(230,201,130,.34)!important;box-shadow:0 0 24px rgba(176,137,61,.12)!important}
.lc-state,.lc-title{color:#f1dfb1!important}
.lc-hours,.lc-note{color:#b8b2a1!important}
#btnRtp{background:linear-gradient(160deg,#d4b568,#80622e)!important;border-color:rgba(255,241,200,.65)!important;box-shadow:0 0 18px rgba(197,157,76,.25)!important}
.cta .in,.cta .up,.hbtn,.prov-arrow,.page-head button,.btn-row button,.submit,.chat-input button,.lc-go,#btnRtp{transition:background .22s ease,border-color .22s ease,box-shadow .22s ease,color .22s ease,filter .22s ease!important}
.cta .in:hover,.submit:hover,.btn-row .p:hover,.chat-input button:hover,.lc-go:hover{filter:brightness(1.08)!important;box-shadow:0 8px 26px rgba(197,157,76,.34),inset 0 1px 0 rgba(255,255,255,.55)!important}
.cta .up:hover,.hbtn:hover,.prov-arrow:hover,.page-head button:hover,.btn-row .s:hover,#btnRtp:hover{border-color:rgba(255,241,200,.78)!important;box-shadow:0 6px 20px rgba(197,157,76,.2),inset 0 1px 0 rgba(255,245,219,.1)!important;filter:brightness(1.12)!important}
.cta .in:active,.cta .up:active,.hbtn:active,.prov-arrow:active,.page-head button:active,.btn-row button:active,.submit:active,.chat-input button:active,.lc-go:active,#btnRtp:active{filter:brightness(.94)!important}
.cta button:focus-visible,.hbtn:focus-visible,.prov-arrow:focus-visible,.page-head button:focus-visible,.btn-row button:focus-visible,.submit:focus-visible,.chat-input button:focus-visible,.lc-go:focus-visible,#btnRtp:focus-visible{outline:2px solid #f4dfaa!important;outline-offset:3px!important}
button:disabled{filter:saturate(.55)!important;cursor:wait!important}
.brand .logoGif,.brand #logoFb img{filter:drop-shadow(0 0 7px rgba(205,246,255,.72)) drop-shadow(0 0 18px rgba(111,208,235,.42))}
.cta .in,.cta .up{
  background:linear-gradient(110deg,#ffffff 0%,#dffaff 22%,#b9c9d2 43%,#f8fdff 56%,#bceef8 76%,#eef3f6 100%)!important;
  background-size:240% 100%!important;
  color:#0a1a26!important;
  border:1px solid rgba(226,250,255,.96)!important;
  box-shadow:0 0 16px rgba(110,225,255,.55),0 0 30px rgba(220,240,255,.3),inset 0 1px 0 #fff!important;
  animation:rjpSilverShimmer 4.2s ease-in-out infinite!important;
}
.cta .in .lbl,.cta .up .lbl{color:#0a1a26!important;text-shadow:0 1px 0 rgba(255,255,255,.7)!important}
.cta .orb{
  background:radial-gradient(circle at 34% 26%,#fff 0%,#e8fbff 34%,#b9d1da 66%,#8de6f8 100%)!important;
  border-color:rgba(224,250,255,.98)!important;
  opacity:1!important;
  filter:none!important;
  box-shadow:0 0 12px rgba(114,226,255,.78),0 0 24px rgba(210,244,255,.5),inset 0 -3px 5px rgba(91,141,157,.24)!important;
}
.cta .in:hover,.cta .up:hover{filter:brightness(1.08)!important;box-shadow:0 0 20px rgba(110,225,255,.76),0 0 36px rgba(220,240,255,.48),inset 0 1px 0 #fff!important}
.cta .in:active,.cta .up:active{filter:brightness(.96)!important}
@keyframes rjpSilverShimmer{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
@media(prefers-reduced-motion:reduce){.cta .in,.cta .up{animation:none!important;background-position:50% 50%!important}}
`;
var APP_JS = `(function(){var PAS=['SIDNEY','SINGAPURA','HONGKONG','TAIWAN','MACAU','CAMBODIA','JEPANG','CHINA','OREGON','CAROLINA','MONGOLIA','NUSANTARA'];var tr=document.getElementById('tgTrack');if(!tr)return;function mk(n){var d=document.createElement('div');d.className='tgcard';var a=document.createElement('div');a.className='tgpas';a.textContent=n;var b=document.createElement('div');b.className='tgper';b.textContent='LIVE';d.appendChild(a);d.appendChild(b);return d}for(var i=0;i<PAS.length;i++){tr.appendChild(mk(PAS[i]))}var kids=Array.prototype.slice.call(tr.children);for(var k=0;k<kids.length;k++){tr.appendChild(kids[k].cloneNode(true))}})();
;
window.openRtp=function(){location.href='/admin/rtp';return;openPage("RTP HOT",'<div class="sec">RTP HOT</div>'+'<div class="field"><label>GATES OF OLYMPUS</label><div class="val">96.5%</div></div>'+'<div class="field"><label>SWEET BONANZA</label><div class="val">96.4%</div></div>'+'<div class="field"><label>MAHJONG WAYS</label><div class="val">96.9%</div></div>'+'<div class="field"><label>STARLIGHT PRINCESS</label><div class="val">96.1%</div></div>'+'<div class="field"><label>AZTEC GEMS</label><div class="val">96.7%</div></div>'+'<div class="status">Data contoh - belum terhubung ke provider.</div>'+'<div class="sec">SET RTP (ADMIN)</div>'+'<div class="field"><label>PROVIDER CODE</label><input id="rtpProv" placeholder="PRAGMATIC" style="width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1px solid rgba(120,190,225,.3);background:rgba(10,28,40,.9);color:#eaf6ff;font-size:13px"></div>'+'<div class="field"><label>USER CODE</label><input id="rtpUser" placeholder="test" style="width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1px solid rgba(120,190,225,.3);background:rgba(10,28,40,.9);color:#eaf6ff;font-size:13px"></div>'+'<div class="field"><label>RTP</label><input id="rtpVal" type="number" placeholder="92" style="width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1px solid rgba(120,190,225,.3);background:rgba(10,28,40,.9);color:#eaf6ff;font-size:13px"></div>'+'<div class="field"><label>ADMIN TOKEN</label><input id="rtpTok" type="password" style="width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1px solid rgba(120,190,225,.3);background:rgba(10,28,40,.9);color:#eaf6ff;font-size:13px"></div>'+'<button class="submit" id="rtpGo">SET RTP</button>'+'<div class="status" id="rtpSt"></div>');document.getElementById("rtpGo").onclick=function(){var st=document.getElementById("rtpSt");st.className="status";st.textContent="Mengirim...";fetch("/api/admin/rtp",{method:"POST",headers:{"content-type":"application/json","x-readyjp77-admin-token":document.getElementById("rtpTok").value},body:JSON.stringify({provider_code:document.getElementById("rtpProv").value.trim(),user_code:document.getElementById("rtpUser").value.trim(),rtp:Number(document.getElementById("rtpVal").value)})}).then(function(r){return r.json()}).then(function(d){st.textContent=d.ok?"BERHASIL - RTP "+d.result.changed_rtp:"GAGAL - "+(d.error||"tidak diketahui")}).catch(function(e){st.textContent="GAGAL - "+e.message})};};
;

var $=function(i){return document.getElementById(i)};
var state={providers:[],games:[],active:""};
function setStatus(m,e){var el=$("status");el.textContent=m||"";el.className=e?"err":""}
function randomUser(){return "player"+Math.floor(1000+Math.random()*9000)}
async function api(p,o){var r=await fetch(p,o);var d=null;try{d=await r.json()}catch(e){}
  if(!r.ok||!d||d.ok===false)throw new Error((d&&d.error)||("HTTP "+r.status));return d}
function initials(n){var s=(n||"?").replace(/[^A-Za-z0-9 ]/g," ").trim();var p=s.split(/\\s+/).filter(Boolean);
  if(!p.length)return "?";if(p.length===1)return p[0].slice(0,2).toUpperCase();return (p[0][0]+p[1][0]).toUpperCase()}
async function health(){try{var d=await api("/api/health");$("health").textContent=d.nexusConfigured?"\\u266A MUSIK ON":"\\u266A MUSIK OFF"}catch(e){$("health").textContent="\\u266A MUSIK OFF"}}
async function loadProviders(){setStatus("Memuat provider...");
  try{var d=await api("/api/nexus/providers");state.providers=d.providers||[];renderProviders();
    if(!state.providers.length){setStatus("Tidak ada provider aktif dari NexusGGR.",true);return}
    setStatus("");selectProvider(state.providers[0].code)}
  catch(e){setStatus("Gagal memuat provider: "+e.message,true);var _pb=$("providers");if(_pb)_pb.style.display="none"}}
function renderProviders(){var box=$('providers');box.innerHTML='';
  var LOGOS={PGSOFT:'/pg-soft.svg',JILI:'/jili.svg'};
  state.providers.forEach(function(p){var el=document.createElement('div');
    el.className='pcard'+(p.code===state.active?' on':'');
    var ic=document.createElement('div');ic.className='ic';
    var code=String(p.code||'').toUpperCase();
    var lsrc=String(p.logo||p.icon||p.image||p.img||p.banner||LOGOS[code]||'');
    if(lsrc){var im=document.createElement('img');im.loading='lazy';im.decoding='async';im.alt=p.name||p.code||'';im.src=lsrc;
      im.onerror=function(){if(this.parentNode){this.parentNode.textContent=initials(p.name||p.code)}};ic.appendChild(im)}
    else{ic.textContent=initials(p.name||p.code)}
    var nm=document.createElement('div');nm.className='nm';nm.textContent=p.name||p.code;
    var st=document.createElement('div');st.className='st';st.textContent=p.code===state.active?'AKTIF':'SIAP';
    el.appendChild(ic);el.appendChild(nm);el.appendChild(st);
    el.onclick=function(){selectProvider(p.code)};box.appendChild(el)});box.style.display=state.providers.length?'flex':'none'}
function selectProvider(c){state.active=c;renderProviders();loadGames(c)}
async function loadGames(c){setStatus("Memuat game...");
  try{var d=await api("/api/nexus/games?provider_code="+encodeURIComponent(c));state.games=d.games||[];renderGames();setStatus("")}
  catch(e){$("games").innerHTML="";setStatus("Gagal memuat game: "+e.message,true)}}
function renderGames(){var box=$("games");var q=($("search").value||"").toLowerCase().trim();
  var list=state.games.filter(function(g){if(!q)return true;
    return (g.name||"").toLowerCase().indexOf(q)>=0||(g.code||"").toLowerCase().indexOf(q)>=0});
  var PRI=["mahjong ways 2","mahjong ways","mahjong","wild bounty","wild ape","gates of olympus","sweet bonanza","starlight princess","sugar rush"];
  function rank(g){var n=(g.name||"").toLowerCase();for(var k=0;k<PRI.length;k++){if(n.indexOf(PRI[k])>=0)return k}return 999}
  list=list.map(function(g,ix){return{g:g,ix:ix}}).sort(function(a,b){var ra=rank(a.g),rb=rank(b.g);if(ra!==rb)return ra-rb;return a.ix-b.ix}).map(function(x){return x.g});
  box.innerHTML="";
  if(!list.length){var em=document.createElement("div");em.className="empty";
    em.textContent=q?"Tidak ada game yang cocok.":"Belum ada game untuk provider ini.";box.appendChild(em);return}
  list.forEach(function(g){var el=document.createElement("div");el.className="card";
    var th=document.createElement("div");th.className="thumb";
    var img=g.banner||g.image||g.img||g.icon||g.cover;
    if(img){var im=document.createElement("img");im.src=img;im.alt=g.name||g.code;im.loading="lazy";
      im.onerror=function(){th.removeChild(im);var i2=document.createElement("div");i2.className="ini";i2.textContent=initials(g.name||g.code);th.appendChild(i2)};
      th.appendChild(im)}
    else{var i3=document.createElement("div");i3.className="ini";i3.textContent=initials(g.name||g.code);th.appendChild(i3)}
    var meta=document.createElement("div");meta.className="meta";
    var n=document.createElement("div");n.className="n";n.textContent=g.name||g.code;
    meta.appendChild(n);el.appendChild(th);el.appendChild(meta);
    el.onclick=function(){launch(g)};box.appendChild(el)})}
async function launch(g){var user=window.__user||randomUser();
  setStatus("Meluncurkan "+(g.name||g.code)+"...");var win=window.open("","_blank");
  try{var d=await api("/api/nexus/launch",{method:"POST",headers:{"content-type":"application/json"},
    body:JSON.stringify({user_code:user,provider_code:g.provider_code||state.active,game_code:g.code,lang:"id"})});
    if(win)win.location.href=d.launch_url;else window.location.href=d.launch_url;setStatus("Game dibuka.")}
  catch(e){if(win)win.close();setStatus("Gagal meluncurkan: "+e.message,true)}}
function openPage(t,h){window.__rjpBack=null;$("pageTitle").textContent=t;$("pageBody").innerHTML=h;$("page").classList.add("open");window.scrollTo(0,0)}
function closePage(){$("page").classList.remove("open")}
$("pageBack").onclick=function(){var _f=window.__rjpBack;window.__rjpBack=null;if(typeof _f==='function'){_f()}else{closePage()}};
$("btnChat").onclick=function(){
  openPage("LIVE CHAT",
    '<div class="chat" id="chatBox">'+
    '<div class="msg bot">Halo! Selamat datang di ReadyJP77. Ada yang bisa kami bantu?</div>'+
    '<div class="msg bot">Tim kami online 24 jam.</div></div>'+
    '<div class="chat-input"><input id="chatText" placeholder="Tulis pesan..."><button id="chatSend">Kirim</button></div>');
  $("chatSend").onclick=function(){var t=$("chatText").value.trim();if(!t)return;
    var b=$("chatBox"),m=document.createElement("div");m.className="msg me";m.textContent=t;b.appendChild(m);$("chatText").value="";
    setTimeout(function(){var r=document.createElement("div");r.className="msg bot";
      r.textContent="Pesan diterima. Agen akan segera membalas.";b.appendChild(r);b.scrollTop=b.scrollHeight},700)};
};
$("btnProfil").onclick=function(){window.__openProfile&&window.__openProfile()};window.__simpleProfil=function(){
  openPage("PROFIL",
    '<div class="field"><label>KODE PEMAIN</label><div class="val" id="pfUser">'+window.__user+'</div>'+
    '<div class="hint">Kode ini dipakai saat membuka game.</div></div>'+
    '<div class="field"><label>STATUS</label><div class="val">Pemain aktif</div></div>'+
    '<div class="btn-row"><button class="p" id="pfGanti">Ganti Kode</button><button class="s" id="pfDaftar">Daftar Baru</button></div>');
  $("pfGanti").onclick=function(){var u=prompt("Kode pemain:",window.__user);if(u===null)return;u=u.trim();
    if(!/^[A-Za-z0-9_.-]{1,40}$/.test(u)){alert("Kode tidak valid.");return}
    window.__user=u;localStorage.setItem("rjp_user",u);$("pfUser").textContent=u};
  $("pfDaftar").onclick=function(){var u=randomUser();window.__user=u;
    localStorage.setItem("rjp_user",u);$("pfUser").textContent=u};
};
window.__user=localStorage.getItem("rjp_user")||randomUser();
$("search").oninput=renderGames;
$("btnMasuk").onclick=function(){var u=prompt("Masukkan kode pemain:",window.__user);
  if(u===null)return;u=u.trim();
  if(!/^[A-Za-z0-9_.-]{1,40}$/.test(u)){setStatus("Kode tidak valid.",true);return}
  window.__user=u;localStorage.setItem("rjp_user",u);setStatus("Masuk sebagai "+u)};
$("btnDaftar").onclick=function(){var u=randomUser();window.__user=u;
  localStorage.setItem("rjp_user",u);setStatus("Pemain baru: "+u)};
function rjpTok(){return localStorage.getItem('rjp_token')||''}
function rjpUser(){return localStorage.getItem('rjp_user')||''}
function rjpSave(u,t){window.__user=u;localStorage.setItem('rjp_user',u);if(t)localStorage.setItem('rjp_token',t);try{rjpHeaderAcct()}catch(e){}}
function rjpHeaderAcct(){
var box=document.getElementById('acctBox'),idEl=document.getElementById('acctId'),balEl=document.getElementById('acctBal');
if(!box||!idEl||!balEl)return;
box.style.display='flex';
if(!rjpTok()){idEl.textContent=rjpUser()||'-';balEl.textContent='\u2014';return}
idEl.textContent=rjpUser()||'-';
rjpApi('me').then(function(d){
if(!d||!d.ok){balEl.textContent='\u2014';return}
idEl.textContent=d.user_code||rjpUser()||'-';
balEl.textContent=Number(d.balance||0).toLocaleString('id-ID');
}).catch(function(){balEl.textContent='\u2014'});
}
if(document.readyState!=='loading')rjpHeaderAcct();else document.addEventListener('DOMContentLoaded',rjpHeaderAcct);
document.addEventListener('visibilitychange',function(){if(!document.hidden){try{rjpHeaderAcct()}catch(e){}}});
setInterval(function(){if(!document.hidden){try{rjpHeaderAcct()}catch(e){}}},60000);
var RJP_BANKS=['BCA','BNI','BRI','Mandiri','BSI','CIMB Niaga','Permata','Danamon','BTN','OCBC NISP','Panin','Bank Mega','BJB','Bank Jago','SeaBank','Blu BCA','Neo Commerce','Allo Bank','Bank Saqu','Superbank'];
var RJP_EWALLETS=['DANA','OVO','GoPay','ShopeePay','LinkAja','Jenius','Sakuku','iSaku','AstraPay','MotionPay'];
function rjpOpts(l){return l.map(function(x){return '<option>'+x+'</option>'}).join('')}
function rjpChannels(){return '<option value="">Pilih bank atau e-wallet</option><optgroup label="BANK">'+rjpOpts(RJP_BANKS)+'</optgroup><optgroup label="E-WALLET">'+rjpOpts(RJP_EWALLETS)+'</optgroup>'}
function rjpApi(p,b){return fetch('/api/player/'+p,{method:'POST',headers:{'content-type':'application/json','authorization':'Bearer '+rjpTok()},body:JSON.stringify(b||{})}).then(function(r){return r.json()}).catch(function(){return {ok:false,error:'Tidak dapat menghubungi server.'}})}
function rjpBad(i,c,ok){var e=$(i);e.classList.toggle('bad',!c);return ok&&c}
function openLogin(){openPage('MASUK','<div class="sec">DATA AKUN</div>'+'<div class="field" id="lgF1"><label>NAMA ID AKUN</label><input id="lgUser" class="inp" value="'+rjpUser()+'" placeholder="nama id akun"><div class="err">Nama ID akun 4-20 karakter.</div></div>'+'<div class="field" id="lgF2"><label>PASSWORD</label><input id="lgPass" class="inp" type="password" placeholder="password akun"><div class="err">Password minimal 8 karakter.</div></div>'+'<button class="submit" id="lgGo">MASUK</button>'+'<div class="status" id="lgStatus"></div>');
$('lgGo').onclick=async function(){var u=$('lgUser').value.trim(),p=$('lgPass').value,st=$('lgStatus'),ok=true;ok=rjpBad('lgF1',/^[A-Za-z0-9_.]{4,20}$/.test(u),ok);ok=rjpBad('lgF2',p.length>=8,ok);st.className='status';st.textContent='';if(!ok)return;st.textContent='Memeriksa...';var r=await rjpApi('login',{user_code:u,password:p});if(!r.ok){st.className='status err';st.textContent=r.error||'Gagal masuk.';return}rjpSave(r.user_code,r.token);setStatus('Masuk sebagai '+r.user_code);renderCta();closePage()}}
function openDaftar(){openPage('DAFTAR','<div class="sec">DATA AKUN</div>'+'<div class="field" id="rgF1"><label>NAMA ID AKUN</label><input id="rgUser" class="inp" placeholder="4-20 huruf atau angka"><div class="err">Nama ID akun 4-20 karakter.</div></div>'+'<div class="field" id="rgF2"><label>PASSWORD</label><input id="rgPass" class="inp" type="password" placeholder="minimal 8 karakter"><div class="err">Password minimal 8 karakter.</div></div>'+'<div class="sec">DATA KONTAK</div>'+'<div class="field" id="rgF3"><label>NO TELEPON</label><input id="rgPhone" class="inp" inputmode="numeric" placeholder="08xxxxxxxxxx"><div class="err">Nomor telepon 10-14 digit.</div></div>'+'<div class="field" id="rgF4"><label>EMAIL</label><input id="rgMail" class="inp" type="email" placeholder="nama@email.com"><div class="err">Format email tidak valid.</div></div>'+'<div class="sec">DATA PEMBAYARAN</div>'+'<div class="field" id="rgF5"><label>BANK / E-WALLET</label><select id="rgBank" class="inp">'+rjpChannels()+'</select><div class="err">Pilih bank atau e-wallet.</div></div>'+'<div class="field" id="rgF8"><label>NAMA REKANING</label><input id="rgName" class="inp" placeholder="nama sesuai rekening"><div class="err">Nama rekening 3-60 huruf.</div></div>'+'<div class="field" id="rgF6"><label>NOMOR REKENING / E-WALLET</label><input id="rgAcc" class="inp" inputmode="numeric" placeholder="nomor rekening atau e-wallet"><div class="err">Nomor rekening 6-20 digit.</div></div>'+'<input type="hidden" id="rgRef">'+'<label class="chk"><input type="checkbox" id="rgTos"><span>Saya menyetujui syarat dan ketentuan READYJP77.</span></label>'+'<button class="submit" id="rgGo">DAFTAR SEKARANG</button>'+'<div class="status" id="rgStatus"></div>');
(function(){try{var _r=new URLSearchParams(location.search).get('ref');if(_r&&/^[A-Za-z0-9_.]{4,20}$/.test(_r)){var _i=$('rgRef');if(_i)_i.value=_r;}}catch(e){}})();$('rgGo').onclick=async function(){var st=$('rgStatus'),ok=true;var nm=$('rgName').value.trim(),u=$('rgUser').value.trim(),p=$('rgPass').value,v=$('rgPhone').value.replace(/\\D/g,''),m=$('rgMail').value.trim(),bk=$('rgBank').value,ac=$('rgAcc').value.replace(/\\D/g,''),rf=$('rgRef').value.trim();ok=rjpBad('rgF1',/^[A-Za-z0-9_.]{4,20}$/.test(u),ok);ok=rjpBad('rgF2',p.length>=8,ok);ok=rjpBad('rgF3',/^08\\d{8,12}$/.test(v),ok);ok=rjpBad('rgF4',/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(m),ok);ok=rjpBad('rgF5',!!bk,ok);ok=rjpBad('rgF8',/^[A-Za-z][A-Za-z .-]{2,59}$/.test(nm),ok);ok=rjpBad('rgF6',/^\\d{6,20}$/.test(ac),ok);st.className='status';st.textContent='';if(!$('rgTos').checked){st.className='status err';st.textContent='Centang persetujuan syarat dan ketentuan.';return}if(!ok)return;st.textContent='Mendaftarkan...';var r=await rjpApi('register',{user_code:u,password:p,phone:v,email:m,channel:bk,account_no:ac,account_name:nm,referral:rf});if(!r.ok){st.className='status err';st.textContent=r.error||'Pendaftaran gagal.';return}rjpSave(r.user_code,r.token);setStatus('Terdaftar sebagai '+r.user_code);renderCta();closePage()}}
function openQris(){if(!rjpTok()){openLogin();return}openPage('DEPOSIT QRIS','<div style="display:flex;gap:10px;margin-bottom:14px">'+'<button id="qTabQ" style="flex:1;padding:12px;border-radius:12px;border:2px solid #4cc3ff;background:linear-gradient(180deg,#ffffff,#c9d2da 55%,#eef3f7);color:#000;border:1px solid #d7dee5;box-shadow:0 2px 6px rgba(0,0,0,.35);font-weight:900;font-size:12px;letter-spacing:.5px">QRIS</button>'+'<button id="qTabB" style="flex:1;padding:12px;border-radius:12px;background:linear-gradient(180deg,#ffffff,#c9d2da 55%,#eef3f7);color:#000;border:1px solid #d7dee5;box-shadow:0 2px 6px rgba(0,0,0,.35);font-weight:900;font-size:12px;letter-spacing:.5px">Bank &amp; E-Wallet</button>'+'</div>'+'<div style="background:#1e1e1e;border-radius:14px;padding:18px 16px">'+'<div style="text-align:center;font-size:20px;font-weight:900;color:#ffd400;letter-spacing:1px;margin-bottom:18px">QRIS CEPAT</div>'+'<div style="font-size:13px;color:#4cc3ff;margin-bottom:6px">Username</div>'+'<input id="qrUser" readonly style="width:100%;box-sizing:border-box;padding:12px;border-radius:10px;border:1px solid rgba(255,212,0,.55);background:#141414;color:#fff;font:inherit;font-size:13px;margin-bottom:16px">'+'<div style="font-size:13px;color:#4cc3ff;margin-bottom:6px">Nominal Pembayaran</div>'+'<input id="qrAmt" inputmode="numeric" style="width:100%;box-sizing:border-box;padding:12px;border-radius:10px;border:1px solid rgba(255,212,0,.55);background:#141414;color:#fff;font:inherit;font-size:13px;margin-bottom:16px">'+'<div style="font-size:13px;color:#4cc3ff;margin-bottom:6px">Pilih Bonus</div>'+'<select id="qrBonus" style="width:100%;box-sizing:border-box;padding:12px;border-radius:10px;border:1px solid rgba(255,212,0,.55);background:#ffd400;color:#111;font:inherit;font-size:13px;font-weight:700;margin-bottom:18px"><option>Pilihan Tersedia</option><option>Bonus New Member 100%</option><option>Bonus Deposit Harian 10%</option><option>Bonus Cashback Mingguan 5%</option><option>Tanpa Bonus</option></select>'+'<div style="display:flex;align-items:center;justify-content:space-between;gap:10px">'+'<div style="font-size:12px;color:#b9b9b9">Total Bayar <b id="qrTotal" style="color:#ffd400">Rp. 0</b></div>'+'<button id="qrGo" style="padding:12px 22px;border-radius:12px;background:linear-gradient(180deg,#ffffff,#c9d2da 55%,#eef3f7);color:#000;border:1px solid #d7dee5;box-shadow:0 2px 6px rgba(0,0,0,.35);font-weight:900;font-size:13px">Request QR</button>'+'</div>'+'</div>'+'<div id="qrBox" style="display:none;margin-top:16px;background:#1e1e1e;border-radius:14px;padding:16px">'+'<img id="qrImg" alt="QRIS" style="width:100%;max-width:260px;display:block;margin:0 auto 10px;border-radius:12px;background:#fff;padding:8px">'+'<div id="qrStatus" class="status"></div>'+'</div>');var _u=$('qrUser');if(_u)_u.value=rjpUser();var _a=$('qrAmt');if(_a)_a.oninput=function(){var v=parseInt(this.value.replace(/[^0-9]/g,''),10)||0;var t=$('qrTotal');if(t)t.textContent='Rp. '+v.toLocaleString('id-ID')};var _b=$('qTabB');if(_b)_b.onclick=function(){openDeposit()};var _g=$('qrGo');if(_g)_g.onclick=async function(){var st=$('qrStatus');if(this.getAttribute('data-mode')==='dl'){try{var _r=await fetch($('qrImg').src);var _bb=await _r.blob();var _uu=URL.createObjectURL(_bb);var _l=document.createElement('a');_l.href=_uu;_l.download='qris-readyjp77.png';document.body.appendChild(_l);_l.click();document.body.removeChild(_l);setTimeout(function(){URL.revokeObjectURL(_uu)},2000)}catch(e){}return}var amt=parseInt($('qrAmt').value.replace(/[^0-9]/g,''),10)||0;st.className='status';st.textContent='';if(amt<20000){st.className='status err';st.textContent='Nominal minimal Rp. 20.000.';return}var im=$('qrImg');var bx=$('qrBox');if(bx)bx.style.display='none';st.textContent='Mengirim...';var bt=($('qrBonus')||{}).value||'';var bp=0;if(bt.indexOf('100%')>=0){bp=100}else if(bt.indexOf('10%')>=0){bp=10}else if(bt.indexOf('5%')>=0){bp=5}var rr=await rjpApi('deposit',{channel:'QRIS',account_no:'000000',amount:amt,bonus_pct:bp});if(!rr.ok){st.className='status err';st.textContent=rr.error||'Gagal.';return}var qc=String(rr.qr_code||'');var isImg=!!im&&(qc.indexOf('data:')===0||qc.indexOf('http')===0);if(isImg&&im){im.src=qc}if(!isImg&&qc&&im){if(typeof qrcode!=='function'){await new Promise(function(res){var sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js';sc.onload=res;sc.onerror=res;document.head.appendChild(sc)})}try{var _q=qrcode(0,'M');_q.addData(qc);_q.make();im.src=_q.createDataURL(6,8);isImg=true}catch(e){}}if(im){im.style.display=isImg?'block':'none'}if(bx)bx.style.display='block';var ln=$('qrLink');if(!ln&&bx){ln=document.createElement('a');ln.id='qrLink';ln.target='_blank';ln.rel='noopener';ln.style.cssText='display:block;margin-top:10px;padding:12px;border-radius:10px;background:#ffd400;color:#000;font-weight:900;text-align:center;text-decoration:none';bx.appendChild(ln)}if(ln){if(rr.pay_url){ln.href=rr.pay_url;ln.textContent='BUKA HALAMAN PEMBAYARAN';ln.style.display='block'}else{ln.style.display='none'}}if(!isImg&&qc){var tx=$('qrText');if(!tx&&bx){tx=document.createElement('div');tx.id='qrText';tx.style.cssText='margin-top:10px;padding:10px;border-radius:8px;background:#0b0b10;color:#9aa0aa;font-size:10px;word-break:break-all';bx.appendChild(tx)}if(tx)tx.textContent=qc}st.textContent='Referensi '+rr.reference+'. Scan QR di atas, saldo masuk otomatis setelah pembayaran berhasil.';setStatus('Deposit '+rr.reference+' menunggu pembayaran');this.textContent='Download QR';this.setAttribute('data-mode','dl')}}function openDeposit(){if(!rjpTok()){openLogin();return}openPage('DEPOSIT','<button class="submit" id="dpQrisBtn" style="margin-bottom:12px">DEPOSIT VIA QRIS</button>'+'<div class="sec">TUJUAN DEPOSIT</div>'+'<div class="sec">QRIS</div>'+'<img src="/qris" alt="QRIS" style="width:100%;max-width:260px;display:block;margin:0 auto 12px;border-radius:12px;background:#fff;padding:8px">'+'<div class="field"><label>NAMA ID AKUN</label><div class="val">'+rjpUser()+'</div></div>'+'<div class="field" id="dpF1"><label>BANK / E-WALLET</label><select id="dpCh" class="inp">'+rjpChannels()+'</select><div class="err">Pilih bank atau e-wallet.</div></div>'+'<div class="field" id="dpF2"><label>NOMOR REKENING PENGIRIM</label><input id="dpAcc" class="inp" inputmode="numeric" placeholder="nomor rekening atau e-wallet"><div class="err">Nomor rekening 6-20 digit.</div></div>'+'<div class="sec">NOMINAL</div>'+'<div class="field" id="dpF3"><label>JUMLAH DEPOSIT</label><input id="dpAmt" class="inp" inputmode="numeric" placeholder="minimal 20000"><div class="err">Minimal deposit Rp 20.000.</div></div>'+'<div class="btn-row"><button class="s" data-amt="50000">50RB</button><button class="s" data-amt="100000">100RB</button><button class="s" data-amt="250000">250RB</button><button class="s" data-amt="500000">500RB</button></div>'+'<button class="submit" id="dpGo">KIRIM PERMINTAAN DEPOSIT</button>'+'<div class="status" id="dpStatus"></div>');
var q=document.querySelectorAll('#pageBody [data-amt]');for(var i=0;i<q.length;i++){q[i].onclick=function(){$('dpAmt').value=this.getAttribute('data-amt')}}$('dpQrisBtn').onclick=function(){openQris()};$('dpGo').onclick=async function(){var st=$('dpStatus'),ok=true;var ch=$('dpCh').value,ac=$('dpAcc').value.replace(/\\D/g,''),amt=parseInt($('dpAmt').value.replace(/\\D/g,''),10)||0;ok=rjpBad('dpF1',!!ch,ok);ok=rjpBad('dpF2',/^\\d{6,20}$/.test(ac),ok);ok=rjpBad('dpF3',amt>=20000,ok);st.className='status';st.textContent='';if(!ok)return;st.textContent='Mengirim...';var r=await rjpApi('deposit',{channel:ch,account_no:ac,amount:amt});if(!r.ok){st.className='status err';st.textContent=r.error||'Gagal.';return}st.textContent='Permintaan '+r.reference+' dicatat. Lanjutkan ke LIVE CHAT untuk instruksi transfer.';setStatus('Deposit '+r.reference+' menunggu konfirmasi')}}
function openWithdraw(){if(!rjpTok()){openLogin();return}openPage('WITHDRAW','<div class="sec">TUJUAN WITHDRAW</div>'+'<div class="field"><label>NAMA ID AKUN</label><div class="val">'+rjpUser()+'</div></div>'+'<div class="field" id="wdF1"><label>BANK / E-WALLET</label><select id="wdCh" class="inp">'+rjpChannels()+'</select><div class="err">Pilih bank atau e-wallet.</div></div>'+'<div class="field" id="wdF2"><label>NOMOR REKENING PENERIMA</label><input id="wdAcc" class="inp" inputmode="numeric" placeholder="nomor rekening atau e-wallet"><div class="err">Nomor rekening 6-20 digit.</div></div>'+'<div class="sec">NOMINAL</div>'+'<div class="field" id="wdF3"><label>JUMLAH WITHDRAW</label><input id="wdAmt" class="inp" inputmode="numeric" placeholder="minimal 50000"><div class="err">Minimal withdraw Rp 50.000.</div></div>'+'<div class="field" id="wdF4"><label>PASSWORD</label><input id="wdPass" class="inp" type="password" placeholder="konfirmasi password"><div class="err">Password minimal 8 karakter.</div></div>'+'<button class="submit" id="wdGo">AJUKAN WITHDRAW</button>'+'<div class="status" id="wdStatus"></div>');
$('wdGo').onclick=async function(){var st=$('wdStatus'),ok=true;var ch=$('wdCh').value,ac=$('wdAcc').value.replace(/\\D/g,''),amt=parseInt($('wdAmt').value.replace(/\\D/g,''),10)||0,p=$('wdPass').value;ok=rjpBad('wdF1',!!ch,ok);ok=rjpBad('wdF2',/^\\d{6,20}$/.test(ac),ok);ok=rjpBad('wdF3',amt>=50000,ok);ok=rjpBad('wdF4',p.length>=8,ok);st.className='status';st.textContent='';if(!ok)return;st.textContent='Mengirim...';var r=await rjpApi('withdraw',{channel:ch,account_no:ac,amount:amt,password:p});if(!r.ok){st.className='status err';st.textContent=r.error||'Gagal.';return}st.textContent='Permintaan '+r.reference+' dicatat. Saldo tersisa '+r.balance+'.';setStatus('Withdraw '+r.reference+' menunggu proses')}}
function renderCta(){var box=document.querySelector('.cta');if(!box)return;if(rjpTok()){box.innerHTML='<button class="in" id="btnWd"><span class="orb"></span><span class="lbl">WITHDRAW</span></button><button class="up" id="btnDp"><span class="lbl">DEPOSIT</span><span class="orb"></span></button>';$('btnWd').onclick=openWithdraw;$('btnDp').onclick=openQris}else{box.innerHTML='<button class="in" id="btnMasuk"><span class="orb"></span><span class="lbl">LOGIN</span></button><button class="up" id="btnDaftar"><span class="lbl">DAFTAR</span><span class="orb"></span></button>';$('btnMasuk').onclick=openLogin;$('btnDaftar').onclick=openDaftar}}
renderCta();
function rjpEyes(){var ins=document.querySelectorAll('#pageBody input[type=password]');for(var i=0;i<ins.length;i++){var el=ins[i];if(el.getAttribute('data-eye'))continue;el.setAttribute('data-eye','1');var w=document.createElement('div');w.className='pw';el.parentNode.insertBefore(w,el);w.appendChild(el);var btn=document.createElement('button');btn.type='button';btn.className='eye';btn.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path class="slash" d="M3 3l18 18"/></svg>';btn.onclick=function(){var t=this.previousSibling;if(t.type==='password'){t.type='text';this.classList.add('on')}else{t.type='password';this.classList.remove('on')}};w.appendChild(btn)}}
var rjpBody=document.getElementById('pageBody');if(rjpBody)new MutationObserver(rjpEyes).observe(rjpBody,{childList:true,subtree:true});
health();loadProviders();

;

(function(){
  var LBL=['HOME','RIWAYAT','PROMOSI','LIVE-CHAT','PROFIL'];
  var SEL='';
  var CAT=['','','','',''];
  function el(tag,cls,txt){var x=document.createElement(tag);if(cls)x.className=cls;if(txt!==undefined)x.textContent=txt;return x}
  function catPage(i){
    var title=LBL[i];
    var want=String(CAT[i]||'').toLowerCase();
    var all=(window.state&&window.state.providers)||[];
    var list=all;
    if(!list.length)list=all;
    openPage(title,'');
    var body=$('pageBody');
    body.appendChild(el('div','sec','SEMUA PROVIDER'));
    if(!list.length){body.appendChild(el('div','status','Belum ada provider untuk kategori ini.'));return}
    var box=el('div','prov');box.style.cssText='display:grid;grid-template-columns:repeat(2,1fr);gap:10px;padding:0 2px';
    list.forEach(function(p){
      var c=el('div','pcard');c.style.minWidth='0';c.style.width='100%';
      var _ic=el('div','ic');_ic.style.cssText='width:66px;height:36px;margin:0 auto 10px;border:0;background:transparent;padding:0;overflow:hidden';var _lg={'PGSOFT':'/pg-soft.svg','JILI':'/jili.svg'};var _u=p.logo||p.icon||p.image||_lg[String(p.code||'').toUpperCase()];if(_u){var _im=document.createElement('img');_im.src=_u;_im.alt=p.name||p.code||'';_im.style.cssText='width:100%;height:100%;object-fit:contain;display:block';_ic.appendChild(_im)}else{_ic.textContent=window.initials?initials(p.name||p.code):'?'}c.appendChild(_ic);
      c.appendChild(el('div','nm',p.name||p.code));
      c.appendChild(el('div','st','SIAP'));
      c.onclick=function(){window.openProviderGames(p.code,p.name||p.code,code,title)};
      box.appendChild(c);
    });
    body.appendChild(box);
  }
  function rjpHistoryPage(){if(!rjpTok()){openLogin();return}openPage('RIWAYAT TRANSAKSI','');var body=$('pageBody');var st=el('div','status','Memuat riwayat transaksi...');body.appendChild(st);rjpApi('history').then(function(hh){if(!hh||!hh.ok){st.className='status err';st.textContent=(hh&&hh.error)||'Gagal memuat riwayat.';return}body.innerHTML='';var HST={rows:hh.history||[],refs:hh.referrals||[],refDeps:hh.ref_deposits||[],myReferral:hh.my_referral||'',pct:Number(hh.commission_pct||50),tab:'all',userCode:hh.user_code||''};function rpF(n){return 'Rp '+Number(n||0).toLocaleString('id-ID')}function rpB(s){var t=String(s||'').toLowerCase(),c='#9aa0aa',b='#1b1b24';if(t.indexOf('approv')===0||t==='success'||t==='paid'||t==='ok'){c='#4ade80';b='#10261a'}else if(t.indexOf('pend')===0||t.indexOf('process')===0||t==='waiting'){c='#fbbf24';b='#2a220f'}else if(t.indexOf('reject')===0||t.indexOf('fail')===0||t.indexOf('cancel')===0){c='#f87171';b='#2a1214'}var x=el('span','');x.textContent=String(s||'-').toUpperCase();x.style.cssText='font-size:10px;letter-spacing:.06em;padding:3px 9px;border-radius:999px;background:'+b+';color:'+c+';font-weight:700;white-space:nowrap';return x}function rpCard(t){var d=String(t.kind||'').toLowerCase().indexOf('deposit')>-1,c=el('div','');c.style.cssText='display:flex;gap:12px;padding:12px;border-radius:12px;background:#14141b;border:1px solid #23232e;margin-bottom:8px';var i=el('div','');i.textContent=d?String.fromCharCode(8595):String.fromCharCode(8593);i.style.cssText='width:34px;height:34px;flex:0 0 34px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:800;background:'+(d?'#10261a':'#2a1214')+';color:'+(d?'#4ade80':'#f87171');var m=el('div','');m.style.cssText='flex:1;min-width:0';var h=el('div','');h.style.cssText='display:flex;gap:8px;align-items:center;justify-content:space-between';var n=el('div','');n.textContent=(d?'Deposit':'Withdraw')+(t.channel?' '+String.fromCharCode(183)+' '+t.channel:'');n.style.cssText='font-size:13px;font-weight:700;color:#e8e8ef';h.appendChild(n);h.appendChild(rpB(t.status));m.appendChild(h);var a=el('div','');a.textContent=rpF(t.amount);a.style.cssText='font-size:15px;font-weight:800;margin-top:4px;color:'+(d?'#4ade80':'#f87171');m.appendChild(a);if(Number(t.bonus||0)>0){var bo=el('div','');bo.textContent='+ bonus '+rpF(t.bonus);bo.style.cssText='font-size:11px;color:#fbbf24;margin-top:2px';m.appendChild(bo)}var dt=el('div','');dt.textContent=String(t.created_at||'').slice(0,16).replace('T',' ')+(t.account_no?' '+String.fromCharCode(183)+' '+t.account_no:'');dt.style.cssText='font-size:11px;color:#6f7480;margin-top:4px';m.appendChild(dt);c.appendChild(i);c.appendChild(m);return c}function rpStat(l,v,c){var w=el('div','');w.style.cssText='flex:1;padding:10px 6px;border-radius:12px;background:#14141b;border:1px solid #23232e;text-align:center';var a=el('div','');a.textContent=l;a.style.cssText='font-size:9px;letter-spacing:.08em;color:#6f7480;font-weight:700';var b=el('div','');b.textContent=v;b.style.cssText='font-size:12px;font-weight:800;margin-top:4px;color:'+c;w.appendChild(a);w.appendChild(b);return w}function rpTab(k,l){var b=el('button','');b.textContent=l;b.style.cssText='flex:1;padding:8px 2px;border-radius:9px;border:0;font-size:10px;font-weight:700;letter-spacing:.03em;cursor:pointer;background:'+(HST.tab===k?'#e8e8ef':'transparent')+';color:'+(HST.tab===k?'#0b0b10':'#8b8b96');b.onclick=function(){HST.tab=k;rpRender()};return b}function rpRender(){var box=document.getElementById('histBox');if(!box)return;box.innerHTML='';var dep=0,wdr=0;HST.rows.forEach(function(t){var d=String(t.kind||'').toLowerCase().indexOf('deposit')>-1;if(String(t.status||'').toLowerCase().indexOf('approv')===0){if(d)dep+=Number(t.amount||0);else wdr+=Number(t.amount||0)}});var sum=el('div','');sum.style.cssText='display:flex;gap:8px;margin-bottom:10px';sum.appendChild(rpStat('DEPOSIT',rpF(dep),'#4ade80'));sum.appendChild(rpStat('WITHDRAW',rpF(wdr),'#f87171'));sum.appendChild(rpStat('REFERRAL',String(HST.refs.length),'#60a5fa'));box.appendChild(sum);if(HST.myReferral){var mr=el('div','');mr.textContent='DIAJUKAN OLEH: '+HST.myReferral;mr.style.cssText='font-size:11px;color:#6f7480;margin-bottom:10px;text-align:center;letter-spacing:.04em';box.appendChild(mr)}var tabs=el('div','');tabs.style.cssText='display:flex;gap:4px;padding:4px;border-radius:11px;background:#14141b;border:1px solid #23232e;margin-bottom:10px';[['all','SEMUA'],['deposit','DEPOSIT'],['withdraw','WITHDRAW'],['ref','REFERRAL']].forEach(function(x){tabs.appendChild(rpTab(x[0],x[1]))});box.appendChild(tabs);var list=el('div','');box.appendChild(list);if(HST.tab==='ref'){if(!HST.refs.length){list.appendChild(el('div','status','Belum ada referral.'));return}var code=el('div','');code.style.cssText='padding:12px;border-radius:12px;background:#0f1a2a;border:1px solid #1e3a5f;margin-bottom:10px';var cl=el('div','');cl.textContent='KODE REFERRAL';cl.style.cssText='font-size:9px;letter-spacing:.08em;color:#6f7480;font-weight:700';var cv=el('div','');cv.textContent=HST.userCode||'-';cv.style.cssText='font-size:18px;font-weight:800;color:#60a5fa;letter-spacing:.06em;margin-top:4px';code.appendChild(cl);code.appendChild(cv);var cb=el('button','submit','SALIN KODE');cb.style.marginTop='8px';cb.onclick=function(){var t=HST.userCode||'';function ok(){cb.textContent='TERSALIN';setTimeout(function(){cb.textContent='SALIN KODE'},1600)}function bad(){cb.textContent='GAGAL SALIN';setTimeout(function(){cb.textContent='SALIN KODE'},1600)}if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,bad)}else{var ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){bad()}document.body.removeChild(ta)}};code.appendChild(cb);list.appendChild(code);var lk=el('div','');lk.style.cssText='padding:12px;border-radius:12px;background:#0f1a2a;border:1px solid #1e3a5f;margin-bottom:10px';var ll=el('div','');ll.textContent='LINK REFERRAL';ll.style.cssText='font-size:9px;letter-spacing:.08em;color:#6f7480;font-weight:700';var lv=el('div','');lv.textContent=location.origin+'/?ref='+(HST.userCode||'');lv.style.cssText='font-size:12px;font-weight:700;color:#60a5fa;margin-top:4px;word-break:break-all';var lb=el('button','submit','SALIN LINK');lb.style.marginTop='8px';lb.onclick=function(){var t=location.origin+'/?ref='+(HST.userCode||'');function ok(){lb.textContent='TERSALIN';setTimeout(function(){lb.textContent='SALIN LINK'},1600)}function bad(){lb.textContent='GAGAL SALIN';setTimeout(function(){lb.textContent='SALIN LINK'},1600)}if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,bad)}else{var ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){bad()}document.body.removeChild(ta)}};lk.appendChild(ll);lk.appendChild(lv);lk.appendChild(lb);list.appendChild(lk);var nt=el('div','');nt.style.cssText='padding:12px;border-radius:12px;background:#2a220f;border:1px solid #4a3a12;margin-bottom:10px';var nt1=el('div','');nt1.textContent='KOMISI REFERRAL '+HST.pct+'%';nt1.style.cssText='font-size:10px;letter-spacing:.08em;font-weight:800;color:#fbbf24';var nt2=el('div','');nt2.textContent='Komisi TIDAK masuk ke saldo akun. Klaim lewat ADMIN LIVE CHAT untuk transfer ke rekening.';nt2.style.cssText='font-size:11px;color:#c9b98a;margin-top:4px;line-height:1.5';nt.appendChild(nt1);nt.appendChild(nt2);var kb=el('button','submit','KLAIM KOMISI');kb.style.marginTop='8px';kb.onclick=function(){var tot=0;(HST.refs||[]).forEach(function(p){tot+=Number(p.dep_total||0)*HST.pct/100});var NL=String.fromCharCode(10);var msg='Halo Admin READYJP77, saya mau klaim KOMISI REFERRAL '+HST.pct+'%.'+NL+'Kode referral: '+(HST.userCode||'-')+NL+'Total komisi: Rp '+Number(tot).toLocaleString('id-ID')+NL+'Mohon ditransfer ke rekening saya. Terima kasih.';function done(){kb.textContent='TERSALIN - TEMPEL DI CHAT';setTimeout(function(){kb.textContent='KLAIM KOMISI'},2600)}function fallback(){var ta=document.createElement('textarea');ta.value=msg;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');done()}catch(e){kb.textContent='SALIN MANUAL: '+(HST.userCode||'-')}document.body.removeChild(ta)}if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(msg).then(done,fallback)}else{fallback()}try{rjpApi('refclaim').then(function(){},function(){})}catch(e){}try{if(window.LiveChatWidget&&typeof window.LiveChatWidget.call==='function'){window.LiveChatWidget.call('maximize')}else{var _b=document.getElementById('btnChat');if(_b)_b.click()}}catch(e){}};nt.appendChild(kb);list.appendChild(nt);HST.refs.forEach(function(p){var c=el('div','');c.style.cssText='padding:10px 12px;border-radius:10px;background:#14141b;border:1px solid #23232e;margin-bottom:6px';var top=el('div','');top.style.cssText='display:flex;justify-content:space-between;align-items:center;gap:10px';var l=el('div','');var u=el('div','');u.textContent=p.user_code;u.style.cssText='font-size:13px;font-weight:700;color:#e8e8ef';var s=el('div','');s.textContent=(p.dep_count||0)+' deposit disetujui';s.style.cssText='font-size:11px;color:#6f7480;margin-top:2px';l.appendChild(u);l.appendChild(s);var rr=el('div','');rr.textContent=rpF(p.dep_total);rr.style.cssText='font-size:13px;font-weight:800;color:#4ade80;white-space:nowrap';var km=el('div','');km.textContent='komisi '+HST.pct+'%: '+rpF(Number(p.dep_total||0)*HST.pct/100);km.style.cssText='font-size:10px;color:#fbbf24;margin-top:2px';l.appendChild(km);top.appendChild(l);top.appendChild(rr);c.appendChild(top);var mine=(HST.refDeps||[]).filter(function(x){return String(x.user_code)===String(p.user_code)});if(mine.length){var dl=el('div','');dl.style.cssText='margin-top:8px;border-top:1px solid #23232e;padding-top:6px';mine.forEach(function(x){var row=el('div','');row.style.cssText='display:flex;justify-content:space-between;gap:8px;padding:3px 0';var d1=el('div','');d1.textContent=String(x.created_at||'').slice(0,16).replace('T',' ');d1.style.cssText='font-size:11px;color:#6f7480';var d2=el('div','');d2.textContent=rpF(x.amount);d2.style.cssText='font-size:11px;font-weight:700;color:'+(String(x.status||'').toLowerCase().indexOf('approv')===0?'#4ade80':'#fbbf24');row.appendChild(d1);row.appendChild(d2);dl.appendChild(row)});c.appendChild(dl)}list.appendChild(c)});return}var f=HST.rows.filter(function(t){if(HST.tab==='all')return true;var d=String(t.kind||'').toLowerCase().indexOf('deposit')>-1;return HST.tab==='deposit'?d:!d});if(!f.length){list.appendChild(el('div','status','Belum ada transaksi.'));return}f.forEach(function(t){list.appendChild(rpCard(t))})}body.appendChild(el('div','sec','RIWAYAT TRANSAKSI'));var hist=el('div','');hist.id='histBox';body.appendChild(hist);rpRender()})}window.__openProfile=openProfile;
  function openProfile(){
    if(!rjpTok()){openLogin();return}
    openPage('PROFIL','');
    var body=$('pageBody');
    var st=el('div','status','Memuat profil...');
    body.appendChild(st);
    rjpApi('me').then(function(d){
      if(!d.ok){st.className='status err';st.textContent=d.error||'Gagal memuat profil.';return}
      var p=d.profile||{};
      body.innerHTML='';
      body.appendChild(el('div','sec','DATA AKUN'));
      var rows=[['ID AKUN',d.user_code],['NAMA REKENING',p.account_name||'-'],['SALDO','Rp '+Number(d.balance||0).toLocaleString('id-ID')],['TELEPON',p.phone||'-'],['EMAIL',p.email||'-'],['BANK / E-WALLET',p.channel||'-'],['NO REKENING',p.account_no||'-'],['ALAMAT',p.address||'-'],['REFERRAL',p.referral||'-'],['STATUS',p.status||'active'],['TERDAFTAR',String(p.created_at||'').slice(0,10)]];
      rows.forEach(function(r){var f=el('div','field');f.appendChild(el('label',null,r[0]));f.appendChild(el('div','val',r[1]));body.appendChild(f)});
      body.appendChild(el('div','sec','DATA REKENING'));
      function af(id,label,val,ph){var f=el('div','field');f.appendChild(el('label',null,label));var i=el('input','inp');i.id=id;i.value=val||'';i.placeholder=ph||'';f.appendChild(i);body.appendChild(f);return i}
      af('acBank','BANK / E-WALLET',p.channel,'contoh: BCA');
      af('acName','NAMA REKENING',p.account_name,'nama pemilik rekening');
      af('acNo','NOMOR REKENING',p.account_no,'nomor rekening');
      af('acAddr','ALAMAT',p.address,'alamat lengkap');
      var acGo=el('button','submit','SIMPAN DATA REKENING');acGo.id='acGo';body.appendChild(acGo);
      var acSt=el('div','status','');acSt.id='acStatus';body.appendChild(acSt);
      acGo.onclick=function(){
        acSt.className='status';acSt.textContent='Menyimpan...';
        rjpApi('account',{channel:$('acBank').value,account_name:$('acName').value,account_no:$('acNo').value,address:$('acAddr').value}).then(function(res){
          if(!res.ok){acSt.className='status err';acSt.textContent=res.error||'Gagal menyimpan.';return}
          acSt.className='status';acSt.textContent='Data rekening tersimpan.';
        });
      };
      body.appendChild(el('div','sec','KEAMANAN'));
      var f1=el('div','field');f1.id='pwF1';
      f1.appendChild(el('label',null,'PASSWORD LAMA'));
      var i1=el('input','inp');i1.id='pwOld';i1.type='password';i1.placeholder='password saat ini';
      f1.appendChild(i1);f1.appendChild(el('div','err','Wajib diisi.'));
      body.appendChild(f1);
      var f2=el('div','field');f2.id='pwF2';
      f2.appendChild(el('label',null,'PASSWORD BARU'));
      var i2=el('input','inp');i2.id='pwNew';i2.type='password';i2.placeholder='minimal 6 karakter';
      f2.appendChild(i2);f2.appendChild(el('div','err','Minimal 6 karakter.'));
      body.appendChild(f2);
      var b1=el('button','submit','GANTI PASSWORD');b1.id='pwGo';body.appendChild(b1);
      var s1=el('div','status','');s1.id='pwStatus';body.appendChild(s1);
      var b2=el('button','submit','KELUAR');b2.id='btnKeluar';b2.style.marginTop='10px';b2.style.background='#3a1620';b2.style.color='#ffd7de';
      body.appendChild(b2);
      var _hb=el('button','submit','LIHAT RIWAYAT TRANSAKSI');_hb.style.marginTop='10px';_hb.onclick=function(){rjpHistoryPage()};body.appendChild(_hb);b1.onclick=function(){
        var o=$('pwOld').value,n=$('pwNew').value;
        if(!o){s1.className='status err';s1.textContent='Password lama wajib diisi.';return}
        if(n.length<6){s1.className='status err';s1.textContent='Password baru minimal 6 karakter.';return}
        s1.className='status';s1.textContent='Menyimpan...';
        rjpApi('password',{current_password:o,new_password:n}).then(function(res){
          if(!res.ok){s1.className='status err';s1.textContent=res.error||'Gagal mengganti password.';return}
          s1.className='status';s1.textContent='Password berhasil diganti.';
          $('pwOld').value='';$('pwNew').value='';
        });
      };
      b2.onclick=function(){
        localStorage.removeItem('rjp_token');
        localStorage.removeItem('rjp_user');
        window.__user='';
        closePage();
        if(window.renderCta)renderCta();
        if(window.setStatus)setStatus('Anda sudah keluar.');
      };
    });
  }
  function promos(){
    var box=el('div','promo');box.id='promoBox';
    var P=[
      ['BONUS NEW MEMBER','Bonus Deposit 100%','Deposit pertama minimal Rp 50.000. Bonus diklaim dengan lapor ke Live Chat atau grup resmi.','Syarat: turnover 5x dari deposit + bonus.'],
      ['CASHBACK MINGGUAN','Cashback 5%','Dihitung dari total kekalahan setiap hari Senin.','Tanpa minimal kekalahan.'],
      ['REFERRAL','Bonus Referral 0,5%','Dibagikan otomatis dari setiap deposit downline.','Berlaku tanpa batas waktu.']
    ];
    box.appendChild(el('div','sec','PROMO BERJALAN'));
    var hint=el('div','pn','Ketuk promo untuk memilih.');hint.id='promoHint';box.appendChild(hint);
    P.forEach(function(r,idx){
      var c=el('div','pc');
      c.appendChild(el('div','pt',r[0]));
      c.appendChild(el('div','ph',r[1]));
      c.appendChild(el('div','pd',r[2]));
      c.appendChild(el('div','pn',r[3]));
      c.onclick=(function(code,node){
        return function(){
          var all=box.querySelectorAll('.pc');
          for(var q=0;q<all.length;q++)all[q].classList.remove('on');
          if(SEL===code){SEL=''}else{SEL=code;node.classList.add('on')}
          var hh=$('promoHint');
          if(hh)hh.textContent=SEL?'Promo dipilih: '+node.querySelector('.ph').textContent:'Ketuk promo untuk memilih.';
        };
      })(['NEWMEMBER','CASHBACK','REFERRAL'][idx],c);
      box.appendChild(c);
    });
    return box;
  }
  var nav=document.querySelector('.nav');
  if(nav){
    var items=nav.children;
    for(var i=0;i<items.length;i++){
      var d=items[i];
      d.setAttribute('data-i',i);
      (function(idx,node){
        node.addEventListener('click',function(){
          for(var k=0;k<items.length;k++)items[k].classList.remove('on');
          node.classList.add('on');
          if(idx===0){closePage();window.scrollTo(0,0);return}
          if(idx===4){openProfile();return}if(idx===3){var _c=document.getElementById('btnChat');if(_c){_c.click();return}}if(idx===1){rjpHistoryPage();return}if(idx===2){(function(){var B=[{k:'TOX5',t:'ALL GAME TANPA BATAS WD',c:'Semua game TOX5 bisa dimainkan tanpa batas maksimal withdraw.',a:'#0b0b10',b:'#8a6d00',g:'#F5C542'},{k:'BONUS',t:'AUTO LANGSUNG MASUK',c:'Bonus otomatis masuk ke saldo, tanpa perlu klaim manual.',a:'#04140a',b:'#166534',g:'#4ade80'},{k:'SLOT',t:'GACOR HARI INI',c:'Rekomendasi slot RTP tinggi yang sedang ramai dimainkan.',a:'#1a0510',b:'#831843',g:'#f472b6'},{k:'LIVE CASINO',t:'DEALER PROFESIONAL',c:'Live casino 24 jam dengan dealer profesional dan meja lengkap.',a:'#050d1f',b:'#1e3a8a',g:'#60a5fa'},{k:'TEMBAK IKAN',t:'AUTO JACKPOT',c:'Tembak ikan multi-room, jackpot besar menanti setiap saat.',a:'#03161a',b:'#0e7490',g:'#22d3ee'},{k:'SPORTSBOOK',t:'PASARAN LENGKAP',c:'Taruhan bola dan e-sports dengan odds terbaik setiap hari.',a:'#1a0a03',b:'#9a3412',g:'#fb923c'},{k:'DEPOSIT',t:'QRIS 24 JAM',c:'Deposit QRIS dan e-wallet instan, proses hanya hitungan detik.',a:'#0d0620',b:'#5b21b6',g:'#a78bfa'},{k:'NEW MEMBER',t:'BONUS 100%',c:'Bonus new member 100% di depan khusus untuk member baru.',a:'#1a0505',b:'#991b1b',g:'#f87171'}];var h='<div style="padding:2px 0 6px">';h+='<div style="text-align:center;margin:2px 0 16px"><div style="font-size:10px;letter-spacing:.18em;color:#F5C542;font-weight:800">TOX5 &middot; ALL GAME</div><div style="font-size:20px;font-weight:900;margin-top:6px;line-height:1.15">TANPA BATAS WD</div><div style="font-size:13px;font-weight:900;color:#F5C542;margin-top:3px">BONUS AUTO LANGSUNG MASUK</div></div>';for(var i=0;i<B.length;i++){var x=B[i];h+='<div style="margin-bottom:12px;border-radius:14px;overflow:hidden;border:1px solid rgba(255,215,0,.18);background:linear-gradient(160deg,'+x.a+','+x.b+')">';h+='<div style="padding:16px 14px 14px;background:radial-gradient(130% 130% at 88% 0%,'+x.g+'55,transparent 62%)">';h+='<div style="font-size:10px;font-weight:900;letter-spacing:.16em;color:'+x.g+'">'+x.k+'</div>';h+='<div style="font-size:17px;font-weight:900;color:#fff;margin-top:6px;line-height:1.15">'+x.t+'</div>';h+='<div style="width:52px;height:3px;border-radius:2px;background:'+x.g+';margin-top:10px"></div></div>';h+='<div style="padding:10px 14px 14px;background:rgba(0,0,0,.38)"><div style="font-size:11.5px;line-height:1.5;color:#c9ccd4">'+x.c+'</div></div>';h+='</div>';}h+='</div>';openPage('PROMOSI',h);})();return}
          catPage(idx);
        });
      })(i,d);
    }
  }
  function fixNav(){
    var nv=document.querySelector('.nav');if(!nv)return;
    var its=nv.children;
    for(var q=0;q<its.length;q++){
      var sp=its[q].querySelectorAll('span');
      for(var z=1;z<sp.length;z++)sp[z].parentNode.removeChild(sp[z]);
      if(sp[0]){sp[0].classList.add('nlbl');if(LBL[q]&&sp[0].textContent!==LBL[q])sp[0].textContent=LBL[q]}
      else{its[q].appendChild(el('span','nlbl',LBL[q]||''))}
    }
  }
  fixNav();
  var nvo=document.querySelector('.nav');
  if(nvo)new MutationObserver(fixNav).observe(nvo,{childList:true,subtree:true});
  var _api=rjpApi;
  rjpApi=function(p,b){
    if(p==='register'&&b){var a=$('rgAddr');if(a)b.address=String(a.value||'').trim()}
    if(p==='deposit'&&b&&SEL)b.promo=SEL;
    return _api(p,b);
  };
  function addAddr(){
    if($('rgAddr'))return;
    var pb=$('pageBody');if(!pb)return;
    var sub=pb.querySelector('.submit');if(!sub||!sub.parentNode)return;
    var f=el('div','field');f.id='rgF9';
    f.appendChild(el('label',null,'ALAMAT'));
    var inp=el('input','inp');inp.id='rgAddr';inp.placeholder='alamat lengkap (opsional)';
    f.appendChild(inp);
    f.appendChild(el('div','err','Maksimal 200 karakter.'));
    sub.parentNode.insertBefore(f,sub);
  }
  function addPromo(){
    if($('promoBox'))return;
    var pb=$('pageBody');if(!pb)return;
    pb.insertBefore(promos(),pb.firstChild);
  }
  var mo=new MutationObserver(function(){
    var t=$('pageTitle')?$('pageTitle').textContent:'';
    if(t==='DAFTAR')addAddr();
    if(t==='DEPOSIT')addPromo();
  });
  mo.observe(document.body,{childList:true,subtree:true});
  var t0=$('pageTitle')?$('pageTitle').textContent:'';
  if(t0==='DAFTAR')addAddr();
  if(t0==='DEPOSIT')addPromo();
})();

;

(function(){
  function el(tag,cls,txt){var x=document.createElement(tag);if(cls)x.className=cls;if(txt!==undefined)x.textContent=txt;return x}
  var CATS=[['slot','SLOT'],['live','CASINO'],['LT','TOGEL'],['SB','SPORTS'],['FH','FISH HUNTER']];
  function catOpen(code,title){
    var all=(window.state&&window.state.providers)||[];
    var want=String(code||'').toLowerCase();
    var list=all;
    if(!list.length)list=all;
    openPage(title,'');
    var body=$('pageBody');
    body.appendChild(el('div','sec','SEMUA PROVIDER'));
    if(!list.length){body.appendChild(el('div','status','Belum ada provider untuk kategori ini.'));return}
    var box=el('div','prov');box.style.cssText='display:grid;grid-template-columns:repeat(2,1fr);gap:10px;padding:0 2px';
    list.forEach(function(p){
      var c=el('div','pcard');c.style.minWidth='0';c.style.width='100%';
      var _ic=el('div','ic');_ic.style.cssText='width:66px;height:36px;margin:0 auto 10px;border:0;background:transparent;padding:0;overflow:hidden';var _lg={'PGSOFT':'/pg-soft.svg','JILI':'/jili.svg'};var _u=_lg[String(p.code||'').toUpperCase()];if(_u){var _im=document.createElement('img');_im.src=_u;_im.alt=p.name||p.code||'';_im.style.cssText='width:100%;height:100%;object-fit:contain;display:block';_ic.appendChild(_im)}else{_ic.textContent=window.initials?initials(p.name||p.code):'?'}c.appendChild(_ic);
      c.appendChild(el('div','nm',p.name||p.code));
      c.appendChild(el('div','st','SIAP'));
      c.onclick=function(){window.openProviderGames(p.code,p.name||p.code,code,title)};
      box.appendChild(c);
    });
    body.appendChild(box);
  }
  function openProviderGames(code,name,catCode,catTitle){var label=String(name||code).toUpperCase();openPage(label,'');window.__rjpBack=function(){if(window.__catOpen)window.__catOpen(catCode,catTitle)};var body=$('pageBody');var st=el('div','status','Memuat game...');body.appendChild(st);var wrap=el('div','pgsearch');wrap.style.cssText='display:flex;gap:8px;align-items:center;margin:8px 2px 10px';var inp=document.createElement('input');inp.type='search';inp.placeholder='Cari game di '+label+'...';inp.autocomplete='off';inp.style.cssText='flex:1;padding:10px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:inherit;font-size:13px;outline:none';wrap.appendChild(inp);body.appendChild(wrap);var grid=el('div','prov');grid.style.cssText='display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:0 2px';body.appendChild(grid);var allGames=[];function paint(q){var s=String(q||'').toLowerCase().trim();grid.innerHTML='';var n=0;allGames.forEach(function(g){var nm=String(g.name||g.code||'');if(s&&nm.toLowerCase().indexOf(s)<0&&String(g.code||'').toLowerCase().indexOf(s)<0)return;n++;var card=el('div','card');var th=el('div','thumb');var img=g.banner||g.image||g.img||g.icon||g.cover;if(img){var im=document.createElement('img');im.src=img;im.alt=nm;im.loading='lazy';im.onerror=function(){if(this.parentNode)this.parentNode.removeChild(this)};th.appendChild(im)}else{th.appendChild(el('div','ini',typeof initials==='function'?initials(nm):nm.slice(0,2)))}var meta=el('div','meta');meta.appendChild(el('div','n',nm));card.appendChild(th);card.appendChild(meta);card.onclick=function(){launch({code:g.code,name:g.name,banner:g.banner,provider_code:code})};grid.appendChild(card)});if(!n){st.textContent=s?('Tidak ada game yang cocok dengan '+s+'.'):'Belum ada game untuk provider ini.'}else{st.textContent=n+(s?(' dari '+allGames.length):'')+' game tersedia'}}inp.oninput=function(){paint(this.value)};api('/api/nexus/games?provider_code='+encodeURIComponent(code)).then(function(d){allGames=(d&&d.games)||[];if(!allGames.length){st.textContent='Belum ada game untuk provider ini.';return}paint('')}).catch(function(e){st.textContent='Gagal memuat game: '+((e&&e.message)||e)})}window.openProviderGames=openProviderGames;function paintCats(){
    var box=$('cats');if(!box)return;
    if(box.getAttribute('data-cats')==='1')return;
    box.setAttribute('data-cats','1');
    box.innerHTML='';
    CATS.forEach(function(c){
      var b=el('div','pcard');
      b.appendChild(el('div','ic',c[1].slice(0,2)));
      b.appendChild(el('div','nm',c[1]));
      b.appendChild(el('div','st','BUKA'));
      b.onclick=function(){catOpen(c[0],c[1])};
      box.appendChild(b);
    });
  }
  paintCats();
  window.__catOpen=catOpen;
  window.__catSel=function(el){var p=document.querySelectorAll('#cats .cat-card');for(var i=0;i<p.length;i++)p[i].classList.remove('active');if(el)el.classList.add('active');catOpen(el.getAttribute('data-code'),el.getAttribute('data-title'))};
  var dir=1;
  setInterval(function(){
    var b=$('cats');if(!b)return;
    if(b.scrollWidth<=b.clientWidth+2)return;
    b.scrollLeft+=dir*0.8;
    if(b.scrollLeft+b.clientWidth>=b.scrollWidth-1)dir=-1;
    if(b.scrollLeft<=0)dir=1;
  },30);
})();

;

(function(){
  var LC_URL='https://text.at/6c680b93-5777-45a9-9ed6-d80d27e1d368';
  var LC_LABEL='LIVE CHAT';
  var LC_HOURS='24';
  var LC_TZ='Asia/Jakarta';
  function el(t,c,x){var d=document.createElement(t);if(c)d.className=c;if(x!==undefined)d.textContent=x;return d}
  function nowIn(tz){try{var p=new Intl.DateTimeFormat('en-GB',{timeZone:tz||'Asia/Jakarta',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());var o={};p.forEach(function(x){o[x.type]=x.value});return Number(o.hour)*60+Number(o.minute)}catch(e){var d=new Date();return d.getHours()*60+d.getMinutes()}}
  function mins(v){var p=String(v).split(':');if(p.length<2)p=String(v).split('.');return Number(p[0])*60+Number(p[1]||0)}
  function isOnline(hours,tz){
    var h=String(hours||'24').trim().toUpperCase();
    if(h===''||h==='24'||h==='24/7'||h==='24 JAM')return true;
    var parts=h.split('-');
    if(parts.length!==2)return true;
    var a=mins(parts[0].trim()),b=mins(parts[1].trim()),n=nowIn(tz);
    if(isNaN(a)||isNaN(b))return true;
    return a<=b?(n>=a&&n<=b):(n>=a||n<=b);
  }
  var btn=document.getElementById('btnChat');
  if(!btn)return;
  btn.onclick=function(){
    
    openPage(LC_LABEL,'');
    var body=$('pageBody');
    body.innerHTML='';
    var on=isOnline(LC_HOURS,LC_TZ);
    var card=el('div','lc-card');
    var top=el('div','lc-top');
    top.appendChild(el('span','lc-dot'+(on?' on':'')));
    top.appendChild(el('span','lc-state',on?'ONLINE':'OFFLINE'));
    card.appendChild(top);
    card.appendChild(el('div','lc-title',LC_LABEL));
    card.appendChild(el('div','lc-hours','Jam operasional: '+LC_HOURS+' ('+LC_TZ+')'));
    if(LC_URL){
      var go=el('button','lc-go',on?'MULAI CHAT':'TINGGALKAN PESAN');
      go.onclick=function(){window.open(LC_URL,'_blank','noopener')};
      card.appendChild(go);
      card.appendChild(el('div','lc-note',on?'Agen kami siap membantu Anda sekarang.':'Di luar jam operasional, pesan Anda tetap kami balas saat online.'));
    }else{
      card.appendChild(el('div','lc-note','Link live chat belum diatur.'));
    }
    body.appendChild(card);
  };
})();

;


;

(function(){
  function openChat(){
    if(window.LiveChatWidget&&typeof window.LiveChatWidget.call==='function'){try{window.LiveChatWidget.call('maximize');return true}catch(e){}}
    
    return false;
  }
  var m=document.getElementById('lcMini');
  if(m)m.onclick=function(){if(!openChat()){var b=document.getElementById('btnChat');if(b&&b.onclick)b.onclick()}};
})();

;
(function(){var NS='http://www.w3.org/2000/svg';var P={slot:'M4 6h16v12H4zM9 6v12M15 6v12M6.5 12h.01M12 12h.01M17.5 12h.01',casino:'M5 5h9a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2zM9.5 9l2 2 2-2-2-2z',togel:'M4 4h16v16H4zM8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01',sports:'M12 3a9 9 0 100 18 9 9 0 000-18zM12 3v18M3 12h18',fish:'M3 12c4-5 9-5 12 0-3 5-8 5-12 0zM15 12l6-4v8z',def:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z'};function pick(t){t=(t||'').toUpperCase();if(t.indexOf('SLOT')>=0)return P.slot;if(t.indexOf('CASINO')>=0)return P.casino;if(t.indexOf('TOGEL')>=0)return P.togel;if(t.indexOf('SPORT')>=0)return P.sports;if(t.indexOf('FISH')>=0)return P.fish;return P.def}function paint(){var ics=document.querySelectorAll('.pcard .ic');for(var i=0;i<ics.length;i++){var ic=ics[i];if(ic.getAttribute('data-ic')==='1')continue;var nm=ic.parentNode.querySelector('.nm');var s=document.createElementNS(NS,'svg');var s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 24 24');var p=document.createElementNS(NS,'path');p.setAttribute('d',pick(nm?nm.textContent:''));s.appendChild(p);ic.innerHTML='';ic.appendChild(s);ic.setAttribute('data-ic','1')}}paint();try{new MutationObserver(paint).observe(document.body,{childList:true,subtree:true})}catch(e){}setInterval(paint,1200);})();
;
(function(){var s=document.querySelector('.shell');if(!s)return;var a=[].slice.call(s.querySelectorAll('.hero-art'));if(a.length<2)return;var w=document.createElement('div');w.className='hero-slider';var t=document.createElement('div');t.className='hero-track';a[0].parentNode.insertBefore(w,a[0]);w.appendChild(t);for(var i=0;i<a.length;i++){a[i].classList.remove('hero-art2');t.appendChild(a[i])}var d=s.querySelector('.dots');if(d){d.innerHTML='';for(var j=0;j<a.length;j++){(function(k){var e=document.createElement('i');if(k===0)e.className='on';e.addEventListener('click',function(){go(k);start()});d.appendChild(e)})(j)}}var n=a.length,cur=0,timer=null;function go(i){cur=(i%n+n)%n;t.style.transform='translateX(-'+(cur*100)+'%)';if(d){var cs=d.children;for(var k=0;k<cs.length;k++){cs[k].className=k===cur?'on':''}}}var dur=[5100,6500];function start(){stop();timer=setTimeout(function(){go(cur+1);start()},dur[cur]||5100)}function stop(){if(timer){clearTimeout(timer);timer=null}}start();w.addEventListener('mouseenter',stop);w.addEventListener('mouseleave',start);var sx=0,sy=0,dx=0,dy=0,dr=false;w.addEventListener('pointerdown',function(e){dr=true;sx=e.clientX;sy=e.clientY;dx=0;dy=0;w.classList.add('drag');stop()});w.addEventListener('pointermove',function(e){if(!dr)return;dx=e.clientX-sx;dy=e.clientY-sy;if(Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>8){dr=false;w.classList.remove('drag');start();return}t.style.transform='translateX(calc(-'+(cur*100)+'% + '+dx+'px))'});function end(){if(!dr)return;dr=false;w.classList.remove('drag');if(Math.abs(dx)>40){go(dx<0?cur+1:cur-1)}else{go(cur)}start()}w.addEventListener('pointerup',end);w.addEventListener('pointercancel',end);w.addEventListener('pointerleave',function(){if(dr)end()})})();
;
(function(){var sl=document.querySelector('.hero-slider');if(!sl||!('IntersectionObserver' in window))return;var sl2=sl.querySelectorAll('.hero-track>.hero-art');if(sl2.length<2)return;var io=new IntersectionObserver(function(es){for(var i=0;i<es.length;i++){var en=es[i];if(!en.isIntersecting)continue;var im=en.target.querySelector('img');if(im&&im.getAttribute('data-src')){im.src=im.getAttribute('data-src');im.removeAttribute('data-src')}io.unobserve(en.target)}},{root:sl,threshold:0.05});for(var i=1;i<sl2.length;i++){var im=sl2[i].querySelector('img');if(im&&im.getAttribute('src')){im.setAttribute('data-src',im.getAttribute('src'));im.removeAttribute('src')}io.observe(sl2[i])}})();
;
(function(){try{if(sessionStorage.getItem('jpPop')==='1')return}catch(e){}var st=document.createElement('style');st.textContent='#jpPop{position:fixed;inset:0;z-index:99998;display:flex;align-items:center;justify-content:center;padding:20px;background:radial-gradient(circle at 50% 40%,rgba(0,90,140,.55),rgba(2,6,12,.85));}#jpPop .jp-wrap{width:100%;max-width:430px;position:relative}#jpPop .jp-card{position:relative;border-radius:18px;overflow:hidden;border:1px solid rgba(120,220,255,.45);box-shadow:0 0 22px rgba(0,190,255,.45),0 0 60px rgba(0,150,255,.28),0 18px 60px rgba(0,0,0,.6);background:#08131d}#jpPop .jp-card img{width:100%;display:block}#jpPop .jp-x{position:absolute;top:10px;right:10px;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.4);background:rgba(6,14,22,.75);color:#fff;font-size:15px;line-height:1;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:2}#jpPop .jp-cap{margin:12px 4px 0;text-align:center;color:#9fb3c8;font-size:11.5px;line-height:1.6;letter-spacing:.2px}';document.head.appendChild(st);})();
;
(function(){/* divider-above-togel-v1 */var d=document.querySelector('.divider');var tg=document.querySelector('.tgstrip');if(!d||!tg||!tg.parentNode)return;tg.parentNode.insertBefore(d,tg)})();
;
(function(){function mv(){var c=document.getElementById('cats');var s=document.querySelector('.search');if(!c||!s||!s.parentNode)return false;s.parentNode.insertBefore(c,s);return true}if(!mv()){var n=0,t=setInterval(function(){if(mv()||++n>20)clearInterval(t)},150)}})();



`;
function md5hex(str) {
  const bytes = Array.from(new TextEncoder().encode(String(str)));
  const bitLen = bytes.length * 8;
  bytes.push(128);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const lo = bitLen >>> 0;
  const hi = Math.floor(bitLen / 4294967296) >>> 0;
  bytes.push(lo & 255, lo >>> 8 & 255, lo >>> 16 & 255, lo >>> 24 & 255);
  bytes.push(hi & 255, hi >>> 8 & 255, hi >>> 16 & 255, hi >>> 24 & 255);
  const S = [7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21];
  const K = [];
  for (let i = 0; i < 64; i++) K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296) | 0;
  let a0 = 1732584193, b0 = 4023233417 | 0, c0 = 2562383102 | 0, d0 = 271733878;
  const rol = /* @__PURE__ */ __name((n, c) => n << c | n >>> 32 - c, "rol");
  for (let off = 0; off < bytes.length; off += 64) {
    const M = [];
    for (let j = 0; j < 16; j++) M[j] = bytes[off + j * 4] | bytes[off + j * 4 + 1] << 8 | bytes[off + j * 4 + 2] << 16 | bytes[off + j * 4 + 3] << 24;
    let A = a0, B = b0, C = c0, D = d0;
    for (let i = 0; i < 64; i++) {
      let F, g;
      if (i < 16) {
        F = B & C | ~B & D;
        g = i;
      } else if (i < 32) {
        F = D & B | ~D & C;
        g = (5 * i + 1) % 16;
      } else if (i < 48) {
        F = B ^ C ^ D;
        g = (3 * i + 5) % 16;
      } else {
        F = C ^ (B | ~D);
        g = 7 * i % 16;
      }
      const tmp = D;
      D = C;
      C = B;
      B = B + rol(A + F + K[i] + M[g] | 0, S[i]) | 0;
      A = tmp;
    }
    a0 = a0 + A | 0;
    b0 = b0 + B | 0;
    c0 = c0 + C | 0;
    d0 = d0 + D | 0;
  }
  const hx = /* @__PURE__ */ __name((n) => {
    let s = "";
    for (let i = 0; i < 4; i++) s += (n >>> i * 8 & 255).toString(16).padStart(2, "0");
    return s;
  }, "hx");
  return (hx(a0) + hx(b0) + hx(c0) + hx(d0)).toUpperCase();
}
__name(md5hex, "md5hex");
function idragonSign(params, secret) {
  const keys = Object.keys(params).filter((k) => k !== "sign" && params[k] !== "" && params[k] !== null && params[k] !== void 0).sort();
  const raw = keys.map((k) => k + "=" + params[k]).join("&") + "&key=" + secret;
  return md5hex(raw);
}
__name(idragonSign, "idragonSign");
async function nexusRequest(env, payload) {
  const endpoint = String(env.NEXUS_API_URL || "").trim();
  if (!endpoint || !env.NEXUS_AGENT_CODE || !env.NEXUS_AGENT_TOKEN) {
    throw new Error("Konfigurasi API NexusGGR belum lengkap.");
  }
  let url;
  try {
    url = new URL(endpoint);
  } catch {
    throw new Error("NEXUS_API_URL tidak valid.");
  }
  if (url.protocol !== "https:") {
    throw new Error("Endpoint NexusGGR harus menggunakan HTTPS.");
  }
  const response = await fetch(url.href, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "accept": "application/json",
      "user-agent": "readyjp77-api/1.0 (+https://readyjp77-site.pages.dev)"
    },
    body: JSON.stringify({
      ...payload,
      agent_code: env.NEXUS_AGENT_CODE,
      agent_token: env.NEXUS_AGENT_TOKEN
    }),
    signal: AbortSignal.timeout(12e3)
  });
  if (!response.ok) {
    let detail = "";
    try {
      detail = (await response.text()).slice(0, 300);
    } catch (e) {
    }
    throw new Error("NexusGGR mengembalikan HTTP " + response.status + (detail ? " | " + detail : ""));
  }
  const data = await response.json();
  if (data.status !== 1 || data.code !== 7777777) {
    throw new Error("NexusGGR menolak permintaan: " + String(data.msg || data.code || "respons tidak dikenal").slice(0, 120));
  }
  return data;
}
__name(nexusRequest, "nexusRequest");
__name2(nexusRequest, "nexusRequest");
async function nexusCreateUser(env, userCode, password, phone, email) {
  const method = String(env.NEXUS_USER_CREATE_METHOD || "user_create").trim();
  const endpoint = String(env.NEXUS_API_URL || "").trim();
  const result = { method, ok: false, http: 0, status: null, code: null, msg: "", raw: "" };
  try {
    if (!endpoint || !env.NEXUS_AGENT_CODE || !env.NEXUS_AGENT_TOKEN) {
      result.msg = "konfigurasi NexusGGR belum lengkap";
      return result;
    }
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "accept": "application/json",
        "user-agent": "readyjp77-api/1.0"
      },
      body: JSON.stringify({
        method,
        user_code: userCode,
        username: userCode,
        password,
        phone,
        email,
        agent_sign: "reg_" + userCode,
        agent_code: env.NEXUS_AGENT_CODE,
        agent_token: env.NEXUS_AGENT_TOKEN
      }),
      signal: AbortSignal.timeout(12e3)
    });
    result.http = response.status;
    const rawText = await response.text();
    result.raw = rawText.slice(0, 500);
    let data = null;
    try {
      data = JSON.parse(rawText);
    } catch (e) {
    }
    if (data && typeof data === "object") {
      result.status = typeof data.status === "number" ? data.status : null;
      result.code = typeof data.code === "number" ? data.code : null;
      result.msg = String(data.msg || data.message || "").slice(0, 200);
      result.ok = response.ok && data.status === 1 && data.code === 7777777;
    }
  } catch (error) {
    result.msg = String(error && error.message || error).slice(0, 200);
  }
  try {
  } catch (e) {
  }
  return result;
}
__name(nexusCreateUser, "nexusCreateUser");
__name2(nexusCreateUser, "nexusCreateUser");
async function cacheGet(db, key) {
  try {
    if (!db) return null;
    const row = await db.prepare("SELECT payload FROM rjp77_cache WHERE key=?").bind(key).first();
    return row ? JSON.parse(row.payload) : null;
  } catch {
    return null;
  }
}
__name(cacheGet, "cacheGet");
__name2(cacheGet, "cacheGet");
async function cacheSet(db, key, value) {
  try {
    if (!db) return;
    await db.prepare("CREATE TABLE IF NOT EXISTS rjp77_cache (key TEXT PRIMARY KEY, payload TEXT NOT NULL, updated_at TEXT NOT NULL)").run();
    await db.prepare("INSERT INTO rjp77_cache (key,payload,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET payload=excluded.payload, updated_at=excluded.updated_at").bind(key, JSON.stringify(value), (/* @__PURE__ */ new Date()).toISOString()).run();
  } catch {
  }
}
__name(cacheSet, "cacheSet");
__name2(cacheSet, "cacheSet");
async function __ensureWalletSchemaRaw(db) {
  await db.batch([
    db.prepare("CREATE TABLE IF NOT EXISTS rjp77_virtual_wallets (user_code TEXT PRIMARY KEY, token_hash TEXT NOT NULL, balance INTEGER NOT NULL DEFAULT 0 CHECK(balance >= 0), created_at TEXT NOT NULL, updated_at TEXT NOT NULL)"),
    db.prepare("CREATE TABLE IF NOT EXISTS rjp77_virtual_transactions (txn_id TEXT PRIMARY KEY, user_code TEXT NOT NULL, provider_code TEXT NOT NULL, game_code TEXT NOT NULL, round_id TEXT NOT NULL, txn_type TEXT NOT NULL, bet_points INTEGER NOT NULL, win_points INTEGER NOT NULL, created_at TEXT NOT NULL)")
  ]);
}
__name(__ensureWalletSchemaRaw, "__ensureWalletSchemaRaw");
__name2(__ensureWalletSchemaRaw, "__ensureWalletSchemaRaw");
async function ensureWalletSchema(db) {
  if (!__SCHEMA.has("wallet")) {
    var __wp = __ensureWalletSchemaRaw(db);
    __SCHEMA.set("wallet", __wp);
    __wp.catch(() => __SCHEMA.delete("wallet"));
  }
  return __SCHEMA.get("wallet");
}
__name(ensureWalletSchema, "ensureWalletSchema");
__name2(ensureWalletSchema, "ensureWalletSchema");
async function sha256(value) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}
__name(sha256, "sha256");
__name2(sha256, "sha256");
async function nexusBulkBackfill(env) {
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  try {
    await env.DB.prepare("INSERT OR IGNORE INTO rjp77_settings (key,value,updated_at) VALUES ('nexus_backfill_v1','',?)").bind(nowIso).run();
  } catch (e) {
  }
  const claim = await env.DB.prepare("UPDATE rjp77_settings SET value='running',updated_at=? WHERE key='nexus_backfill_v1' AND (value IS NULL OR value='')").bind(nowIso).run();
  if (!claim || !claim.meta || claim.meta.changes !== 1) return { skipped: true };
  const result = { total: 0, synced: 0, skipped: 0, failed: 0, details: [] };
  try {
    const rows = await env.DB.prepare("SELECT user_code, balance FROM rjp77_virtual_wallets WHERE balance>0 ORDER BY balance DESC LIMIT 200").all();
    const list = rows && rows.results || [];
    result.total = list.length;
    for (const w of list) {
      let cur = null;
      try {
        const ub = await nexusRequest(env, { method: "user_balance", user_code: w.user_code });
        cur = Number(ub.user_balance || 0);
      } catch (e) {
        cur = null;
        result.details.push({ user_code: w.user_code, step: "user_balance", error: String(e && e.message || e).slice(0, 200) });
      }
      if (cur !== null && cur > 0) {
        result.skipped++;
        continue;
      }
      const amt = Math.round(Number(w.balance) * 100) / 100;
      if (!(amt > 0)) {
        result.skipped++;
        continue;
      }
      try {
        await nexusRequest(env, { method: "user_deposit", user_code: w.user_code, amount: amt });
        result.synced++;
        result.details.push({ user_code: w.user_code, step: "user_deposit", amount: amt, ok: true });
      } catch (e) {
        result.failed++;
        const msg = String(e && e.message || e).slice(0, 200);
        result.details.push({ user_code: w.user_code, step: "user_deposit", amount: amt, error: msg });
        try {
          await env.DB.prepare("INSERT INTO rjp77_debug(created_at,kind,payload) VALUES(?,?,?)").bind(nowIso, "nexus_backfill_error", JSON.stringify({ user_code: w.user_code, amount: amt, error: msg }).slice(0, 2e3)).run();
        } catch (e2) {
        }
      }
    }
  } catch (e) {
    result.failed++;
    result.details.push({ step: "loop", error: String(e && e.message || e).slice(0, 200) });
  }
  try {
    await env.DB.prepare("INSERT INTO rjp77_settings (key,value,updated_at) VALUES ('nexus_backfill_v1_last',?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at").bind(JSON.stringify({ at: nowIso, ...result, details: result.details.slice(0, 80) }).slice(0, 6e3), nowIso).run();
  } catch (e) {
  }
  try {
    const att = await env.DB.prepare("SELECT value FROM rjp77_settings WHERE key='nexus_backfill_v1_attempts'").first();
    const attempts = Number(att && att.value || 0) + 1;
    await env.DB.prepare("INSERT INTO rjp77_settings (key,value,updated_at) VALUES ('nexus_backfill_v1_attempts',?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at").bind(String(attempts), nowIso).run();
    const finish = result.failed === 0 || attempts >= 5;
    const value = finish ? JSON.stringify({ at: nowIso, done: true, gaveUp: result.failed > 0, ...result, details: result.details.slice(0, 60) }).slice(0, 4e3) : "";
    await env.DB.prepare("UPDATE rjp77_settings SET value=?,updated_at=? WHERE key='nexus_backfill_v1'").bind(value, nowIso).run();
  } catch (e) {
  }
  return result;
}
__name(nexusBulkBackfill, "nexusBulkBackfill");
async function nexusVirtualTransaction(request, env) {
  const fail = /* @__PURE__ */ __name2((msg) => json({ status: 0, msg }), "fail");
  if (request.method !== "POST") return fail("METHOD_NOT_ALLOWED");
  if (env.NEXUS_VIRTUAL_POINTS_ENABLED !== "true") return fail("VIRTUAL_POINTS_NOT_ENABLED");
  if (!env.NEXUS_AGENT_CODE || !env.NEXUS_AGENT_SECRET || !env.DB) return fail("CALLBACK_NOT_CONFIGURED");
  let body;
  try {
    if (!(request.headers.get("content-type") || "").toLowerCase().includes("application/json")) return fail("INVALID_CONTENT_TYPE");
    const raw = await request.text();
    if (new TextEncoder().encode(raw).length > 16384) return fail("PAYLOAD_TOO_LARGE");
    body = JSON.parse(raw);
  } catch {
    return fail("INVALID_JSON");
  }
  if (body.agent_code !== env.NEXUS_AGENT_CODE || body.agent_secret !== env.NEXUS_AGENT_SECRET) return fail("INVALID_AGENT_CREDENTIALS");
  const userCode = String(body.user_code || "");
  if (!/^[A-Za-z0-9_.-]{1,64}$/.test(userCode)) return fail("INVALID_USER");
  try {
    await ensureWalletSchema(env.DB);
    const nowIso = (/* @__PURE__ */ new Date()).toISOString();
    await env.DB.prepare("INSERT OR IGNORE INTO rjp77_virtual_wallets(user_code,token_hash,balance,created_at,updated_at) VALUES(?,?,0,?,?)").bind(userCode, "player:" + userCode, nowIso, nowIso).run();
    if (body.method === "user_balance") {
      const w0 = await env.DB.prepare("SELECT balance FROM rjp77_virtual_wallets WHERE user_code=?").bind(userCode).first();
      if (!w0) return fail("INVALID_USER");
      return json({ status: 1, user_balance: Number(w0.balance) });
    }
  } catch {
    return fail("TRANSACTION_PROCESSING_ERROR");
  }
  if (body.method !== "transaction") return fail("INVALID_METHOD");
  const gameType = String(body.game_type || "");
