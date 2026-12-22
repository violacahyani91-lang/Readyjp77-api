(function(){
  var PAS=['SIDNEY','SINGAPURA','HONGKONG','TAIWAN','MACAU','CAMBODIA','JEPANG','CHINA','OREGON','CAROLINA','MONGOLIA','NUSANTARA'];
  var MARKETS={
    SIDNEY:{country:'AUSTRALIA',flag:'australia'},
    SINGAPURA:{country:'SINGAPURA',flag:'singapore'},
    HONGKONG:{country:'HONG KONG',flag:'hongkong'},
    TAIWAN:{country:'TAIWAN',flag:'taiwan'},
    MACAU:{country:'MACAU',flag:'macau'},
    CAMBODIA:{country:'KAMBOJA',flag:'cambodia'},
    JEPANG:{country:'JEPANG',flag:'japan'},
    CHINA:{country:'TIONGKOK',flag:'china'},
    OREGON:{country:'AMERIKA SERIKAT',flag:'usa'},
    CAROLINA:{country:'AMERIKA SERIKAT',flag:'usa'},
    MONGOLIA:{country:'MONGOLIA',flag:'mongolia'},
    NUSANTARA:{country:'INDONESIA',flag:'indonesia'}
  };
  var tr=document.getElementById('tgTrack');if(!tr)return;
  var svgNS='http://www.w3.org/2000/svg';
  function flag(name){
    var icon=document.createElementNS(svgNS,'svg');
    icon.setAttribute('viewBox','0 0 60 40');
    icon.setAttribute('class','tgflag');
    icon.setAttribute('aria-hidden','true');
    var use=document.createElementNS(svgNS,'use');
    use.setAttribute('href','./pasaran-flags.svg#'+MARKETS[name].flag);
    icon.appendChild(use);
    return icon;
  }
  function openMarket(name){
    var market=MARKETS[name];if(!market)return;
    openPage('PASARAN '+name,'');
    var body=document.getElementById('pageBody');
    var card=document.createElement('section');card.className='market-info';
    var emblem=document.createElement('div');emblem.className='market-emblem';emblem.appendChild(flag(name));
    var heading=document.createElement('div');heading.className='market-country';heading.textContent=market.country;
    var title=document.createElement('div');title.className='market-name';title.textContent='PASARAN '+name;
    var note=document.createElement('p');note.className='market-note';note.textContent='Jadwal dan hasil pasaran belum terhubung di preview ini.';
    card.appendChild(emblem);card.appendChild(heading);card.appendChild(title);card.appendChild(note);body.appendChild(card);
  }
  function mk(n){
    var d=document.createElement('div');d.className='tgcard';d.dataset.market=n;
    d.setAttribute('role','button');d.setAttribute('tabindex','0');
    d.setAttribute('aria-label','Buka pasaran '+n);
    var a=document.createElement('div');a.className='tgpas';a.appendChild(flag(n));
    var label=document.createElement('span');label.textContent=n;a.appendChild(label);
    var b=document.createElement('div');b.className='tgper';b.textContent='BUKA';
    d.appendChild(a);d.appendChild(b);return d;
  }
  for(var i=0;i<PAS.length;i++)tr.appendChild(mk(PAS[i]));
  var kids=Array.prototype.slice.call(tr.children);
  for(var k=0;k<kids.length;k++)tr.appendChild(kids[k].cloneNode(true));
  tr.addEventListener('click',function(ev){
    var card=ev.target.closest('.tgcard');
    if(card&&tr.contains(card))openMarket(card.dataset.market);
  });
  tr.addEventListener('keydown',function(ev){
    if(ev.key!=='Enter'&&ev.key!==' ')return;
    var card=ev.target.closest('.tgcard');
    if(card&&tr.contains(card)){ev.preventDefault();openMarket(card.dataset.market)}
  });
})();
;
window.openRtp=function(){location.href='/admin/rtp';return;openPage("RTP HOT",'<div class="sec">RTP HOT</div>'+'<div class="field"><label>GATES OF OLYMPUS</label><div class="val">96.5%</div></div>'+'<div class="field"><label>SWEET BONANZA</label><div class="val">96.4%</div></div>'+'<div class="field"><label>MAHJONG WAYS</label><div class="val">96.9%</div></div>'+'<div class="field"><label>STARLIGHT PRINCESS</label><div class="val">96.1%</div></div>'+'<div class="field"><label>AZTEC GEMS</label><div class="val">96.7%</div></div>'+'<div class="status">Data contoh - belum terhubung ke provider.</div>'+'<div class="sec">SET RTP (ADMIN)</div>'+'<div class="field"><label>PROVIDER CODE</label><input id="rtpProv" placeholder="PRAGMATIC" style="width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1px solid rgba(120,190,225,.3);background:rgba(10,28,40,.9);color:#eaf6ff;font-size:13px"></div>'+'<div class="field"><label>USER CODE</label><input id="rtpUser" placeholder="test" style="width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1px solid rgba(120,190,225,.3);background:rgba(10,28,40,.9);color:#eaf6ff;font-size:13px"></div>'+'<div class="field"><label>RTP</label><input id="rtpVal" type="number" placeholder="92" style="width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1px solid rgba(120,190,225,.3);background:rgba(10,28,40,.9);color:#eaf6ff;font-size:13px"></div>'+'<div class="field"><label>ADMIN TOKEN</label><input id="rtpTok" type="password" style="width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1px solid rgba(120,190,225,.3);background:rgba(10,28,40,.9);color:#eaf6ff;font-size:13px"></div>'+'<button class="submit" id="rtpGo">SET RTP</button>'+'<div class="status" id="rtpSt"></div>');document.getElementById("rtpGo").onclick=function(){var st=document.getElementById("rtpSt");st.className="status";st.textContent="Mengirim...";fetch("/api/admin/rtp",{method:"POST",headers:{"content-type":"application/json","x-readyjp77-admin-token":document.getElementById("rtpTok").value},body:JSON.stringify({provider_code:document.getElementById("rtpProv").value.trim(),user_code:document.getElementById("rtpUser").value.trim(),rtp:Number(document.getElementById("rtpVal").value)})}).then(function(r){return r.json()}).then(function(d){st.textContent=d.ok?"BERHASIL - RTP "+d.result.changed_rtp:"GAGAL - "+(d.error||"tidak diketahui")}).catch(function(e){st.textContent="GAGAL - "+e.message})};};
;

var $=function(i){return document.getElementById(i)};
var state={providers:[],games:[],active:""};
window.state=state;
function setStatus(m,e){var el=$("status");el.textContent=m||"";el.className=e?"err":""}
function randomUser(){return "player"+Math.floor(1000+Math.random()*9000)}
async function api(p,o){var r=await fetch(p,o);var d=null;try{d=await r.json()}catch(e){}
  if(!r.ok||!d||d.ok===false)throw new Error((d&&d.error)||("HTTP "+r.status));return d}
function initials(n){var s=(n||"?").replace(/[^A-Za-z0-9 ]/g," ").trim();var p=s.split(/\s+/).filter(Boolean);
  if(!p.length)return "?";if(p.length===1)return p[0].slice(0,2).toUpperCase();return (p[0][0]+p[1][0]).toUpperCase()}
async function health(){try{var d=await api("/api/health");$("health").textContent=d.nexusConfigured?"\u266A MUSIK ON":"\u266A MUSIK OFF"}catch(e){$("health").textContent="\u266A MUSIK OFF"}}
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
(function(){
  var search=$('search'),legacyCategories=$('cats');
  if(!search)return;
  if(legacyCategories)legacyCategories.remove();
  var jackpot=document.createElement('section');
  jackpot.className='jackpot-panel';
  jackpot.setAttribute('aria-label','Jackpot progresif');
  jackpot.innerHTML='<div class="jackpot-head"><div><span class="jackpot-kicker">READYJP77 JACKPOT CLUB</span><h2>JACKPOT PROGRESIF</h2></div><span class="jackpot-badge"><i></i> PREVIEW</span></div><div class="jackpot-total"><span>GRAND JACKPOT</span><strong>Rp 128.450.700</strong><small>Nominal contoh — bukan data live</small></div><div class="jackpot-levels"><div><span>MAJOR</span><b>Rp 28.750.000</b></div><div><span>MINOR</span><b>Rp 4.250.000</b></div></div>';
  var actions=document.createElement('nav');
  actions.id='featureActions';
  actions.className='feature-actions';
  actions.setAttribute('aria-label','Menu permainan dan informasi');
  var menus=[
    {key:'hot',title:'HOT GAME',hint:'Pilihan permainan populer',icon:'M12 2.5c1.8 3.2-.5 4.8 1.2 6.4 1.2 1.1 2.7.3 2.9-1.6 3.1 3.1 4.4 6 3.5 9.1a7.8 7.8 0 0 1-15.2-2.2c-.2-3.1 1.6-5.8 4.4-8.1-.1 2.6.7 3.5 1.8 3.6C13 9.8 10.1 6.2 12 2.5Z'},
    {key:'slot',title:'SLOT',hint:'Jelajahi provider slot',icon:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm4 0v16m6-16v16M6.5 12h.01M12 12h.01M17.5 12h.01'},
    {key:'sports',title:'SPORTSBOOK',hint:'Info sportsbook',icon:'M4 5h16v12H4zM8 21h8m-4-4v4m-4-9 3 3 6-7'},
    {key:'casino',title:'CASINO',hint:'Jelajahi permainan casino',icon:'M5 4h10a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2V4Zm12 3h2a2 2 0 0 1 2 2v11h-4M9 8h4m-4 4h4m-4 4h2'},
    {key:'withdraw',title:'BUKTI WITHDRAW',hint:'Informasi bukti transaksi',icon:'M5 3h14v18l-3-2-4 2-4-2-3 2V3Zm4 5h6m-6 4h6m-6 4h3'}
  ];
  menus.forEach(function(item){
    var button=document.createElement('button');
    button.type='button';
    button.className='feature-action';
    button.setAttribute('aria-label','Buka halaman '+item.title);
    var icon=document.createElementNS('http://www.w3.org/2000/svg','svg');
    icon.setAttribute('viewBox','0 0 24 24');
    icon.setAttribute('aria-hidden','true');
    var path=document.createElementNS('http://www.w3.org/2000/svg','path');
    path.setAttribute('d',item.icon);
    icon.appendChild(path);
    var text=document.createElement('span');
    text.className='feature-action-copy';
    var title=document.createElement('strong');title.textContent=item.title;
    var hint=document.createElement('small');hint.textContent=item.hint;
    text.appendChild(title);text.appendChild(hint);
    var arrow=document.createElement('span');arrow.className='feature-action-arrow';arrow.textContent='›';
    button.appendChild(icon);button.appendChild(text);button.appendChild(arrow);
    button.onclick=function(){openFeaturePage(item.key)};
    actions.appendChild(button);
  });
  search.closest('.search').insertAdjacentElement('afterend',jackpot);
  jackpot.insertAdjacentElement('afterend',actions);

  function hero(icon,title,copy,badge){
    var box=document.createElement('section');box.className='feature-page-hero';
    var mark=document.createElement('div');mark.className='feature-page-mark';
    var svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
    var path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d',icon);svg.appendChild(path);mark.appendChild(svg);
    var copyBox=document.createElement('div');copyBox.className='feature-page-copy';
    var eyebrow=document.createElement('div');eyebrow.className='feature-page-eyebrow';eyebrow.textContent='READYJP77 • '+badge;
    var heading=document.createElement('h3');heading.textContent=title;
    var description=document.createElement('p');description.textContent=copy;
    copyBox.appendChild(eyebrow);copyBox.appendChild(heading);copyBox.appendChild(description);
    box.appendChild(mark);box.appendChild(copyBox);return box;
  }
  function sectionTitle(label,copy){
    var box=document.createElement('div');box.className='feature-section-title';
    var title=document.createElement('h3');title.textContent=label;box.appendChild(title);
    if(copy){var note=document.createElement('p');note.textContent=copy;box.appendChild(note)}
    return box;
  }
  function showFeaturePage(title,content){
    openPage(title,'');
    $('pageBody').appendChild(content);
  }
  function infoCard(label,title,copy,icon){
    var card=document.createElement('article');card.className='feature-info-card';
    var symbol=document.createElement('span');symbol.className='feature-info-symbol';symbol.textContent=icon;
    var small=document.createElement('small');small.textContent=label;
    var heading=document.createElement('strong');heading.textContent=title;
    var text=document.createElement('p');text.textContent=copy;
    card.appendChild(symbol);card.appendChild(small);card.appendChild(heading);card.appendChild(text);return card;
  }
  function showGames(body,items,emptyText){
    if(!items.length){var empty=document.createElement('div');empty.className='feature-empty';empty.textContent=emptyText;body.appendChild(empty);return}
    var grid=document.createElement('div');grid.className='feature-game-list';
    items.forEach(function(game){
      var card=document.createElement('button');card.type='button';card.className='feature-game';
      var cover=document.createElement('span');cover.className='feature-game-cover';cover.textContent=initials(game.name||game.code);
      var name=document.createElement('strong');name.textContent=game.name||game.code;
      var provider=document.createElement('small');provider.textContent=game.provider_code||state.active||'GAME';
      card.appendChild(cover);card.appendChild(name);card.appendChild(provider);
      card.onclick=function(){launch(game)};
      grid.appendChild(card);
    });
    body.appendChild(grid);
  }
  function providerButton(provider,title){
    var button=document.createElement('button');button.type='button';button.className='feature-provider';
    var name=document.createElement('strong');name.textContent=provider.name||provider.code;
    var code=document.createElement('small');code.textContent='BUKA PROVIDER';
    button.appendChild(name);button.appendChild(code);
    button.onclick=function(){window.openProviderGames(provider.code,provider.name||provider.code,title,title)};
    return button;
  }
  function openFeaturePage(key){
    var body=document.createElement('div');body.className='feature-page';
    if(key==='hot'){
      body.appendChild(hero(menus[0].icon,'HOT GAME','Kumpulan permainan pilihan. Tekan game untuk membuka halaman permainan.','PILIHAN HARI INI'));
      body.appendChild(sectionTitle('GAME PILIHAN','Katalog mengikuti game yang tersedia di preview.'));
      showGames(body,state.games.slice(0,8),'Game sedang dimuat. Pilihan game akan muncul setelah katalog tersedia.');
      var note=document.createElement('p');note.className='feature-disclaimer';note.textContent='Ketersediaan game dan fitur peluncuran bergantung pada koneksi provider.';body.appendChild(note);
      showFeaturePage('HOT GAME',body);
      return;
    }
    if(key==='slot'){
      body.appendChild(hero(menus[1].icon,'SLOT','Jelajahi daftar provider slot yang tersedia, lalu buka katalog game masing-masing.','KATALOG SLOT'));
      body.appendChild(sectionTitle('PROVIDER TERSEDIA','Pilih provider untuk melihat game di katalog.'));
      var slotProviders=state.providers.filter(function(p){return /slot|pg|jili|pragmatic|game/i.test((p.name||'')+' '+(p.code||''))});
      if(!slotProviders.length)slotProviders=state.providers;
      if(slotProviders.length){var list=document.createElement('div');list.className='feature-provider-list';slotProviders.forEach(function(p){list.appendChild(providerButton(p,'SLOT'))});body.appendChild(list)}
      else{var blank=document.createElement('div');blank.className='feature-empty';blank.textContent='Provider slot belum tersedia di preview.';body.appendChild(blank)}
      body.appendChild(infoCard('KATALOG','GAME SLOT','Daftar game ditampilkan berdasarkan provider yang aktif.','01'));
      showFeaturePage('SLOT',body);return;
    }
    if(key==='sports'){
      body.appendChild(hero(menus[2].icon,'SPORTSBOOK','Halaman informasi Sportsbook READYJP77. Jadwal dan data pertandingan belum terhubung di preview.','SPORTS'));
      body.appendChild(sectionTitle('INFORMASI SPORTSBOOK','Semua data pertandingan dan odds akan muncul setelah koneksi layanan tersedia.'));
      var cards=document.createElement('div');cards.className='feature-info-grid';
      cards.appendChild(infoCard('PASAR','PILIHAN PERTANDINGAN','Jelajahi kategori pertandingan saat layanan sportsbook aktif.','01'));
      cards.appendChild(infoCard('JADWAL','PERTANDINGAN LIVE','Informasi jadwal live belum tersedia pada preview ini.','02'));
      cards.appendChild(infoCard('STATUS','MODE PREVIEW','Belum terhubung ke data pertandingan atau transaksi live.','03'));
      body.appendChild(cards);
      var disclaimer=document.createElement('p');disclaimer.className='feature-disclaimer';disclaimer.textContent='Tampilan informasi saja — tidak ada odds atau pertandingan live pada preview.';body.appendChild(disclaimer);
      showFeaturePage('SPORTSBOOK',body);return;
    }
    if(key==='casino'){
      body.appendChild(hero(menus[3].icon,'CASINO','Lihat provider permainan casino yang tersedia dan buka daftar game dari setiap provider.','KATALOG CASINO'));
      body.appendChild(sectionTitle('PROVIDER PERMAINAN','Pilih provider untuk melanjutkan ke katalog.'));
      var casinoProviders=state.providers.filter(function(p){return /casino|live/i.test((p.name||'')+' '+(p.code||''))});
      if(casinoProviders.length){var casinoList=document.createElement('div');casinoList.className='feature-provider-list';casinoProviders.forEach(function(p){casinoList.appendChild(providerButton(p,'CASINO'))});body.appendChild(casinoList)}
      else{var casinoEmpty=document.createElement('div');casinoEmpty.className='feature-empty';casinoEmpty.textContent='Provider casino belum tersedia di preview.';body.appendChild(casinoEmpty)}
      body.appendChild(infoCard('KATALOG','GAME CASINO','Daftar provider mengikuti layanan yang aktif di preview.','LIVE'));
      showFeaturePage('CASINO',body);return;
    }
    body.appendChild(hero(menus[4].icon,'BUKTI WITHDRAW','Halaman informasi status penarikan dana. Riwayat dan bukti transaksi belum terhubung ke preview.','TRANSAKSI'));
    body.appendChild(sectionTitle('BUKTI TRANSAKSI','Preview ini tidak menampilkan atau membuat bukti transaksi palsu.'));
    body.appendChild(infoCard('STATUS','BELUM TERSEDIA','Belum ada data withdraw live yang terhubung untuk ditampilkan.','—'));
    var safe=document.createElement('p');safe.className='feature-disclaimer';safe.textContent='Untuk bukti transaksi yang valid, silakan cek riwayat akun pada layanan resmi.';body.appendChild(safe);
    var chat=document.createElement('button');chat.type='button';chat.className='feature-help-button';chat.textContent='HUBUNGI LIVE CHAT';
    chat.onclick=function(){closePage();var chatButton=$('btnChat');if(chatButton)chatButton.click()};
    body.appendChild(chat);showFeaturePage('BUKTI WITHDRAW',body);
  }
})();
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
if(!rjpTok()){idEl.textContent=rjpUser()||'-';balEl.textContent='—';return}
idEl.textContent=rjpUser()||'-';
rjpApi('me').then(function(d){
if(!d||!d.ok){balEl.textContent='—';return}
idEl.textContent=d.user_code||rjpUser()||'-';
balEl.textContent=Number(d.balance||0).toLocaleString('id-ID');
}).catch(function(){balEl.textContent='—'});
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
(function(){try{var _r=new URLSearchParams(location.search).get('ref');if(_r&&/^[A-Za-z0-9_.]{4,20}$/.test(_r)){var _i=$('rgRef');if(_i)_i.value=_r;}}catch(e){}})();$('rgGo').onclick=async function(){var st=$('rgStatus'),ok=true;var nm=$('rgName').value.trim(),u=$('rgUser').value.trim(),p=$('rgPass').value,v=$('rgPhone').value.replace(/\D/g,''),m=$('rgMail').value.trim(),bk=$('rgBank').value,ac=$('rgAcc').value.replace(/\D/g,''),rf=$('rgRef').value.trim();ok=rjpBad('rgF1',/^[A-Za-z0-9_.]{4,20}$/.test(u),ok);ok=rjpBad('rgF2',p.length>=8,ok);ok=rjpBad('rgF3',/^08\d{8,12}$/.test(v),ok);ok=rjpBad('rgF4',/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m),ok);ok=rjpBad('rgF5',!!bk,ok);ok=rjpBad('rgF8',/^[A-Za-z][A-Za-z .-]{2,59}$/.test(nm),ok);ok=rjpBad('rgF6',/^\d{6,20}$/.test(ac),ok);st.className='status';st.textContent='';if(!$('rgTos').checked){st.className='status err';st.textContent='Centang persetujuan syarat dan ketentuan.';return}if(!ok)return;st.textContent='Mendaftarkan...';var r=await rjpApi('register',{user_code:u,password:p,phone:v,email:m,channel:bk,account_no:ac,account_name:nm,referral:rf});if(!r.ok){st.className='status err';st.textContent=r.error||'Pendaftaran gagal.';return}rjpSave(r.user_code,r.token);setStatus('Terdaftar sebagai '+r.user_code);renderCta();closePage()}}
function openQris(){if(!rjpTok()){openLogin();return}openPage('DEPOSIT QRIS','<div style="display:flex;gap:10px;margin-bottom:14px">'+'<button id="qTabQ" style="flex:1;padding:12px;border-radius:12px;border:2px solid #4cc3ff;background:linear-gradient(180deg,#ffffff,#c9d2da 55%,#eef3f7);color:#000;border:1px solid #d7dee5;box-shadow:0 2px 6px rgba(0,0,0,.35);font-weight:900;font-size:12px;letter-spacing:.5px">QRIS</button>'+'<button id="qTabB" style="flex:1;padding:12px;border-radius:12px;background:linear-gradient(180deg,#ffffff,#c9d2da 55%,#eef3f7);color:#000;border:1px solid #d7dee5;box-shadow:0 2px 6px rgba(0,0,0,.35);font-weight:900;font-size:12px;letter-spacing:.5px">Bank &amp; E-Wallet</button>'+'</div>'+'<div style="background:#1e1e1e;border-radius:14px;padding:18px 16px">'+'<div style="text-align:center;font-size:20px;font-weight:900;color:#ffd400;letter-spacing:1px;margin-bottom:18px">QRIS CEPAT</div>'+'<div style="font-size:13px;color:#4cc3ff;margin-bottom:6px">Username</div>'+'<input id="qrUser" readonly style="width:100%;box-sizing:border-box;padding:12px;border-radius:10px;border:1px solid rgba(255,212,0,.55);background:#141414;color:#fff;font:inherit;font-size:13px;margin-bottom:16px">'+'<div style="font-size:13px;color:#4cc3ff;margin-bottom:6px">Nominal Pembayaran</div>'+'<input id="qrAmt" inputmode="numeric" style="width:100%;box-sizing:border-box;padding:12px;border-radius:10px;border:1px solid rgba(255,212,0,.55);background:#141414;color:#fff;font:inherit;font-size:13px;margin-bottom:16px">'+'<div style="font-size:13px;color:#4cc3ff;margin-bottom:6px">Pilih Bonus</div>'+'<select id="qrBonus" style="width:100%;box-sizing:border-box;padding:12px;border-radius:10px;border:1px solid rgba(255,212,0,.55);background:#ffd400;color:#111;font:inherit;font-size:13px;font-weight:700;margin-bottom:18px"><option>Pilihan Tersedia</option><option>Bonus New Member 100%</option><option>Bonus Deposit Harian 10%</option><option>Bonus Cashback Mingguan 5%</option><option>Tanpa Bonus</option></select>'+'<div style="display:flex;align-items:center;justify-content:space-between;gap:10px">'+'<div style="font-size:12px;color:#b9b9b9">Total Bayar <b id="qrTotal" style="color:#ffd400">Rp. 0</b></div>'+'<button id="qrGo" style="padding:12px 22px;border-radius:12px;background:linear-gradient(180deg,#ffffff,#c9d2da 55%,#eef3f7);color:#000;border:1px solid #d7dee5;box-shadow:0 2px 6px rgba(0,0,0,.35);font-weight:900;font-size:13px">Request QR</button>'+'</div>'+'</div>'+'<div id="qrBox" style="display:none;margin-top:16px;background:#1e1e1e;border-radius:14px;padding:16px">'+'<img id="qrImg" alt="QRIS" style="width:100%;max-width:260px;display:block;margin:0 auto 10px;border-radius:12px;background:#fff;padding:8px">'+'<div id="qrStatus" class="status"></div>'+'</div>');var _u=$('qrUser');if(_u)_u.value=rjpUser();var _a=$('qrAmt');if(_a)_a.oninput=function(){var v=parseInt(this.value.replace(/[^0-9]/g,''),10)||0;var t=$('qrTotal');if(t)t.textContent='Rp. '+v.toLocaleString('id-ID')};var _b=$('qTabB');if(_b)_b.onclick=function(){openDeposit()};var _g=$('qrGo');if(_g)_g.onclick=async function(){var st=$('qrStatus');if(this.getAttribute('data-mode')==='dl'){try{var _r=await fetch($('qrImg').src);var _bb=await _r.blob();var _uu=URL.createObjectURL(_bb);var _l=document.createElement('a');_l.href=_uu;_l.download='qris-readyjp77.png';document.body.appendChild(_l);_l.click();document.body.removeChild(_l);setTimeout(function(){URL.revokeObjectURL(_uu)},2000)}catch(e){}return}var amt=parseInt($('qrAmt').value.replace(/[^0-9]/g,''),10)||0;st.className='status';st.textContent='';if(amt<20000){st.className='status err';st.textContent='Nominal minimal Rp. 20.000.';return}var im=$('qrImg');var bx=$('qrBox');if(bx)bx.style.display='none';st.textContent='Mengirim...';var bt=($('qrBonus')||{}).value||'';var bp=0;if(bt.indexOf('100%')>=0){bp=100}else if(bt.indexOf('10%')>=0){bp=10}else if(bt.indexOf('5%')>=0){bp=5}var rr=await rjpApi('deposit',{channel:'QRIS',account_no:'000000',amount:amt,bonus_pct:bp});if(!rr.ok){st.className='status err';st.textContent=rr.error||'Gagal.';return}var qc=String(rr.qr_code||'');var isImg=!!im&&(qc.indexOf('data:')===0||qc.indexOf('http')===0);if(isImg&&im){im.src=qc}if(!isImg&&qc&&im){if(typeof qrcode!=='function'){await new Promise(function(res){var sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js';sc.onload=res;sc.onerror=res;document.head.appendChild(sc)})}try{var _q=qrcode(0,'M');_q.addData(qc);_q.make();im.src=_q.createDataURL(6,8);isImg=true}catch(e){}}if(im){im.style.display=isImg?'block':'none'}if(bx)bx.style.display='block';var ln=$('qrLink');if(!ln&&bx){ln=document.createElement('a');ln.id='qrLink';ln.target='_blank';ln.rel='noopener';ln.style.cssText='display:block;margin-top:10px;padding:12px;border-radius:10px;background:#ffd400;color:#000;font-weight:900;text-align:center;text-decoration:none';bx.appendChild(ln)}if(ln){if(rr.pay_url){ln.href=rr.pay_url;ln.textContent='BUKA HALAMAN PEMBAYARAN';ln.style.display='block'}else{ln.style.display='none'}}if(!isImg&&qc){var tx=$('qrText');if(!tx&&bx){tx=document.createElement('div');tx.id='qrText';tx.style.cssText='margin-top:10px;padding:10px;border-radius:8px;background:#0b0b10;color:#9aa0aa;font-size:10px;word-break:break-all';bx.appendChild(tx)}if(tx)tx.textContent=qc}st.textContent='Referensi '+rr.reference+'. Scan QR di atas, saldo masuk otomatis setelah pembayaran berhasil.';setStatus('Deposit '+rr.reference+' menunggu pembayaran');this.textContent='Download QR';this.setAttribute('data-mode','dl')}}function openDeposit(){if(!rjpTok()){openLogin();return}openPage('DEPOSIT','<button class="submit" id="dpQrisBtn" style="margin-bottom:12px">DEPOSIT VIA QRIS</button>'+'<div class="sec">TUJUAN DEPOSIT</div>'+'<div class="sec">QRIS</div>'+'<img src="/qris" alt="QRIS" style="width:100%;max-width:260px;display:block;margin:0 auto 12px;border-radius:12px;background:#fff;padding:8px">'+'<div class="field"><label>NAMA ID AKUN</label><div class="val">'+rjpUser()+'</div></div>'+'<div class="field" id="dpF1"><label>BANK / E-WALLET</label><select id="dpCh" class="inp">'+rjpChannels()+'</select><div class="err">Pilih bank atau e-wallet.</div></div>'+'<div class="field" id="dpF2"><label>NOMOR REKENING PENGIRIM</label><input id="dpAcc" class="inp" inputmode="numeric" placeholder="nomor rekening atau e-wallet"><div class="err">Nomor rekening 6-20 digit.</div></div>'+'<div class="sec">NOMINAL</div>'+'<div class="field" id="dpF3"><label>JUMLAH DEPOSIT</label><input id="dpAmt" class="inp" inputmode="numeric" placeholder="minimal 20000"><div class="err">Minimal deposit Rp 20.000.</div></div>'+'<div class="btn-row"><button class="s" data-amt="50000">50RB</button><button class="s" data-amt="100000">100RB</button><button class="s" data-amt="250000">250RB</button><button class="s" data-amt="500000">500RB</button></div>'+'<button class="submit" id="dpGo">KIRIM PERMINTAAN DEPOSIT</button>'+'<div class="status" id="dpStatus"></div>');
var q=document.querySelectorAll('#pageBody [data-amt]');for(var i=0;i<q.length;i++){q[i].onclick=function(){$('dpAmt').value=this.getAttribute('data-amt')}}$('dpQrisBtn').onclick=function(){openQris()};$('dpGo').onclick=async function(){var st=$('dpStatus'),ok=true;var ch=$('dpCh').value,ac=$('dpAcc').value.replace(/\D/g,''),amt=parseInt($('dpAmt').value.replace(/\D/g,''),10)||0;ok=rjpBad('dpF1',!!ch,ok);ok=rjpBad('dpF2',/^\d{6,20}$/.test(ac),ok);ok=rjpBad('dpF3',amt>=20000,ok);st.className='status';st.textContent='';if(!ok)return;st.textContent='Mengirim...';var r=await rjpApi('deposit',{channel:ch,account_no:ac,amount:amt});if(!r.ok){st.className='status err';st.textContent=r.error||'Gagal.';return}st.textContent='Permintaan '+r.reference+' dicatat. Lanjutkan ke LIVE CHAT untuk instruksi transfer.';setStatus('Deposit '+r.reference+' menunggu konfirmasi')}}
function openWithdraw(){if(!rjpTok()){openLogin();return}openPage('WITHDRAW','<div class="sec">TUJUAN WITHDRAW</div>'+'<div class="field"><label>NAMA ID AKUN</label><div class="val">'+rjpUser()+'</div></div>'+'<div class="field" id="wdF1"><label>BANK / E-WALLET</label><select id="wdCh" class="inp">'+rjpChannels()+'</select><div class="err">Pilih bank atau e-wallet.</div></div>'+'<div class="field" id="wdF2"><label>NOMOR REKENING PENERIMA</label><input id="wdAcc" class="inp" inputmode="numeric" placeholder="nomor rekening atau e-wallet"><div class="err">Nomor rekening 6-20 digit.</div></div>'+'<div class="sec">NOMINAL</div>'+'<div class="field" id="wdF3"><label>JUMLAH WITHDRAW</label><input id="wdAmt" class="inp" inputmode="numeric" placeholder="minimal 50000"><div class="err">Minimal withdraw Rp 50.000.</div></div>'+'<div class="field" id="wdF4"><label>PASSWORD</label><input id="wdPass" class="inp" type="password" placeholder="konfirmasi password"><div class="err">Password minimal 8 karakter.</div></div>'+'<button class="submit" id="wdGo">AJUKAN WITHDRAW</button>'+'<div class="status" id="wdStatus"></div>');
$('wdGo').onclick=async function(){var st=$('wdStatus'),ok=true;var ch=$('wdCh').value,ac=$('wdAcc').value.replace(/\D/g,''),amt=parseInt($('wdAmt').value.replace(/\D/g,''),10)||0,p=$('wdPass').value;ok=rjpBad('wdF1',!!ch,ok);ok=rjpBad('wdF2',/^\d{6,20}$/.test(ac),ok);ok=rjpBad('wdF3',amt>=50000,ok);ok=rjpBad('wdF4',p.length>=8,ok);st.className='status';st.textContent='';if(!ok)return;st.textContent='Mengirim...';var r=await rjpApi('withdraw',{channel:ch,account_no:ac,amount:amt,password:p});if(!r.ok){st.className='status err';st.textContent=r.error||'Gagal.';return}st.textContent='Permintaan '+r.reference+' dicatat. Saldo tersisa '+r.balance+'.';setStatus('Withdraw '+r.reference+' menunggu proses')}}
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
          for(var k=0;k<items.length;k++){items[k].classList.remove('on');items[k].removeAttribute('aria-current')}
          node.classList.add('on');node.setAttribute('aria-current','page');
          if(idx===0){closePage();window.scrollTo(0,0);return}
          if(idx===4){openProfile();return}if(idx===3){var _c=document.getElementById('btnChat');if(_c){_c.click();return}}if(idx===1){rjpHistoryPage();return}if(idx===2){(function(){var B=[{k:'TOX5',t:'ALL GAME TANPA BATAS WD',c:'Semua game TOX5 bisa dimainkan tanpa batas maksimal withdraw.',a:'#0b0b10',b:'#17576a',g:'#a8e7ed'},{k:'BONUS',t:'AUTO LANGSUNG MASUK',c:'Bonus otomatis masuk ke saldo, tanpa perlu klaim manual.',a:'#04140a',b:'#166534',g:'#4ade80'},{k:'SLOT',t:'GACOR HARI INI',c:'Rekomendasi slot RTP tinggi yang sedang ramai dimainkan.',a:'#1a0510',b:'#831843',g:'#f472b6'},{k:'LIVE CASINO',t:'DEALER PROFESIONAL',c:'Live casino 24 jam dengan dealer profesional dan meja lengkap.',a:'#050d1f',b:'#1e3a8a',g:'#60a5fa'},{k:'TEMBAK IKAN',t:'AUTO JACKPOT',c:'Tembak ikan multi-room, jackpot besar menanti setiap saat.',a:'#03161a',b:'#0e7490',g:'#22d3ee'},{k:'SPORTSBOOK',t:'PASARAN LENGKAP',c:'Taruhan bola dan e-sports dengan odds terbaik setiap hari.',a:'#1a0a03',b:'#9a3412',g:'#fb923c'},{k:'DEPOSIT',t:'QRIS 24 JAM',c:'Deposit QRIS dan e-wallet instan, proses hanya hitungan detik.',a:'#0d0620',b:'#5b21b6',g:'#a78bfa'},{k:'NEW MEMBER',t:'BONUS 100%',c:'Bonus new member 100% di depan khusus untuk member baru.',a:'#1a0505',b:'#991b1b',g:'#f87171'}];var h='<div style="padding:2px 0 6px">';h+='<div style="text-align:center;margin:2px 0 16px"><div style="font-size:10px;letter-spacing:.18em;color:#a8e7ed;font-weight:800">TOX5 &middot; ALL GAME</div><div style="font-size:20px;font-weight:900;margin-top:6px;line-height:1.15">TANPA BATAS WD</div><div style="font-size:13px;font-weight:900;color:#a8e7ed;margin-top:3px">BONUS AUTO LANGSUNG MASUK</div></div>';for(var i=0;i<B.length;i++){var x=B[i];h+='<div style="margin-bottom:12px;border-radius:14px;overflow:hidden;border:1px solid rgba(145,219,229,.32);background:linear-gradient(160deg,'+x.a+','+x.b+')">';h+='<div style="padding:16px 14px 14px;background:radial-gradient(130% 130% at 88% 0%,'+x.g+'55,transparent 62%)">';h+='<div style="font-size:10px;font-weight:900;letter-spacing:.16em;color:'+x.g+'">'+x.k+'</div>';h+='<div style="font-size:17px;font-weight:900;color:#fff;margin-top:6px;line-height:1.15">'+x.t+'</div>';h+='<div style="width:52px;height:3px;border-radius:2px;background:'+x.g+';margin-top:10px"></div></div>';h+='<div style="padding:10px 14px 14px;background:rgba(0,0,0,.38)"><div style="font-size:11.5px;line-height:1.5;color:#c9ccd4">'+x.c+'</div></div>';h+='</div>';}h+='</div>';openPage('PROMOSI',h);})();return}
          catPage(idx);
        });
      })(i,d);
    }
  }
  function fixNav(){
    var nv=document.querySelector('.nav');if(!nv)return;
    var its=nv.children;
    for(var q=0;q<its.length;q++){
      its[q].setAttribute('role','button');
      its[q].setAttribute('tabindex','0');
      its[q].setAttribute('aria-label',LBL[q]||'Menu '+(q+1));
      if(q===0&&its[q].classList.contains('on'))its[q].setAttribute('aria-current','page');
      if(its[q].getAttribute('data-keyboard-ready')!=='1'){
        its[q].setAttribute('data-keyboard-ready','1');
        its[q].addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();this.click()}});
      }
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
  var CATS=[['slot','SLOT','slot'],['live','CASINO','casino'],['LT','TOGEL','togel'],['SB','SPORTS','sports'],['FH','FISH HUNTER','fishing']];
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
    var existing=box.querySelectorAll('.cat-card');
    if(existing.length){
      CATS.forEach(function(c){
        var b=box.querySelector('.cat-card[data-code="'+c[0]+'"]');
        if(!b)return;
        b.classList.add('category-card');
        var icon=b.querySelector('.cat-icon-box');
        if(!icon)return;
        icon.innerHTML='';
        var svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
        svg.setAttribute('viewBox','0 0 64 48');
        svg.setAttribute('aria-hidden','true');
        svg.setAttribute('focusable','false');
        var use=document.createElementNS('http://www.w3.org/2000/svg','use');
        use.setAttribute('href','./category-icons.svg#'+c[2]);
        svg.appendChild(use);
        icon.appendChild(svg);
      });
      return;
    }
    if(box.getAttribute('data-cats')==='1')return;
    box.setAttribute('data-cats','1');
    box.innerHTML='';
    CATS.forEach(function(c){
      var b=el('div','pcard category-card');
      b.setAttribute('data-code',c[0]);
      b.setAttribute('data-title',c[1]);
      b.setAttribute('role','button');
      b.setAttribute('tabindex','0');
      b.setAttribute('aria-label','Buka kategori '+c[1]);
      var icon=el('div','ic');
      var svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
      svg.setAttribute('viewBox','0 0 64 48');
      svg.setAttribute('aria-hidden','true');
      svg.setAttribute('focusable','false');
      var use=document.createElementNS('http://www.w3.org/2000/svg','use');
      use.setAttribute('href','./category-icons.svg#'+c[2]);
      svg.appendChild(use);
      icon.appendChild(svg);
      b.appendChild(icon);
      b.appendChild(el('div','nm',c[1]));
      b.appendChild(el('div','st','BUKA'));
      b.onclick=function(){catOpen(c[0],c[1])};
      b.onkeydown=function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();this.click()}};
      box.appendChild(b);
    });
  }
  paintCats();
  window.__catOpen=catOpen;
  window.__catSel=function(el){var p=document.querySelectorAll('#cats .category-card');for(var i=0;i<p.length;i++)p[i].classList.remove('active');if(el)el.classList.add('active');catOpen(el.getAttribute('data-code'),el.getAttribute('data-title'))};
  var categoryButtons=document.querySelectorAll('#cats .category-card');
  for(var ci=0;ci<categoryButtons.length;ci++){
    var category=categoryButtons[ci];
    category.setAttribute('role','button');
    category.setAttribute('tabindex','0');
    category.setAttribute('aria-label','Buka kategori '+(category.getAttribute('data-title')||'game'));
    category.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();this.click()}});
  }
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



