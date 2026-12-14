/* ===== CONFIG (public by design; data protected by RLS) ===== */
const CFG={url:'https://xtuzvmgmgmxnxmbwklio.supabase.co',key:'sb_publishable_iWKfa5n_t27lmx_iME0tWg_XTbVeeMZ'};
const RECOVERY_LINK=/[#&?]type=recovery/.test(location.hash+location.search);
let sb=null,cfgErr='';
try{
 if(!/^https:\/\/.+/.test(CFG.url)||/PASTE/.test(CFG.url+CFG.key))throw new Error('Supabase URL / key not set. Edit the CFG line in app.js.');
 if(typeof supabase==='undefined')throw new Error('Supabase library could not load (check your internet / ad-blocker).');
 sb=supabase.createClient(CFG.url,CFG.key)
}catch(err){cfgErr=err.message}

const MAX=20*1024*1024,
MAGIC={pdf:['25504446'],png:['89504e47'],jpeg:['ffd8ff'],jpg:['ffd8ff'],doc:['d0cf11e0'],ppt:['d0cf11e0'],xls:['d0cf11e0'],docx:['504b0304'],pptx:['504b0304'],xlsx:['504b0304'],zip:['504b0304']};

/* ===== EDITABLE SITE TEXT ===== */
const DEF={
 site_name:{en:'HND Mechanical Engineering'},site_suffix:{en:''},site_tagline:{en:'Colombo 15'},logo_image:{en:''},
 nav_home:{en:'Home',si:'මුල් පිටුව'},nav_about:{en:'About',si:'අප ගැන'},nav_notes:{en:'Study Notes',si:'අධ්‍යයන සටහන්'},
 nav_notices:{en:'Notices',si:'දැන්වීම්'},nav_contact:{en:'Contact',si:'අප අමතන්න'},nav_admin:{en:'Admin',si:'පරිපාලක'},
 hero_title:{en:'Engineering notes for every HNDE student',si:'සෑම HNDE ශිෂ්‍යයෙකුටම ඉංජිනේරු සටහන්'},
 hero_sub:{en:'Free Mechanical Engineering study notes, organised by academic year and subject.',si:'වසර සහ විෂය අනුව සංවිධානය කළ යාන්ත්‍රික ඉංජිනේරු අධ්‍යයන සටහන්.'},
 btn_browse:{en:'Browse notes',si:'සටහන් බලන්න'},
 course_title:{en:'Mechanical Engineering'},
 course_desc:{en:'The HND in Engineering (Mechanical) covers thermodynamics, fluid mechanics, machine design, manufacturing technology, engineering mathematics and workshop practice across four academic years.'},
 pick_year:{en:'Choose your academic year',si:'ඔබේ අධ්‍යයන වසර තෝරන්න'},latest:{en:'Latest notices',si:'නවතම දැන්වීම්'},
 y1:{en:'1st Year',si:'1 වසර'},y2:{en:'2nd Year',si:'2 වසර'},y3:{en:'3rd Year',si:'3 වසර'},y4:{en:'Final Year',si:'අවසාන වසර'},
 about_title:{en:'About',si:'අප ගැන'},
 about_text:{en:'HNDE.lk is a student-run portal that shares lecture notes, past papers and announcements for the Higher National Diploma in Engineering (Mechanical).'},
 about_heading:{en:'Welcome to the Department of Mechanical Engineering'},
 about_text2:{en:'We focus on theoretical knowledge and practical experience, helping students develop strong technical skills and professional confidence.'},
 about_image:{en:''},course_img1:{en:''},course_img2:{en:''},course_img3:{en:''},
 about_vision_title:{en:'Our Vision',si:'අපගේ දැක්ම'},about_vision:{en:'To become a leading center for technical education and excellence in Mechanical Engineering.'},
 about_mission_title:{en:'Our Mission',si:'අපගේ මෙහෙවර'},about_mission:{en:'To provide quality education and practical training for future engineering professionals.'},
 contact_title:{en:'Contact',si:'අප අමතන්න'},contact_email:{en:'isharadilshanb35@gmail.com'},
 footer_text:{en:'Higher National Diploma in Engineering · Mechanical Engineering'}
};
const LONG=['hero_sub','course_desc','about_text','about_vision','about_mission','footer_text'];
const HIDDEN=['about_title','about_heading','about_text','about_text2','about_image','course_img1','course_img2','course_img3','logo_image','site_name','site_suffix','site_tagline'];
const U={en:{search:'Search…',dl:'Download',pv:'Preview',none:'Nothing here yet.',root:'All years'},si:{search:'සොයන්න…',dl:'බාගන්න',pv:'පෙරදසුන',none:'තවම කිසිවක් නැත.',root:'සියලු වසර'}};
const USER_FMT=/^COL\/ME\/\d{4}\/F\/\d{3,}$/,USER_EX='COL/ME/2025/F/001';
const EMAIL_FMT=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SIZES={q:'Quarter (1/4 width)',s:'Small (1/3 width)',m:'Medium (1/2 width)',t:'Wide (2/3 width)',l:'Large (full width)',c:'Custom width (%)'};
const HOVERS={none:'No animation',lift:'Lift up + shadow',zoom:'Zoom the image',glow:'Accent glow',tilt:'3D tilt',bar:'Accent bar underline'};
const ALIGNS={left:'Left',center:'Centre',right:'Right'};
const PAGES={home:'Home page',about:'About page',notes:'Study Notes – main page only',y1:'Study Notes › 1st Year page',y2:'Study Notes › 2nd Year page',y3:'Study Notes › 3rd Year page',y4:'Study Notes › 4th Year page',both:'Home + About'};
const STYLES={gradient:'Gradient (accent → main colour)',outline:'Outline (accent border, transparent)',center:'Centred (centred text)',sider:'Side by side (image right, text left)',quote:'Quote (big quote mark, italic)',card:'Card (top border)',panel:'Panel (side border, like Vision / Mission)',dark:'Dark navy box',soft:'Soft cyan tint',plain:'Plain (no border, no background)',side:'Side by side (image left, text right)',over:'Text over image'};
const IMG_ACCEPT='.png,.jpeg,.jpg,image/png,image/jpeg',FILE_ACCEPT='.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.png,.jpeg,.jpg,.zip',PREVIEWABLE=['pdf','png','jpeg','jpg','doc','docx','ppt','pptx','xls','xlsx'];

/* ===== STATE & HELPERS ===== */
let ISADMIN=false,SESSION=null,stats=null,authMode='login',recovering=RECOVERY_LINK,loginMsg='',lang=localStorage.getItem('lang')||'en',tab='files',editId=null,editBlk=null,editNav=null,editPg=null,presetPage='',flash='',flashT='ok',notesOpen=false,adm={year:1,fid:null};
const S={settings:{},folders:[],notes:[],notices:[],blocks:[],pages:[],menu:[]};
const $=s=>document.querySelector(s),app=$('#app');
const tx=k=>S.settings[k]?.[lang]||S.settings[k]?.en||DEF[k]?.[lang]||DEF[k]?.en||'';
const u=k=>U[lang][k]||U.en[k];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=d=>new Date(d).toLocaleDateString('en-GB');
const ext=p=>(p||'').split('.').pop().toLowerCase();
const pub=p=>sb.storage.from('notes').getPublicUrl(p).data.publicUrl;
const pathOf=url=>{const m=(url||'').split('/notes/');return m[1]?decodeURIComponent(m[1].split('?')[0]):''};
const get=async(tb,col,asc)=>{const{data,error}=await sb.from(tb).select('*').order(col,{ascending:!!asc});if(error)console.error(tb,error);return data||[]};

async function load(){
 const[a,b,c,d,e,f,g]=await Promise.all([get('settings','key',1),get('folders','name',1),get('notes','created_at',0),get('notices','created_at',0),get('blocks','sort_order',1),get('pages','sort_order',1),get('menu_items','sort_order',1)]);
 S.settings=Object.fromEntries(a.map(r=>[r.key,r]));S.folders=b;S.notes=c;S.notices=d;S.blocks=e;S.pages=f;S.menu=g
}
async function checkAdmin(){ISADMIN=false;if(!SESSION)return;const{data}=await sb.from('admins').select('user_id').maybeSingle();ISADMIN=!!data}
async function loadStats(){const{data,error}=await sb.rpc('visit_stats');if(error)console.error('visit_stats',error);stats=data||null}
async function recordVisit(){
 if(sessionStorage.getItem('visited'))return;sessionStorage.setItem('visited','1');
 let vid='';try{vid=localStorage.getItem('vid')||'';if(!vid){vid=crypto.randomUUID();localStorage.setItem('vid',vid)}}catch(e){vid=crypto.randomUUID()}
 const row={visitor_id:vid};if(SESSION)row.user_id=SESSION.user.id;
 const{error}=await sb.from('visits').insert(row);if(error)console.error('visit',error)
}
const folder=id=>S.folders.find(f=>f.id==id);
const kids=id=>S.folders.filter(f=>(f.parent_id||null)===id);
const subtree=id=>[id,...kids(id).flatMap(k=>subtree(k.id))];
const crumbPath=id=>{const p=[];while(id){const f=folder(id);if(!f)break;p.unshift(f);id=f.parent_id}return p};
const fullName=id=>crumbPath(id).map(f=>f.name).join(' / ');
const yl=y=>tx('y'+y);

/* ===== THEME ===== */
const THEME_DEF={navy:'#0a1f44',navy2:'#13306a',cyan:'#22d3ee'};
const THEME_PRESETS={
 default:{n:'Navy & Cyan',...THEME_DEF},
 forest:{n:'Forest',navy:'#0b3d2e',navy2:'#14634a',cyan:'#34d399'},
 crimson:{n:'Crimson',navy:'#4a0d1a',navy2:'#7f1d2d',cyan:'#fb7185'},
 violet:{n:'Violet',navy:'#2e1065',navy2:'#4c1d95',cyan:'#c4b5fd'},
 sunset:{n:'Sunset',navy:'#431407',navy2:'#7c2d12',cyan:'#fb923c'},
 mono:{n:'Black & White',navy:'#0a0a0a',navy2:'#262626',cyan:'#d4d4d4'}
};
const hexOk=h=>/^#[0-9a-f]{6}$/i.test(h||'');
const lum=h=>{if(!hexOk(h))return 0;const n=parseInt(h.slice(1),16),c=[n>>16&255,n>>8&255,n&255].map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const txtOn=h=>lum(h)>.4?'#101828':'#ffffff';
const savedTheme=()=>{let t={};try{t=JSON.parse(S.settings.theme?.en||'{}')}catch(e){}return{...THEME_DEF,...t}};
const applyTheme=t=>{const r=document.documentElement.style;for(const k of['navy','navy2','cyan'])if(hexOk(t[k]))r.setProperty('--'+k,t[k]);r.setProperty('--onc',txtOn(hexOk(t.cyan)?t.cyan:THEME_DEF.cyan))};
const placesOf=b=>String(b.page||'').split(',').map(x=>x.trim()).filter(Boolean).flatMap(x=>x==='both'?['home','about']:[x]);
const boxAttr=b=>{
 const p=[];
 if(hexOk(b.accent_color))p.push('--cyan:'+b.accent_color);
 if(hexOk(b.bg_color))p.push('background:'+b.bg_color,'--bt:'+txtOn(b.bg_color));
 if(b.size==='c'&&+b.width_pct>=10)p.push('--w:'+Math.min(100,+b.width_pct)+'%');
 if(+b.box_h>0)p.push('min-height:'+Math.min(1200,+b.box_h)+'px');
 if(b.align==='center')p.push('margin-inline:auto');else if(b.align==='right')p.push('margin-left:auto');
 return p.length?` style="${p.join(';')}"${hexOk(b.bg_color)?' data-cbg="1"':''}`:''
};
const imgSt=(b,st)=>{
 if(st==='over')return'';
 const p=[],w=+b.img_w,h=+b.img_h,side=st==='side'||st==='sider';
 if(w>0&&w<100){p.push('width:'+w+'%');if(!side)p.push('margin-inline:auto')}
 if(h>0)p.push('height:'+Math.min(1000,h)+'px');
 if(b.img_fit==='contain')p.push('object-fit:contain');
 return p.length?` style="${p.join(';')}"`:''
};
const clamp=(x,a,b,d)=>{x=+x;return isFinite(x)&&x>0?Math.min(b,Math.max(a,x)):d};
const aboutCfg=()=>{let c={};try{c=JSON.parse(S.settings.about_cfg?.en||'{}')}catch(e){}return{w:clamp(c.w,30,100,100),h:clamp(c.h,120,900,430),fit:c.fit==='contain'?'contain':'cover'}};
const aboutLay=()=>{let c={};try{c=JSON.parse(S.settings.about_layout?.en||'{}')}catch(e){}return{pos:['right','left','top','bottom','none'].includes(c.pos)?c.pos:'right',align:['left','center','right'].includes(c.align)?c.align:'left',size:Math.round(clamp(c.size,13,26,16)),hh:!!c.hh,h2:!!c.h2}};
const logoCfg=()=>{let c={};try{c=JSON.parse(S.settings.logo_cfg?.en||'{}')}catch(e){}return{h:clamp(c.h,24,120,46)}};
const gearCfg=()=>{let c={};try{c=JSON.parse(S.settings.gear_cfg?.en||'{}')}catch(e){}return{show:c.show!==false,c1:hexOk(c.c1)?c.c1:'',c2:hexOk(c.c2)?c.c2:'',speed:clamp(c.speed,8,200,60),size:clamp(c.size,120,520,320),rev:!!c.rev}};
const gearHtml=(g=gearCfg())=>{
 if(!g.show)return'';
 const a=hexOk(g.c1)?g.c1:'var(--cyan)',b=hexOk(g.c2)?g.c2:a;
 return`<svg class="gear" viewBox="0 0 200 200" fill="none" aria-hidden="true" style="--gs:${g.size}px;animation-duration:${g.speed}s${g.rev?';animation-direction:reverse':''}"><circle cx="100" cy="100" r="78" stroke-width="22" stroke-dasharray="15.3 15.3" style="stroke:${a}"/><circle cx="100" cy="100" r="66" stroke-width="3" style="stroke:${b}"/><circle cx="100" cy="100" r="30" stroke-width="3" style="stroke:${b}"/><circle cx="100" cy="100" r="8" stroke-width="3" style="stroke:${b}"/></svg>`
};
const gearFromForm=f=>{const v=Object.fromEntries(new FormData(f)),auto=!!v.g_auto;return{show:!!v.g_show,c1:auto?'':v.g_c1,c2:auto?'':v.g_c2,speed:+v.g_speed,size:+v.g_size,rev:!!v.g_rev}};
const aboutGallery=()=>{let c={};try{c=JSON.parse(S.settings.about_gallery?.en||'{}')}catch(e){}return{urls:Array.isArray(c.urls)?c.urls.filter(x=>typeof x==='string'&&/^https?:\/\//i.test(x)):[],h:clamp(c.h,80,700,200),cols:Math.round(clamp(c.cols,1,6,3)),fit:c.fit==='contain'?'contain':'cover'}};
const placeGroups=()=>{
 const inMenu=new Set(S.menu.filter(m=>m.kind==='page').map(m=>m.page_id)),bar=[];
 navEntries().forEach(e=>{
  if(e.kind==='b'){const k=e.key.slice(2);if(k!=='admin')bar.push([k,tx(e.t)||k])}
  else if(e.m.kind==='page'){const p=pageBy(e.m.page_id);if(p)bar.push(['pg_'+p.slug,p.title])}
 });
 return[
  ['Menu bar pages (same order as the menu)',bar],
  ['Study Notes › years',[1,2,3,4].map(y=>['y'+y,yl(y)+' page'])],
  ['Other pages (not in the menu)',S.pages.filter(p=>!inMenu.has(p.id)).map(p=>['pg_'+p.slug,p.title])],
  ['Everywhere',[['all','All pages (site-wide)']]]
 ]};
const pageLabel=b=>{const m={};placeGroups().forEach(([,it])=>it.forEach(([k,l])=>m[k]=l));return placesOf(b).map(k=>m[k]||k).join(', ')||'—'};
let bpUrl='',bpFile=null;

/* ===== CUSTOM PAGES + MENU ===== */
const safeUrl=x=>/^(https?:\/\/|#\/|mailto:)/i.test(x||'')?x:'';
const slugify=x=>(x||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,40);
const pageBy=id=>S.pages.find(p=>p.id==id);
const pageOpts=()=>({...PAGES,...Object.fromEntries(S.pages.map(p=>['pg_'+p.slug,'Page › '+p.title]))});
const menuHref=m=>{
 if(m.kind==='page'){const p=pageBy(m.page_id);return p&&p.is_published!==false&&(SESSION||p.is_public)?'#/p/'+p.slug:''}
 return safeUrl(m.url)
};
const BUILTIN_NAV=[['home','','nav_home'],['about','about','nav_about'],['notes','notes','nav_notes'],['notices','notices','nav_notices'],['contact','contact','nav_contact'],['admin','admin','nav_admin']];
const navCfg=()=>{try{const c=JSON.parse(S.settings.nav_cfg?.en||'{}');return{order:Array.isArray(c.order)?c.order:[],hidden:Array.isArray(c.hidden)?c.hidden:[]}}catch(e){return{order:[],hidden:[]}}};
const navEntries=()=>{
 const all=[...BUILTIN_NAV.map(([k,h,t])=>({key:'b:'+k,kind:'b',h,t})),...S.menu.map(m=>({key:'m:'+m.id,kind:'m',m}))];
 const pos=Object.fromEntries(all.map((x,i)=>[x.key,i])),{order}=navCfg(),idx=k=>{const i=order.indexOf(k);return i<0?1e6+pos[k]:i};
 return all.sort((a,b)=>idx(a.key)-idx(b.key))
};
const navHtml=()=>{
 if(recovering)return'';
 const{hidden}=navCfg();
 return navEntries().map(e=>{
  if(e.kind==='b'){const k=e.key.slice(2);
   if(!SESSION&&!['home','about','notes'].includes(k))return'';
   if(k==='admin'&&!ISADMIN)return'';
   if(k!=='admin'&&hidden.includes(e.key))return'';
   return`<a class="l" href="#/${e.h}">${esc(tx(e.t))}</a>`}
  const m=e.m,h=menuHref(m);if(!h)return'';
  const t=(lang==='si'&&m.label_si)?m.label_si:m.label,nt=m.kind!=='page'&&m.new_tab!==false&&!/^mailto:/i.test(h);
  return`<a class="l" href="${esc(h)}"${nt?' target="_blank" rel="noopener noreferrer"':''}>${esc(t)}</a>`
 }).join('')
};
const saveNav=async patch=>{const c={...navCfg(),...patch};const{error}=await sb.from('settings').upsert({key:'nav_cfg',en:JSON.stringify(c),si:''});if(!fail(error))done()};
function navOrderHtml(){
 const ents=navEntries(),{hidden}=navCfg();
 return`<h3 class="sec">3. Menu bar order</h3><p class="mut">This is how the top bar is arranged. Use ↑ ↓ to change the position of any item, including the built-in ones. New items are added at the end.</p><div class="list">${ents.map(e=>{
  const bi=e.kind==='b',k=e.key.slice(2),hid=bi&&hidden.includes(e.key);
  const label=bi?tx(e.t):e.m.label,sub=bi?('Built-in'+(k==='admin'?' · only admins see it':'')+(hid?' · Hidden':'')):(e.m.kind==='page'?'Page → '+(pageBy(e.m.page_id)?.title||'(missing page)'):(e.m.url||'')+(e.m.new_tab===false?'':' · new tab'));
  return`<div class="card note"><div><h4>${esc(label)}</h4><span class="mut">${esc(sub)}</span></div><div class="acts"><button class="s dk" data-act="mnup" data-v="${esc(e.key)}" aria-label="Move up">↑</button><button class="s dk" data-act="mndn" data-v="${esc(e.key)}" aria-label="Move down">↓</button>${bi&&k!=='admin'?`<button class="s dk" data-act="nvhide" data-v="${esc(e.key)}">${hid?'Show':'Hide'}</button>`:''}${bi?'':`<button class="s" data-act="mned" data-v="${e.m.id}">Edit</button><button class="s d" data-act="mndel" data-v="${e.m.id}">Delete</button>`}</div></div>`}).join('')}</div>`
}

const customPage=slug=>{
 const pg=S.pages.find(x=>x.slug===slug&&x.is_published!==false);
 if(!pg)return`<section class="wrap"><h2>Page not found</h2><p class="mut">This page does not exist or is not published.</p><p><a class="btn" href="#/">Home</a></p></section>`;
 const bx=blocksOn('pg_'+slug),t=(lang==='si'&&pg.title_si)?pg.title_si:pg.title,i=(lang==='si'&&pg.intro_si)?pg.intro_si:pg.intro;
 document.title=t+' · '+tx('site_name');
 return`<section class="wrap"><h2>${esc(t)}</h2>${i?`<p style="max-width:70ch;white-space:pre-line">${esc(i)}</p>`:''}</section>${bx?`<section class="alt-bg"><div class="wrap">${bx}</div></section>`:''}`
};

/* ===== COURSE SECTION (one image, adjustable) ===== */
const courseImg=()=>S.settings.course_img?.en||S.settings.course_img1?.en||'';
const courseCfg=()=>{let c={};try{c=JSON.parse(S.settings.course_cfg?.en||'{}')}catch(e){}return{w:Math.min(100,Math.max(20,+c.w||45)),h:Math.min(700,Math.max(100,+c.h||320)),fit:c.fit==='contain'?'contain':'cover',pos:['right','left','top','bottom'].includes(c.pos)?c.pos:'right'}};
const courseBlock=(img=courseImg(),cc=courseCfg(),t=tx('course_title'),d=tx('course_desc'))=>{
 const side=cc.pos==='right'||cc.pos==='left',w=side?Math.min(cc.w,70):cc.w;
 return`<div class="course${img?' has-img pos-'+cc.pos:''}" style="--cw:${w}%"><div class="course-txt"><h2>${esc(t)}</h2><p style="max-width:70ch">${esc(d)}</p></div>${img?`<div class="course-img"><img src="${esc(img)}" alt="${esc(t)}" style="height:${cc.h}px;object-fit:${cc.fit}"></div>`:''}</div>`
};

/* ===== GUEST PREVIEW (20 seconds, then log in / register) ===== */
const GUEST_SECS=20;let guestWall=false,guestTimer=null;
const guestLeft=()=>{let g=+sessionStorage.getItem('gstart');if(!g){g=Date.now();sessionStorage.setItem('gstart',g)}return Math.max(0,GUEST_SECS-Math.floor((Date.now()-g)/1000))};
const guestBar=()=>`<div class="guest-bar"><span>🔒 Study notes are for registered students. Free preview: <b id="cd">${guestLeft()}</b>s left.</span><span class="acts"><a class="btn s" href="#/login">Log in</a><a class="btn s" href="#/register">Register</a></span></div>`;
const startGuest=()=>{if(guestTimer)return;guestTimer=setInterval(()=>{if(SESSION){clearInterval(guestTimer);guestTimer=null;return}const l=guestLeft(),c=$('#cd');if(c)c.textContent=l;if(l<=0){clearInterval(guestTimer);guestTimer=null;guestWall=true;route()}},1000)};
const syncMode=()=>{const p=location.hash.slice(2).split('/')[0];if(p==='login')authMode='login';if(p==='register')authMode='signup'};

async function magicOk(f,x){const h=[...new Uint8Array(await f.slice(0,4).arrayBuffer())].map(n=>n.toString(16).padStart(2,'0')).join('');return(MAGIC[x]||[]).some(m=>h.startsWith(m))}
async function imgErr(file,maxMB){
 const x=ext(file.name);
 if(!['png','jpeg','jpg'].includes(x))return'Choose a PNG or JPG image.';
 if(file.size>maxMB*1024*1024)return`Image must be smaller than ${maxMB} MB.`;
 if(!await magicOk(file,x))return'Image content does not match its file extension.';
 return''
}

/* ===== SITE CHROME (header + footer) ===== */
function chrome(){
 applyTheme(savedTheme());const dark=document.documentElement.dataset.theme==='dark';
 const name=tx('site_name')+tx('site_suffix'),
  r=S.settings.site_tagline,
  tag=r?((lang==='si'&&r.si)?r.si:r.en):DEF.site_tagline.en,
  logo=S.settings.logo_image?.en;
 $('#nav').innerHTML=`<a class="logo" href="#/">${logo?`<img class="logo-img" src="${esc(logo)}" alt="Logo" style="height:${logoCfg().h}px">`:''}<span class="logo-txt"><span class="l1">${esc(name)}</span>${tag?`<span class="l2">${esc(tag)}</span>`:''}</span></a>`+
 navHtml()+`<button class="alt" id="th" aria-label="Light / dark mode" title="Light / dark mode">${dark?'☀️':'🌙'}</button><button class="alt" id="lg" aria-label="Language">සිං / EN</button>`+(SESSION?`<button class="alt" id="lo">Log out</button>`:`<a class="btn s" href="#/login">Log in / Register</a>`);
 $('#foot').innerHTML=`
<p><b>${esc(name)}</b> – ${esc(tx('footer_text'))}</p>
<p>© ${new Date().getFullYear()} ${esc(name)}${tag?' · '+esc(tag):''} · Sri Lanka</p>
${stats?`<p>👁 Visits: <b>${stats.total}</b> · Visitors: <b>${stats.unique}</b> · Members: <b>${stats.users}</b></p>`:''}
<p>Developed by <b>Ishara Dilshan</b></p>`;
 document.title=name;document.documentElement.lang=lang
}

/* ===== CONTENT BOXES (flex) ===== */
const fileBtn=b=>{
 const lk=/^https?:\/\//i.test(b.link_url||'')?b.link_url:'';
 if(!b.file_url&&!lk)return'';
 const x=b.file_url?ext(b.file_path||pathOf(b.file_url)):'',ic={pdf:'📄',png:'🖼️',jpeg:'🖼️',jpg:'🖼️',zip:'🗜️'}[x]||'📎';
 return`<p class="blk-files">${b.file_url&&b.id&&PREVIEWABLE.includes(x)?`<button type="button" class="s" data-act="bpv" data-v="${esc(b.id)}">👁 ${u('pv')}</button>`:''}${b.file_url?`<a class="btn s" target="_blank" rel="noopener" href="${esc(b.file_url)}" download>${ic} ${u('dl')}${x?' ('+esc(x.toUpperCase())+')':''}</a>`:''}${lk?`<a class="btn s" target="_blank" rel="noopener noreferrer" href="${esc(lk)}">🔗 ${esc(b.link_label||'Open link')}</a>`:''}</p>`
};
const blockCard=b=>{
 const t=(lang==='si'&&b.title_si)?b.title_si:b.title,d=(lang==='si'&&b.body_si)?b.body_si:b.body,st=STYLES[b.style]?b.style:'card',sz=SIZES[b.size]?b.size:'m',hv=HOVERS[b.hover]?b.hover:'none';
 return`<article class="blk${st==='panel'?' pnl':''} st-${st} blk-${sz} hv-${hv}"${boxAttr(b)}>${b.image_url?`<img src="${esc(b.image_url)}" alt="${esc(t)}" loading="lazy"${imgSt(b,st)}>`:''}<div class="blk-in">${t||b.icon?`<h3>${b.icon?esc(b.icon)+' ':''}${esc(t)}</h3>`:''}${d?`<p>${esc(d)}</p>`:''}${fileBtn(b)}</div></article>`
};
const blocksOn=page=>{
 const a=S.blocks.filter(b=>{const pl=placesOf(b);return(pl.includes(page)||pl.includes('all'))&&b.is_published!==false}).sort((x,y)=>(x.sort_order||0)-(y.sort_order||0));
 if(!a.length)return '';
 const groups=[...new Set(a.map(b=>(b.group_name||'').trim()))];
 return groups.map(group=>{
  const items=a.filter(b=>(b.group_name||'').trim()===group);
  return `<div class="block-group">${group?`<h2>${esc(group)}</h2>`:''}<div class="blocks">${items.map(blockCard).join('')}</div></div>`
 }).join('')
};

/* ===== PUBLIC SECTIONS ===== */
const gear=`<svg class="gear" viewBox="0 0 200 200" fill="none" stroke="#22d3ee" aria-hidden="true"><circle cx="100" cy="100" r="78" stroke-width="22" stroke-dasharray="15.3 15.3"/><circle cx="100" cy="100" r="66" stroke-width="3"/><circle cx="100" cy="100" r="30" stroke-width="3"/><circle cx="100" cy="100" r="8" stroke-width="3"/></svg>`;
const years=()=>`<div class="grid">${[1,2,3,4].map(y=>`<a class="yr" href="#/notes/${y}"><h3>${esc(yl(y))}</h3><span>${esc(tx('course_title'))}</span></a>`).join('')}</div>`;
const noticeList=a=>a.length?`<div class="list">${a.map(n=>`<div class="card"><h4 style="margin:0">${esc(n.title)}</h4><p class="mut" style="margin:4px 0">${fmt(n.created_at)}</p><p style="margin:0">${esc(n.body)}</p></div>`).join('')}</div>`:`<p class="mut">${u('none')}</p>`;

const home=()=>{const bx=blocksOn('home');return`<section class="hero"><div class="wrap${gearCfg().show?'':' nogear'}"><div><h1>${esc(tx('hero_title'))}</h1><p>${esc(tx('hero_sub'))}</p><a class="btn" href="#/notes">${esc(tx('btn_browse'))}</a></div>${gearHtml()}</div></section>
<section class="wrap">${courseBlock()}</section>
${bx?`<section class="alt-bg"><div class="wrap">${bx}</div></section>`:''}
<section class="${bx?'wrap':'alt-bg'}">${bx?'':'<div class="wrap">'}<h2>${esc(tx('pick_year'))}</h2>${years()}${bx?'':'</div>'}</section>
<section class="${bx?'alt-bg':'wrap'}">${bx?'<div class="wrap">':''}<h2>${esc(tx('latest'))}</h2>${noticeList(S.notices.slice(0,3))}<p><a href="#/notices">${esc(tx('nav_notices'))}</a></p>${bx?'</div>':''}</section>
<section class="${bx?'wrap':'alt-bg'}">${bx?'':'<div class="wrap">'}<h2>${esc(tx('contact_title'))}</h2><p>${esc(tx('contact_email'))} · Sri Lanka</p>${bx?'':'</div>'}</section>`};

const about=()=>{const bx=blocksOn('about'),L=aboutLay(),c=aboutCfg(),hd=tx('about_heading'),t1=tx('about_text'),t2=tx('about_text2');return`<section class="wrap">
  <h2>${esc(tx('about_title'))}</h2>
  <div class="about-layout pos-${L.pos}">
    <div class="about-text" style="text-align:${L.align};font-size:${L.size}px">
      ${hd&&!L.hh?`<h3>${esc(hd)}</h3>`:''}
      ${t1?`<p>${esc(t1)}</p>`:''}
      ${t2&&!L.h2?`<p>${esc(t2)}</p>`:''}
      ${bx?`<div style="margin-top:20px;text-align:left;font-size:16px">${bx}</div>`:''}
    </div>
    ${L.pos==='none'?'':`<div class="about-photo"><img src="${esc(tx('about_image')||'images/about-image.png')}" alt="About" style="width:${c.w}%;height:${c.h}px;object-fit:${c.fit};margin-inline:auto"></div>`}
  </div>
  ${(()=>{const g=aboutGallery();return g.urls.length?`<div class="about-gallery" style="grid-template-columns:repeat(${g.cols},minmax(0,1fr))">${g.urls.map(x=>`<img src="${esc(x)}" alt="" loading="lazy" style="height:${g.h}px;object-fit:${g.fit}">`).join('')}</div>`:''})()}
</section>`};

const sec=k=>{const b=blocksOn(k);return b?`<section class="alt-bg"><div class="wrap">${b}</div></section>`:''};
const noticesPage=()=>`<section class="wrap"><h2>${esc(tx('nav_notices'))}</h2>${noticeList(S.notices)}</section>${sec('notices')}`;
const contact=()=>`<section class="wrap"><h2>${esc(tx('contact_title'))}</h2><form id="cf" style="max-width:520px"><label>Name<input name="name" required maxlength="100"></label><label>Email<input name="email" type="email" required maxlength="150"></label><label>Message<textarea name="message" rows="5" required maxlength="2000"></textarea></label><button>Send message</button> <span id="st"></span></form></section>${sec('contact')}`;

function notesPage(y,fid){
 const bx=!y?blocksOn('notes'):(!fid?blocksOn('y'+(+y)):blocksOn('f'+(+fid)));
 if(!y)return`<section class="wrap"><h2>${esc(tx('nav_notes'))}</h2>${years()}</section>${bx?`<section class="alt-bg"><div class="wrap">${bx}</div></section>`:''}`;
 y=+y;fid=fid?+fid:null;
 const fo=S.folders.filter(f=>f.year===y&&(f.parent_id||null)===fid),no=S.notes.filter(n=>n.year===y&&(n.folder_id||null)===fid&&n.is_published!==false);
 const crumb=`<p class="crumb"><a href="#/notes">${esc(tx('nav_notes'))}</a> › <a href="#/notes/${y}">${esc(yl(y))}</a>${crumbPath(fid).map(f=>` › <a href="#/notes/${y}/${f.id}">${esc(f.name)}</a>`).join('')}</p>`;
 return`<section class="wrap"><h2>${esc(fid&&folder(fid)?folder(fid).name:yl(y))}</h2>${crumb}
 <input id="q" placeholder="${u('search')}" aria-label="Search">
 ${fo.length?`<div class="grid">${fo.map(f=>`<a class="yr fold" data-s="${esc(f.name.toLowerCase())}" href="#/notes/${y}/${f.id}"><h3>📁 ${esc(f.name)}</h3><span>${S.notes.filter(n=>subtree(f.id).includes(n.folder_id)&&n.is_published!==false).length} files</span></a>`).join('')}</div>`:''}
 <div class="list" style="margin-top:16px">${no.map(n=>`<div class="card note" data-s="${esc((n.title+' '+(n.description||'')).toLowerCase())}"><div><h4>${n.file_path?`<a href="#" data-act="pv" data-v="${n.id}">${esc(n.title)}</a>`:esc(n.title)}</h4><p class="mut" style="margin:2px 0">${esc(n.description)}</p><p class="mut" style="margin:0">${fmt(n.created_at)}</p></div>${n.file_path?`<div class="acts"><button data-act="pv" data-v="${n.id}">👁 ${u('pv')}</button><a class="btn alt dkb" target="_blank" rel="noopener" href="${esc(pub(n.file_path))}" download>${u('dl')}</a></div>`:''}</div>`).join('')}</div>
 ${!fo.length&&!no.length?`<p class="mut">${u('none')}</p>`:''}</section>${bx?`<section class="alt-bg"><div class="wrap">${bx}</div></section>`:''}`
}

/* ===== AUTH & ADMIN SECTION ===== */
const authPage=()=>{
 const lg=authMode==='login',fg=authMode==='forgot';
 if(fg)return`<section class="wrap"><div class="card authbox">
  <h2>Forgot password</h2>
  <p class="mut">Enter your username (${USER_EX}) or your email. We will send a password reset link to the email address of your account.</p>
  <form id="fp">
   <label>Username or Email<input name="username" required maxlength="150" placeholder="${USER_EX} or name@example.com" autocomplete="username"></label>
   <button>Send reset link</button> <span id="st"></span>
  </form>
  <p style="margin:14px 0 0"><a href="#" data-act="amode" data-v="login">← Back to log in</a></p>
 </div></section>`;
 return`<section class="wrap"><div class="card authbox">
  <h2>${lg?'Log in':'Create account'}</h2>
  ${!SESSION&&guestWall?'<p class="err">Your free preview has ended. Please log in or register to continue.</p>':''}
  <p class="mut">${lg?'Enter your username (or email) and password to view the notes.':`Enter your student ID (${USER_EX}), email address, and password (at least 6 characters).`}</p>
  <div class="tabs">
   <button class="tab ${lg?'on':''}" data-act="amode" data-v="login">Log in</button>
   <button class="tab ${lg?'':'on'}" data-act="amode" data-v="signup">Sign up</button>
  </div>
  <form id="${lg?'af':'sg'}">
   <label>${lg?'Username or Email':'Username'} ${lg?'':`<span class="mut">(format: ${USER_EX})</span>`}<input name="username" required maxlength="150" placeholder="${lg?'COL/ME/2025/F/001 or name@example.com':USER_EX}" autocomplete="username" style="${lg?'':'text-transform:uppercase'}"></label>
   ${lg?'':`<label>Email<input name="email" type="email" required maxlength="150" placeholder="student@example.com" autocomplete="email"></label>`}
   <label>Password<input name="password" type="password" required minlength="6" autocomplete="${lg?'current-password':'new-password'}"></label>
   ${lg?'':'<label>Confirm password<input name="password2" type="password" required minlength="6" autocomplete="new-password"></label>'}
   <button>${lg?'Log in':'Sign up'}</button> <span id="st"></span>
  </form>
  ${lg?`<p style="margin:14px 0 0"><a href="#" data-act="amode" data-v="forgot">Forgot password?</a></p>`:''}
 </div></section>`
};
const resetPage=()=>`<section class="wrap"><div class="card authbox">
  <h2>Set a new password</h2>
  <p class="mut">Choose a new password (at least 6 characters).</p>
  <form id="rp">
   <label>New password<input name="password" type="password" required minlength="6" autocomplete="new-password"></label>
   <label>Confirm new password<input name="password2" type="password" required minlength="6" autocomplete="new-password"></label>
   <button>Save new password</button> <span id="st"></span>
  </form>
 </div></section>`;
const login=()=>`<section class="wrap"><h2>Admin login</h2><form id="lf" style="max-width:380px"><label>Email<input name="email" type="email" required autocomplete="username"></label><label>Password<input name="password" type="password" required autocomplete="current-password"></label><button>Sign in</button> <span id="st" class="err">${esc(loginMsg)}</span></form></section>`;

let mfaFactor=null;
async function mfaScreen(lv){
 const wrap=h=>`<section class="wrap"><div class="card authbox"><h2>Admin security check</h2>${h}</div></section>`;
 const{data:fl}=await sb.auth.mfa.listFactors();
 for(const x of (fl?.all||[]))if(x.status!=='verified')await sb.auth.mfa.unenroll({factorId:x.id});
 const ver=(fl?.totp||[])[0];let intro='';
 if(ver){mfaFactor=ver.id;intro='<p>Enter the 6-digit code from your authenticator app.</p>'}
 else{const{data,error}=await sb.auth.mfa.enroll({factorType:'totp'});
  if(error)return wrap(`<p class="err">${esc(error.message)}</p>`);
  mfaFactor=data.id;
  intro=`<p>First-time setup: scan this QR code with Google Authenticator, Microsoft Authenticator or Authy, then type the 6-digit code.</p><img src="${esc(data.totp.qr_code)}" alt="QR code" style="width:200px;height:200px;display:block;margin:8px 0"><p class="mut">Can't scan? Enter this key in the app: <b style="word-break:break-all">${esc(data.totp.secret)}</b></p>`}
 return wrap(`${intro}<form id="mf"><label>6-digit code<input name="code" required inputmode="numeric" maxlength="7" autocomplete="one-time-code"></label><button>Verify</button> <span id="st"></span></form>`)
}
async function admin(){
 const{data:{session}}=await sb.auth.getSession();if(!session){location.hash='#/admin-login';return''}
 const{data:a,error:ae}=await sb.from('admins').select('user_id').maybeSingle();
 if(!a)return`<section class="wrap"><h2>Admin</h2><p class="err">${ae?esc('Database error: '+ae.message):esc('Your account ('+(session.user.user_metadata?.username||session.user.email)+') is not an admin.')}</p><button class="dk" data-act="out">Log out</button></section>`
 const{data:lv}=await sb.auth.mfa.getAuthenticatorAssuranceLevel();
 if(lv&&lv.currentLevel!=='aal2')return await mfaScreen(lv);
 const names={files:'Folders & Notes',blocks:'Content boxes',course:'Course section',about:'About page',menu:'Pages & menu',theme:'Theme',brand:'Logo & Name',notices:'Notices',messages:'Messages',visitors:'Visitors',site:'Site texts'};
 const tabs=Object.entries(names).map(([k,v])=>`<button class="tab ${tab===k?'on':''}" data-act="tab" data-v="${k}">${v}</button>`).join('');
 let b='';
 if(tab==='files')b=adminFiles();
 if(tab==='blocks')b=adminBlocks();
 if(tab==='course')b=adminCourse();
 if(tab==='about')b=await adminAbout();
 if(tab==='menu')b=adminMenu();
 if(tab==='theme')b=adminTheme();
 if(tab==='brand')b=adminBrand();
 if(tab==='visitors'){await loadStats();const{data:us,error:ue}=await sb.rpc('admin_users');const t=stats||{total:0,unique:0,today:0,users:0},since=S.settings.visits_since?.en;
  b=`<div class="card bulk" style="margin-top:0"><span class="mut">Counting since ${since?fmt(since):'the beginning'}. Guests (not logged in) are counted too.</span><button class="s d" data-act="vreset">Reset visitor counts</button></div><div class="stats" style="margin-top:12px">${[['Total visits',t.total],['Visits today',t.today],['Unique visitors',t.unique],['Registered users',t.users]].map(([k,n])=>`<div class="card stat"><b>${n}</b><span class="mut">${k}</span></div>`).join('')}</div>${ue?`<p class="err">${esc(ue.message)}</p>`:''}<h3 class="sec">Registered users</h3><div class="list">${(us||[]).map(x=>`<div class="card note"><div><h4>${esc(x.username)}</h4><span class="mut">Joined ${fmt(x.created_at)} · ${x.visits} visits${x.last_visit?' · last '+fmt(x.last_visit):''}</span></div></div>`).join('')||`<p class="mut">${u('none')}</p>`}</div>`}
 if(tab==='notices')b=`<form id="nt" class="card"><label>Title<input name="title" required maxlength="160"></label><label>Notice<textarea name="body" rows="3" required maxlength="1500"></textarea></label><button>Publish notice</button></form><div class="list" style="margin-top:18px">${S.notices.map(n=>`<div class="card note"><div><h4>${esc(n.title)}</h4><p class="mut" style="margin:0">${esc(n.body)}</p></div><div class="acts"><button class="s" data-act="ednt" data-v="${n.id}">Edit</button><button class="s d" data-act="delnt" data-v="${n.id}">Delete</button></div></div>`).join('')}</div>`;
 if(tab==='messages'){const m=await get('messages','created_at',0);b=`<div class="list">${m.map(x=>`<div class="card note"><div><h4>${esc(x.name)} · ${esc(x.email)}</h4><p style="margin:0">${esc(x.message)}</p><span class="mut">${fmt(x.created_at)}</span></div><button class="s d" data-act="delm" data-v="${x.id}">Delete</button></div>`).join('')||`<p class="mut">${u('none')}</p>`}</div>`}
 if(tab==='site')b=`<form id="sf"><p class="mut">Change any text on the site (English and Sinhala). Leave a box empty to use the default.</p><div class="list">${Object.keys(DEF).filter(k=>!HIDDEN.includes(k)).map(k=>{const r=S.settings[k]||{},inp=l=>LONG.includes(k)?`<textarea name="${k}_${l}" rows="3">${esc(r[l]||'')}</textarea>`:`<input name="${k}_${l}" value="${esc(r[l]||'')}">`;
  return`<div class="card"><b>${k}</b><div class="row"><label>English${inp('en')}</label><label>සිංහල${inp('si')}</label></div></div>`}).join('')}<div class="card"><b>About page image</b><p class="mut">Upload a PNG or JPEG image (maximum 5 MB). The new image will appear on the About page after saving.</p><label>Choose image<input type="file" name="aboutImage" accept="${IMG_ACCEPT}"></label>
  <div class="row3"><label>Width: <b>${aboutCfg().w}</b>%<input type="range" name="about_w" min="30" max="100" step="5" value="${aboutCfg().w}" oninput="this.previousElementSibling.textContent=this.value"></label><label>Height: <b>${aboutCfg().h}</b>px<input type="range" name="about_h" min="120" max="900" step="10" value="${aboutCfg().h}" oninput="this.previousElementSibling.textContent=this.value"></label><label>Fit<select name="about_fit"><option value="cover" ${aboutCfg().fit==='cover'?'selected':''}>Fill (crop)</option><option value="contain" ${aboutCfg().fit==='contain'?'selected':''}>Show whole image</option></select></label></div>${S.settings.about_image?.en?`<p class="mut">Current image is saved. Upload another image to replace it.</p>`:''}</div></div><p><button>Save all texts</button> <span id="st"></span></p></form>`;
 return`<section class="wrap"><div class="note"><h2>Admin dashboard</h2><button class="dk" data-act="out">Sign out</button></div><div class="tabs">${tabs}</div>${b}</section>`
}

/* ---- Logo & Name tab ---- */
function adminBrand(){
 const logo=S.settings.logo_image?.en,n=S.settings.site_name||{},t=S.settings.site_tagline,
  tagEn=t?t.en:DEF.site_tagline.en,tagSi=t?t.si:'';
 return`<form id="bf" class="card">
  <h3 class="sec" style="margin-top:0">Logo</h3>
  ${logo?`<img class="logo-prev" src="${esc(logo)}" alt="Current logo"><button type="button" class="s d" data-act="rmlogo">Remove logo</button>`:`<p class="mut">No logo yet. The header shows only the name.</p>`}
  <label style="display:block;margin-top:10px">${logo?'Replace logo':'Upload logo'} (PNG or JPEG, max 2 MB)<input type="file" name="logo" accept="${IMG_ACCEPT}"></label>
  <label>Logo height: <b>${logoCfg().h}</b>px<input type="range" name="logo_h" min="24" max="120" step="2" value="${logoCfg().h}" oninput="this.previousElementSibling.textContent=this.value"></label>
  <h3 class="sec">Site name</h3>
  <div class="row"><label>English<input name="name_en" maxlength="80" value="${esc(n.en||DEF.site_name.en)}"></label><label>සිංහල<input name="name_si" maxlength="80" value="${esc(n.si||'')}"></label></div>
  <h3 class="sec">Line under the name</h3>
  <p class="mut">Shown in small text below the name. Clear both boxes and save to hide it.</p>
  <div class="row"><label>English<input name="tag_en" maxlength="80" value="${esc(tagEn)}"></label><label>සිංහල<input name="tag_si" maxlength="80" value="${esc(tagSi)}"></label></div>
  <button>Save</button> <span id="st"></span></form>`
}

/* ---- Course section tab ---- */
let cpUrl='',cpFile=null;
function adminCourse(){
 const r=k=>S.settings[k]||{},cur=courseImg(),cc=courseCfg();
 const sel=(nm,o,c)=>`<select name="${nm}">${Object.entries(o).map(([k,v])=>`<option value="${k}" ${c===k?'selected':''}>${v}</option>`).join('')}</select>`;
 return`<form id="crs" class="card">
  <p class="mut">Title, text and one optional image for the course section on the Home page. Change the image size below and watch the live preview.</p>
  <div class="row"><label>Course title (English)<input name="t_en" maxlength="120" value="${esc(r('course_title').en||DEF.course_title.en)}"></label><label>පාඨමාලා මාතෘකාව (සිංහල)<input name="t_si" maxlength="120" value="${esc(r('course_title').si||'')}"></label></div>
  <div class="row"><label>Course content (English)<textarea name="d_en" rows="5" maxlength="1500">${esc(r('course_desc').en||DEF.course_desc.en)}</textarea></label><label>පාඨමාලා විස්තරය (සිංහල)<textarea name="d_si" rows="5" maxlength="1500">${esc(r('course_desc').si||'')}</textarea></label></div>
  <h3 class="sec">Image</h3>
  ${cur?`<label><input type="checkbox" name="rmimg" value="1">Remove current image</label>`:''}
  <label>${cur?'Replace image':'Upload image'} (PNG or JPG, max 5 MB)<input type="file" name="img" accept="${IMG_ACCEPT}"></label>
  <div class="row3">
   <label>Width: <b id="cw-o">${cc.w}</b>%<input type="range" name="w" min="20" max="100" step="5" value="${cc.w}"></label>
   <label>Height: <b id="ch-o">${cc.h}</b>px<input type="range" name="h" min="100" max="700" step="10" value="${cc.h}"></label>
   <label>Image fit${sel('fit',{cover:'Fill (crop to fit)',contain:'Show whole image'},cc.fit)}</label>
  </div>
  <label>Image position${sel('pos',{right:'Right of the text',left:'Left of the text',top:'Above the text',bottom:'Below the text'},cc.pos)}</label>
  <p class="mut">When the image is beside the text, width is limited to 70%.</p>
  <h3 class="sec">Live preview</h3><div class="card" id="crs-pv">${courseBlock(cur,cc)}</div>
  <p><button>Save course section</button> <span id="st"></span></p></form>`
}
function updateCoursePreview(){
 const f=$('#crs'),pv=$('#crs-pv');if(!f||!pv)return;
 const v=Object.fromEntries(new FormData(f)),file=f.elements.namedItem('img').files[0];let img=courseImg();
 if(file){if(file!==cpFile){if(cpUrl)URL.revokeObjectURL(cpUrl);cpFile=file;cpUrl=URL.createObjectURL(file)}img=cpUrl}else if(v.rmimg)img='';
 const o=$('#cw-o'),oh=$('#ch-o');if(o)o.textContent=v.w;if(oh)oh.textContent=v.h;
 pv.innerHTML=courseBlock(img,{w:+v.w,h:+v.h,fit:v.fit==='contain'?'contain':'cover',pos:v.pos},v.t_en||tx('course_title'),v.d_en||tx('course_desc'))
}
app.addEventListener('input',e=>{if(e.target.closest('#crs'))updateCoursePreview()});
app.addEventListener('change',e=>{if(e.target.closest('#crs'))updateCoursePreview()});

/* ---- About images tab ---- */
async function adminAbout(){
 const cc=aboutCfg(),cur=S.settings.about_image?.en||'',gal=aboutGallery();
 let lib=[],libErr='';
 const{data,error}=await sb.storage.from('notes').list('site',{limit:200,sortBy:{column:'created_at',order:'desc'}});
 if(error)libErr=error.message;else lib=(data||[]).filter(x=>/^about-image-/.test(x.name)).map(x=>({name:x.name,url:pub('site/'+x.name),at:x.created_at}));
 if(cur&&!lib.some(x=>x.url===cur)){const n=pathOf(cur);lib.unshift({name:n?n.split('/').pop():'',url:cur,at:null})}
 const boxes=S.blocks.filter(b=>placesOf(b).includes('about')&&b.image_url);
 const rg=(nm,lab,mn,mx,st,val,unit)=>`<label>${lab}: <b>${val}</b>${unit}<input type="range" name="${nm}" min="${mn}" max="${mx}" step="${st}" value="${val}" oninput="this.previousElementSibling.textContent=this.value"></label>`;
 const tf=(k,lab,rows)=>{const r=S.settings[k]||{},inp=l=>rows?`<textarea name="${k}_${l}" rows="${rows}" placeholder="${esc(DEF[k]?.[l]||DEF[k]?.en||'')}">${esc(r[l]||'')}</textarea>`:`<input name="${k}_${l}" maxlength="200" value="${esc(r[l]||'')}" placeholder="${esc(DEF[k]?.[l]||DEF[k]?.en||'')}">`;return`<div class="row"><label>${lab} – English${inp('en')}</label><label>${lab} – සිංහල${inp('si')}</label></div>`};
 const L=aboutLay(),opt=(o,cur)=>Object.entries(o).map(([k,t])=>`<option value="${k}" ${k===cur?'selected':''}>${t}</option>`).join('');
 return`<form id="abf" class="card">
  <h4 style="margin-top:0">About page content</h4>
  <p class="mut">Edit the words on the About page. Leave a box empty to use the default text (shown faded inside the box). Press Enter inside the big boxes to start a new line.</p>
  ${tf('about_title','Page title')}${tf('about_heading','Heading')}${tf('about_text','Paragraph 1',4)}${tf('about_text2','Paragraph 2',4)}
  <h4>Layout</h4>
  <div class="row3"><label>Photo position<select name="a_pos">${opt({right:'Photo on the right',left:'Photo on the left',top:'Photo above the text',bottom:'Photo below the text',none:'No photo (text only)'},L.pos)}</select></label><label>Text alignment<select name="a_align">${opt({left:'Left',center:'Centre',right:'Right'},L.align)}</select></label>${rg('a_size','Text size',13,26,1,L.size,'px')}</div>
  <div class="bar"><label class="chk"><input type="checkbox" name="a_hh" value="1" ${L.hh?'checked':''}>Hide the heading</label><label class="chk"><input type="checkbox" name="a_h2" value="1" ${L.h2?'checked':''}>Hide paragraph 2</label></div>
  <hr style="border:0;border-top:1px solid var(--line);margin:18px 0">
  <h4 style="margin-top:0">Main About photo</h4>
  <div class="about-photo" style="max-width:520px"><img src="${esc(cur||'images/about-image.png')}" alt="" style="width:${cc.w}%;height:${cc.h}px;object-fit:${cc.fit};margin-inline:auto;border-radius:12px;display:block"></div>
  <label>Upload a new photo (PNG or JPG, max 5 MB) – old photos are kept in the list below<input type="file" name="img" accept="${IMG_ACCEPT}"></label>
  ${cur?'<label><input type="checkbox" name="rmimg" value="1">Remove the photo (the default picture will be shown)</label>':''}
  <div class="row3">${rg('about_w','Width',30,100,5,cc.w,'%')}${rg('about_h','Height',120,900,10,cc.h,'px')}<label>Fit<select name="about_fit"><option value="cover" ${cc.fit==='cover'?'selected':''}>Fill (crop)</option><option value="contain" ${cc.fit==='contain'?'selected':''}>Show whole image</option></select></label></div>
  <h4>All About images uploaded earlier</h4>
  <p class="mut">Every About image you uploaded before is listed here. Use one as the main photo, tick the ones to show as a gallery under the About text, or delete them.</p>
  ${libErr?`<p class="err">Could not list the images: ${esc(libErr)}</p>`:''}
  <div class="grid">${lib.map(x=>`<div class="card"><img class="thumb" style="width:100%;height:120px" src="${esc(x.url)}" alt=""><p class="mut" style="margin:6px 0">${x.at?fmt(x.at):'Current'}${x.url===cur?' · <b>In use</b>':''}</p><label class="chk"><input type="checkbox" name="gal" value="${esc(x.url)}" ${gal.urls.includes(x.url)?'checked':''}>Show in gallery</label><div class="acts" style="margin-top:8px"><button type="button" class="s" data-act="abuse" data-v="${esc(x.name)}">Use as main</button><button type="button" class="s d" data-act="abdel" data-v="${esc(x.name)}">Delete</button></div></div>`).join('')||'<p class="mut">No earlier images found.</p>'}</div>
  <h4>Gallery settings</h4>
  <div class="row3">${rg('g_cols','Columns',1,6,1,gal.cols,'')}${rg('g_h','Image height',80,700,10,gal.h,'px')}<label>Fit<select name="g_fit"><option value="cover" ${gal.fit==='cover'?'selected':''}>Fill (crop)</option><option value="contain" ${gal.fit==='contain'?'selected':''}>Show whole image</option></select></label></div>
  <p><button>Save About images</button> <span id="st"></span></p></form>
  <h3 class="sec">Pictures inside content boxes on the About page</h3>
  <div class="list">${boxes.map(b=>`<div class="card note"><div class="bk-left"><img class="thumb" src="${esc(b.image_url)}" alt=""><div><h4>${esc(b.title||'(no title)')}</h4><span class="mut">${esc(pageLabel(b))}</span></div></div><div class="acts"><button class="s" data-act="abbox" data-v="${b.id}">Change image / size</button></div></div>`).join('')||'<p class="mut">No boxes with pictures on the About page.</p>'}</div>`
}

/* ---- Pages & menu tab ---- */
function adminMenu(){
 const ep=S.pages.find(x=>x.id===editPg),em=S.menu.find(x=>x.id===editNav),kind=em?em.kind:'page';
 const pgForm=`<form id="pgf" class="card"><h4 style="margin-top:0">${ep?'Edit page':'Create a new page'}</h4>
  <p class="mut">A page opens inside this site (same tab), just like Home or About. After creating it, add its content with “Content boxes” → “Show on: Page › …”.</p>
  <div class="row"><label>Title (English)<input name="title" required maxlength="80" value="${esc(ep?.title||'')}" placeholder="Courses"></label><label>මාතෘකාව (සිංහල)<input name="title_si" maxlength="80" value="${esc(ep?.title_si||'')}"></label></div>
  <label>Page address (small letters, numbers, dashes) ${ep?'':'<span class="mut">– e.g. courses → #/p/courses</span>'}<input name="slug" required maxlength="40" pattern="[a-z0-9\\-]+" ${ep?'readonly':''} value="${esc(ep?.slug||'')}"></label>
  <div class="row"><label>Intro text (English)<textarea name="intro" rows="3" maxlength="1500">${esc(ep?.intro||'')}</textarea></label><label>හැඳින්වීම (සිංහල)<textarea name="intro_si" rows="3" maxlength="1500">${esc(ep?.intro_si||'')}</textarea></label></div>
  <label><input type="checkbox" name="is_published" ${ep?.is_published!==false?'checked':''}>Published</label>
  <label><input type="checkbox" name="is_public" ${ep?.is_public?'checked':''}>Visitors who are not logged in can see it (during the 20 s preview)</label>
  ${ep?'':'<label><input type="checkbox" name="add_menu" checked>Also add this page to the menu bar</label>'}
  <button>${ep?'Save page':'Create page'}</button> ${ep?'<button type="button" class="dk" data-act="pgcanc">Cancel</button>':''} <span id="st"></span></form>
  <div class="list" style="margin-top:14px">${S.pages.map(p=>`<div class="card note"><div><h4>${esc(p.title)}</h4><span class="mut">#/p/${esc(p.slug)} · ${S.blocks.filter(b=>b.page==='pg_'+p.slug).length} box(es) · ${p.is_published===false?'Hidden':'Published'}${p.is_public?' · Public':''}${S.menu.some(m=>m.kind==='page'&&m.page_id===p.id)?' · In menu':''}</span></div><div class="acts"><a class="btn s dkb alt" href="#/p/${esc(p.slug)}">Open</a><button class="s" data-act="pgbox" data-v="${p.id}">＋ Add box</button><button class="s" data-act="pgedit" data-v="${p.id}">Edit</button><button class="s d" data-act="pgdel" data-v="${p.id}">Delete</button></div></div>`).join('')||'<p class="mut">No pages yet.</p>'}</div>`;
 const mnForm=`<form id="mnf" class="card"><h4 style="margin-top:0">${em?'Edit menu item':'Add a menu item'}</h4>
  <p class="mut">Menu items appear in the top bar after Home, About, Study Notes… Link each one to a page of this site or to an external website.</p>
  <div class="row"><label>Label (English)<input name="label" required maxlength="40" value="${esc(em?.label||'')}"></label><label>නම (සිංහල)<input name="label_si" maxlength="40" value="${esc(em?.label_si||'')}"></label></div>
  <label>Opens<select name="kind" id="mk"><option value="page" ${kind==='page'?'selected':''}>A page of this site (same tab)</option><option value="url" ${kind==='url'?'selected':''}>An external link</option></select></label>
  <div id="mk-page" ${kind==='url'?'hidden':''}><label>Page<select name="page_id">${S.pages.map(p=>`<option value="${p.id}" ${em&&em.page_id===p.id?'selected':''}>${esc(p.title)} (#/p/${esc(p.slug)})</option>`).join('')||'<option value="">(create a page first)</option>'}</select></label></div>
  <div id="mk-url" ${kind==='page'?'hidden':''}><label>URL<input name="url" maxlength="500" placeholder="https://example.com" value="${esc(em?.url||'')}"></label><label><input type="checkbox" name="new_tab" ${em?.new_tab!==false?'checked':''}>Open in a new tab</label></div>
  <button>${em?'Save changes':'Add menu item'}</button> ${em?'<button type="button" class="dk" data-act="mncanc">Cancel</button>':''} <span id="st"></span></form>
  ${navOrderHtml()}`;
 return`<h3 class="sec" style="margin-top:0">1. Pages</h3>${pgForm}<h3 class="sec">2. Add a menu item (page or link)</h3>${mnForm}`
}
app.addEventListener('change',e=>{if(e.target.id==='mk'){const k=e.target.value==='url';$('#mk-page').hidden=k;$('#mk-url').hidden=!k}});
app.addEventListener('input',e=>{const f=e.target.closest('#pgf');if(!f)return;
 if(e.target.name==='slug')e.target.dataset.m='1';
 else if(e.target.name==='title'){const sl=f.elements.namedItem('slug');if(sl&&!sl.readOnly&&!sl.dataset.m)sl.value=slugify(e.target.value)}});

/* ---- Theme tab ---- */
function adminTheme(){
 const t=savedTheme(),g=gearCfg();
 return`<form id="thf" class="card">
  <p class="mut">Choose the site colours. Changes preview live; press Save to apply them for everyone. Visitors can still switch light / dark with the ☀️ / 🌙 button in the menu.</p>
  <h3 class="sec" style="margin-top:0">Presets</h3>
  <div class="acts">${Object.entries(THEME_PRESETS).map(([k,p])=>`<button type="button" class="s dk" data-act="preset" data-v="${k}"><span class="sw" style="background:${p.navy}"></span><span class="sw" style="background:${p.cyan}"></span>${esc(p.n)}</button>`).join('')}</div>
  <h3 class="sec">Custom colours</h3>
  <div class="row3"><label>Main colour (header, hero)<input type="color" name="navy" value="${t.navy}"></label><label>Second colour (hover, links)<input type="color" name="navy2" value="${t.navy2}"></label><label>Accent colour (buttons, borders)<input type="color" name="cyan" value="${t.cyan}"></label></div>
  <h3 class="sec">Home page wheel (animated gear)</h3>
  <label><input type="checkbox" name="g_show" ${g.show?'checked':''}>Show the wheel on the Home page</label>
  <label><input type="checkbox" name="g_auto" ${!g.c1&&!g.c2?'checked':''}>Use the accent colour (untick to choose wheel colours)</label>
  <div class="row3"><label>Wheel (teeth) colour<input type="color" name="g_c1" value="${g.c1||t.cyan}"></label><label>Inner rings colour<input type="color" name="g_c2" value="${g.c2||g.c1||t.cyan}"></label><label>Size: <b>${g.size}</b>px<input type="range" name="g_size" min="120" max="520" step="10" value="${g.size}" oninput="this.previousElementSibling.textContent=this.value"></label></div>
  <div class="row"><label>One full turn every <b>${g.speed}</b> seconds<input type="range" name="g_speed" min="8" max="200" step="2" value="${g.speed}" oninput="this.previousElementSibling.textContent=this.value"></label><label><input type="checkbox" name="g_rev" ${g.rev?'checked':''}>Spin the other way</label></div>
  <div id="gear-pv" style="background:var(--navy);padding:16px;border-radius:10px;text-align:center;margin-bottom:12px">${gearHtml(g)}</div>
  <p class="mut">Each content box can also have its own colours (Content boxes tab → “Use custom colours for this box”).</p>
  <button>Save theme</button> <button type="button" class="dk" data-act="preset" data-v="default">Reset to default</button> <span id="st"></span></form>`
}
app.addEventListener('input',e=>{const f=e.target.closest('#thf');if(!f)return;applyTheme(Object.fromEntries(new FormData(f)));const pv=$('#gear-pv');if(pv)pv.innerHTML=gearHtml(gearFromForm(f))});

/* ---- Content boxes tab ---- */
const BLOCK_TEMPLATES={
 vision:{page:'about',size:'m',style:'panel',icon:'🌟',group_name:'About Us',title:'Our Vision',title_si:'අපගේ දැක්ම',body:'To inspire future engineers through knowledge, creativity and innovation.',body_si:'දැනුම, නිර්මාණශීලීත්වය සහ නවෝත්පාදනය තුළින් අනාගත ඉංජිනේරුවන් දිරිමත් කිරීම.'},
 mission:{page:'about',size:'m',style:'panel',icon:'🎯',group_name:'About Us',title:'Our Mission',title_si:'අපගේ මෙහෙවර',body:'To provide quality technical education and practical engineering knowledge.',body_si:'ගුණාත්මක තාක්ෂණික අධ්‍යාපනය සහ ප්‍රායෝගික ඉංජිනේරු දැනුම ලබාදීම.'},
 facilities:{page:'home',size:'m',style:'card',icon:'⚙️',group_name:'Facilities',title:'Our Facilities',title_si:'අපගේ පහසුකම්',body:'Explore our workshops, laboratories and engineering facilities.',body_si:'අපගේ වැඩමුළු, රසායනාගාර සහ ඉංජිනේරු පහසුකම්.'},
 services:{page:'home',size:'m',style:'card',icon:'🛠️',group_name:'Services',title:'Our Services',title_si:'අපගේ සේවාවන්',body:'Discover the services and learning opportunities available to students.',body_si:'සිසුන්ට ලබාගත හැකි සේවාවන් සහ ඉගෙනුම් අවස්ථා.'}
};

function adminBlocks(){
 const e=S.blocks.find(x=>x.id===editBlk)||{};
 const sel=(nm,o,cur)=>`<select name="${nm}">${Object.entries(o).map(([k,v])=>`<option value="${k}" ${cur===k?'selected':''}>${v}</option>`).join('')}</select>`;
 const form=`<form id="bk" class="card">
  <h4 style="margin-top:0">${e.id?'Edit box':'Add a new box'}</h4>
  <label>Ready-made template<select id="bk-template"><option value="">Choose a template (optional)</option><option value="vision">Vision</option><option value="mission">Mission</option><option value="facilities">Facilities</option><option value="services">Services</option></select></label>
  <fieldset class="places"><legend>Show on (tick one or more places)</legend>${(()=>{const cur=e.id?placesOf(e):[presetPage||'home'];return placeGroups().filter(([,it])=>it.length).map(([g,it])=>`<div class="pl-g"><b>${esc(g)}</b><div class="pl-items">${it.map(([k,l])=>`<label class="chk"><input type="checkbox" name="pg" value="${esc(k)}" ${cur.includes(k)?'checked':''}>${esc(l)}</label>`).join('')}</div></div>`).join('')})()}</fieldset>
  <div class="row"><label>Width${sel('size',SIZES,e.size||'m')}</label><label>Custom width % <span class="mut">(when Width = Custom; 48 = two per row)</span><input type="number" name="width_pct" min="10" max="100" value="${e.width_pct||''}" placeholder="e.g. 48"></label></div>
  <div class="row"><label>Style${sel('style',STYLES,e.style||'card')}</label><label>Emoji icon (optional)<input name="icon" maxlength="8" value="${esc(e.icon||'')}"></label></div>
  <div class="row3"><label>Box height px <span class="mut">(empty = automatic)</span><input type="number" name="box_h" min="0" max="1200" step="10" value="${e.box_h||''}"></label><label>Align in the row${sel('align',ALIGNS,e.align||'left')}</label><label>Hover animation${sel('hover',HOVERS,e.hover||(e.id?'none':'lift'))}</label></div>
  <div class="row3"><label>Image width: <b id="iw-o">${e.img_w||100}</b>%<input type="range" name="img_w" min="20" max="100" step="5" value="${e.img_w||100}"></label><label>Image height: <b id="ih-o">${e.img_h||0}</b>px <span class="mut">(0 = auto)</span><input type="range" name="img_h" min="0" max="700" step="10" value="${e.img_h||0}"></label><label>Image fit${sel('img_fit',{cover:'Fill (crop)',contain:'Show whole image'},e.img_fit||'cover')}</label></div>
  <label>Content group (optional)<input name="group_name" maxlength="100" placeholder="e.g. About Us, Facilities" value="${esc(e.group_name||'')}"></label>
  <div class="row"><label>Link URL (optional)<input name="link_url" maxlength="500" placeholder="https://…" value="${esc(e.link_url||'')}"></label><label>Link button text<input name="link_label" maxlength="60" placeholder="e.g. Open website" value="${esc(e.link_label||'')}"></label></div>
  <p class="mut" style="margin-top:-6px">Links always open in a new tab.</p>
  <label><input type="checkbox" name="ccol" ${(e.bg_color||e.accent_color)?'checked':''}>Use custom colours for this box</label>
  <div class="row"><label>Background colour<input type="color" name="bg_color" value="${e.bg_color||'#ffffff'}"></label><label>Accent colour (border)<input type="color" name="accent_color" value="${e.accent_color||'#22d3ee'}"></label></div>
  <div class="row"><label>Title (English)<input name="title" maxlength="120" value="${esc(e.title||'')}"></label><label>මාතෘකාව (සිංහල)<input name="title_si" maxlength="120" value="${esc(e.title_si||'')}"></label></div>
  <div class="row"><label>Text (English)<textarea name="body" rows="4" maxlength="1500">${esc(e.body||'')}</textarea></label><label>විස්තරය (සිංහල)<textarea name="body_si" rows="4" maxlength="1500">${esc(e.body_si||'')}</textarea></label></div>
  ${e.image_url?`<img class="thumb" style="width:140px;height:90px" src="${esc(e.image_url)}" alt=""><p><label><input type="checkbox" name="rmimg" value="1">Remove current image</label></p>`:''}
  <label>${e.image_url?'Replace image':'Image (optional)'} – PNG or JPEG, max 5 MB<input type="file" name="image" accept="${IMG_ACCEPT}"></label>
  ${e.file_url?`<p><a target="_blank" rel="noopener" href="${esc(e.file_url)}">📎 Current file</a> · <label><input type="checkbox" name="rmpdf" value="1">Remove file</label></p>`:''}
  <label>${e.file_url?'Replace file':'Attach a file (optional)'} – PDF, Word, PowerPoint, Excel, image or ZIP · max 20 MB<input type="file" name="pdf" accept="${FILE_ACCEPT}"></label>
  <label><input type="checkbox" name="is_published" ${e.is_published!==false?'checked':''}> Publish this box (untick to hide it)</label>
  <button>${e.id?'Save changes':'Add box'}</button> ${e.id?'<button type="button" class="dk" data-act="bcanc">Cancel</button>':''} <span id="st"></span>
 </form>
 <div class="card"><h3 class="sec">Live preview</h3><div class="blocks" id="bk-preview">${blockCard(e)}</div></div>`;
 const list=[...S.blocks].sort((a,b)=>a.page===b.page?(a.sort_order||0)-(b.sort_order||0):a.page.localeCompare(b.page));
 return form+`<h3 class="sec">All boxes</h3><p class="mut">Drag a box to reorder boxes on the same page, or use the arrow buttons.</p><div class="list">${list.map(x=>`<div class="card note" draggable="true" data-drag-block="${x.id}" style="cursor:grab"><div class="bk-left">${x.image_url?`<img class="thumb" src="${esc(x.image_url)}" alt="">`:''}<div><h4>${esc(x.title||'(no title)')}</h4><span class="mut">${esc(pageLabel(x))} · ${esc(SIZES[x.size]||x.size)} · ${x.style==='panel'?'Panel':'Card'} · Group: ${esc(x.group_name||'None')}</span><p class="mut" style="margin:4px 0">${x.is_published===false?'Hidden':'Published'}${x.file_url?' · File attached':''}${x.link_url?' · Link':''}</p></div></div><div class="acts"><button class="s dk" data-act="bup" data-v="${x.id}" aria-label="Move up">↑</button><button class="s dk" data-act="bdn" data-v="${x.id}" aria-label="Move down">↓</button><button class="s" data-act="btoggle" data-v="${x.id}">${x.is_published===false?'Publish':'Hide'}</button><button class="s" data-act="bedit" data-v="${x.id}">Edit</button><button class="s d" data-act="bdel" data-v="${x.id}">Delete</button></div></div>`).join('')||'<p class="mut">No boxes yet. Add one above.</p>'}</div>`
}

function updateBlockPreview(){
 const f=$('#bk'),preview=$('#bk-preview');
 if(!f||!preview)return;
 const v=Object.fromEntries(new FormData(f)),cur=S.blocks.find(x=>x.id===editBlk),file=f.elements.namedItem('image').files[0];
 let img=cur?.image_url||'';
 if(file){if(file!==bpFile){if(bpUrl)URL.revokeObjectURL(bpUrl);bpFile=file;bpUrl=URL.createObjectURL(file)}img=bpUrl}else if(v.rmimg)img='';
 const o=(id,x)=>{const n=$(id);if(n)n.textContent=x};o('#iw-o',v.img_w);o('#ih-o',v.img_h);
 preview.innerHTML=blockCard({id:cur?.id,title:v.title,title_si:v.title_si,body:v.body,body_si:v.body_si,icon:v.icon,size:v.size,style:v.style,image_url:img,file_url:cur?.file_url||'',file_path:cur?.file_path||'',link_url:v.link_url,link_label:v.link_label,bg_color:v.ccol?v.bg_color:'',accent_color:v.ccol?v.accent_color:'',width_pct:v.width_pct,box_h:v.box_h,align:v.align,hover:v.hover,img_w:v.img_w,img_h:v.img_h,img_fit:v.img_fit})
}

app.addEventListener('change',e=>{
 if(e.target.id==='bk-template'){
  const f=$('#bk'),t=BLOCK_TEMPLATES[e.target.value];
  if(!f||!t)return;
  Object.entries(t).forEach(([key,value])=>{if(f.elements.namedItem(key)&&key!=='page')f.elements.namedItem(key).value=value;});
  if(t.page)f.querySelectorAll('input[name=pg]').forEach(c=>{c.checked=t.page.split(',').includes(c.value)});
  updateBlockPreview();
 }
});
app.addEventListener('input',e=>{if(e.target.closest('#bk'))updateBlockPreview();});
app.addEventListener('toggle',e=>{if(e.target.matches&&e.target.matches('details[data-nl]'))notesOpen=e.target.open},true);
app.addEventListener('dragover',e=>{const z=e.target.closest('#dz');if(z){e.preventDefault();z.classList.add('on')}});
app.addEventListener('dragleave',e=>{const z=e.target.closest('#dz');if(z)z.classList.remove('on')});
app.addEventListener('drop',e=>{const z=e.target.closest('#dz');if(!z)return;e.preventDefault();z.classList.remove('on');const f=$('#nf');if(f&&e.dataTransfer&&e.dataTransfer.files.length){f.elements.namedItem('file').files=e.dataTransfer.files;z.textContent='✔ '+e.dataTransfer.files.length+' file(s) ready – press Upload'}});
app.addEventListener('change',e=>{if(e.target.id==='selall')app.querySelectorAll('input[name=sel]').forEach(c=>{c.checked=e.target.checked})});


let draggedBlockId=null;
app.addEventListener('dragstart',e=>{
 const item=e.target.closest('[data-drag-block]');
 if(!item)return;
 draggedBlockId=item.dataset.dragBlock;
 if(e.dataTransfer){e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',draggedBlockId);}
});
app.addEventListener('dragover',e=>{if(e.target.closest('[data-drag-block]'))e.preventDefault();});
app.addEventListener('drop',async e=>{
 const target=e.target.closest('[data-drag-block]');
 if(!target||!draggedBlockId)return;
 e.preventDefault();
 const from=S.blocks.find(x=>String(x.id)===String(draggedBlockId));
 const to=S.blocks.find(x=>String(x.id)===String(target.dataset.dragBlock));
 draggedBlockId=null;
 if(!from||!to||from.id===to.id)return;
 const shares=(a,b)=>placesOf(a).some(p=>placesOf(b).includes(p));
 if(!shares(from,to)){alert('Drag and drop works between boxes shown on the same page only.');return;}
 const list=S.blocks.filter(x=>shares(from,x)).sort((a,b)=>(a.sort_order||0)-(b.sort_order||0));
 const oldIndex=list.findIndex(x=>x.id===from.id),newIndex=list.findIndex(x=>x.id===to.id);
 list.splice(oldIndex,1);list.splice(newIndex,0,from);
 const results=await Promise.all(list.map((x,i)=>sb.from('blocks').update({sort_order:i}).eq('id',x.id)));
 const bad=results.find(r=>r.error);
 if(bad){alert(bad.error.message);return;}
 await done();
});
app.addEventListener('dragend',()=>{draggedBlockId=null;});

function adminFiles(){
 const{year,fid}=adm,e=S.notes.find(n=>n.id===editId);
 const fo=S.folders.filter(f=>f.year===year&&(f.parent_id||null)===fid),no=S.notes.filter(n=>n.year===year&&(n.folder_id||null)===fid);
 const yt=[1,2,3,4].map(y=>`<button class="tab ${y===year?'on':''}" data-act="yr" data-v="${y}">${esc(yl(y))}</button>`).join('');
 const crumb=`<p class="crumb"><a href="#" data-act="open" data-v="">${esc(yl(year))}</a>${crumbPath(fid).map(f=>` › <a href="#" data-act="open" data-v="${f.id}">${esc(f.name)}</a>`).join('')}</p>`;
 const opts=`<option value="">(Year root)</option>`+S.folders.filter(f=>f.year===year).map(f=>`<option value="${f.id}" ${(e?e.folder_id:fid)==f.id?'selected':''}>${esc(fullName(f.id))}</option>`).join('');
 const fm=flash,ft=flashT;flash='';flashT='ok';if(fm)setTimeout(()=>toast(fm,ft),0);
 return`<div class="tabs">${yt}</div>${crumb}${fm?`<p class="${ft}" role="status">${esc(fm)}</p>`:''}
 <h3 class="sec">Folders</h3>
 <form id="ff" class="bar"><input name="name" placeholder="New folder name (e.g. Thermodynamics)" required maxlength="120"><button>＋ Create folder here</button></form>
 <div class="list">${fo.map(f=>`<div class="card note"><div><h4>📁 ${esc(f.name)}</h4><span class="mut">${S.notes.filter(n=>subtree(f.id).includes(n.folder_id)).length} files inside</span></div><div class="acts"><button class="s" data-act="open" data-v="${f.id}">Open</button><button class="s" data-act="renf" data-v="${f.id}">Rename</button><button class="s d" data-act="delf" data-v="${f.id}">Delete</button></div></div>`).join('')||`<p class="mut">No folders here.</p>`}</div>
 <h3 class="sec">Notes</h3>
 <form id="nf" class="card"><h4 style="margin-top:0">${e?'Edit note':'Upload note(s) to this folder'}</h4>
 <label>Title ${e?'':'(optional – file name is used if empty or several files)'}<input name="title" maxlength="160" value="${esc(e?.title)}" ${e?'required':''}></label>
 <label>Description<textarea name="description" rows="2" maxlength="600">${esc(e?.description)}</textarea></label>
 <label>Folder<select name="folder_id">${opts}</select></label>
 ${e?'':'<div class="drop" id="dz">⬆ Drag &amp; drop files here (many at once)</div>'}<label>File${e?' – leave empty to keep current':'s'} (PDF, DOC(X), PPT(X), XLS(X), PNG, JPG, ZIP · max 20 MB)<input type="file" name="file" ${e?'':'multiple required'} accept="${FILE_ACCEPT}"></label>
 ${e?'':'<label class="chk draft-chk"><input type="checkbox" name="draft">Upload as draft – students cannot see the notes until you publish them</label>'}<div class="up-act"><button>${e?'Save changes':'Upload'}</button>${e?'<button type="button" class="dk" data-act="canc">Cancel</button>':''}<span id="st" role="status"></span></div></form>
 ${(()=>{
  const dh=no.filter(n=>n.is_published===false).length,da=S.notes.filter(n=>n.is_published===false).length;
  const bar=no.length?`<div class="card bulk"><label class="chk"><input type="checkbox" id="selall">Select all</label><button class="s" data-act="bpub">Publish selected</button><button class="s dk" data-act="bunpub">Unpublish selected</button><button class="s d" data-act="nbdel">Delete selected</button>${dh?`<button class="s" data-act="pubf">Publish all drafts in this folder (${dh})</button>`:''}${da>dh?`<button class="s" data-act="puba">Publish all drafts everywhere (${da})</button>`:''}</div>`:'';
  return bar+`<div class="list" style="margin-top:12px">${no.map(n=>`<div class="card note"><div class="bk-left"><input type="checkbox" name="sel" value="${n.id}" aria-label="Select"><div><h4>${esc(n.title)} ${n.is_published===false?'<span class="tag" style="background:#b45309;color:#fff">Draft</span>':''}</h4><span class="mut">${esc(n.file_name||'')} · ${fmt(n.created_at)}</span></div></div><div class="acts">${n.file_path?`<button class="s" data-act="pv" data-v="${n.id}">👁 Preview</button>`:''}<button class="s" data-act="ntog" data-v="${n.id}">${n.is_published===false?'Publish':'Unpublish'}</button><button class="s" data-act="rnn" data-v="${n.id}">Rename</button><button class="s" data-act="edit" data-v="${n.id}">Edit / Move</button><button class="s d" data-act="deln" data-v="${n.id}">Delete</button></div></div>`).join('')||`<p class="mut">${u('none')}</p>`}</div>`})()}`
}
/* ===== ACTIONS (click) ===== */
const done=async()=>{await load();chrome();await route()};
let toastT;
function toast(m,c='ok'){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');t.onclick=()=>t.classList.remove('show');document.body.appendChild(t)}
 t.textContent=m;t.className='toast '+c;void t.offsetWidth;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),c==='err'?10000:7000)}

const fail=e=>e&&(alert(e.message),true);

async function moveBlock(id,dir){
 const b=S.blocks.find(x=>x.id==id);if(!b)return;
 const list=S.blocks.filter(x=>placesOf(x).some(k=>placesOf(b).includes(k))).sort((p,q)=>(p.sort_order||0)-(q.sort_order||0));
 const i=list.findIndex(x=>x.id==id),j=i+dir;if(j<0||j>=list.length)return;
 [list[i],list[j]]=[list[j],list[i]];
 const res=await Promise.all(list.map((x,n)=>sb.from('blocks').update({sort_order:n}).eq('id',x.id)));
 if(res.some(r=>fail(r.error)))return;
 done()
}

const inFolder=()=>S.notes.filter(n=>n.year===adm.year&&(n.folder_id||null)===adm.fid).map(n=>n.id);
const pickIds=()=>{const t=[...app.querySelectorAll('input[name=sel]:checked')].map(x=>+x.value);return{ids:t.length?t:inFolder(),all:!t.length}};
app.addEventListener('click',async e=>{
 const el=e.target.closest('[data-act]');if(!el)return;e.preventDefault();const a=el.dataset.act,v=el.dataset.v;
 if(a==='amode'){authMode=v;route()}
 else if(a==='tab'){tab=v;editId=null;editBlk=null;editNav=null;editPg=null;presetPage='';route()}
 else if(a==='yr'){adm={year:+v,fid:null};editId=null;route()}
 else if(a==='open'){adm.fid=v?+v:null;editId=null;route()}
 else if(a==='canc'){editId=null;route()}
 else if(a==='edit'){editId=+v;route();scrollTo(0,0)}
 else if(a==='out'){await sb.auth.signOut();location.hash='#/'}
 else if(a==='renf'){const f=folder(v),n=prompt('Rename folder',f.name);if(n&&n.trim()&&!fail((await sb.from('folders').update({name:n.trim()}).eq('id',v)).error))done()}
 else if(a==='ntog'){const n=S.notes.find(x=>x.id==v);if(!n)return;if(!fail((await sb.from('notes').update({is_published:n.is_published===false}).eq('id',v)).error))done()}
 else if(a==='bpub'||a==='bunpub'){const{ids}=pickIds();if(!ids.length)return alert('There are no notes in this folder.');
  if(fail((await sb.from('notes').update({is_published:a==='bpub'}).in('id',ids)).error))return;flash=`${ids.length} note(s) ${a==='bpub'?'published':'unpublished'}.`;done()}
 else if(a==='nbdel'){const{ids,all}=pickIds();if(!ids.length)return alert('There are no notes in this folder.');
  if(!confirm(all?`Nothing is ticked, so ALL ${ids.length} note(s) in this folder will be deleted permanently. Continue?`:`Delete ${ids.length} note(s) permanently?`))return;
  const paths=S.notes.filter(n=>ids.includes(n.id)&&n.file_path).map(n=>n.file_path);
  if(fail((await sb.from('notes').delete().in('id',ids)).error))return;if(paths.length)await sb.storage.from('notes').remove(paths);flash=`${ids.length} note(s) deleted.`;done()}
 else if(a==='pubf'||a==='puba'){const ids=S.notes.filter(n=>n.is_published===false&&(a==='puba'||(n.year===adm.year&&(n.folder_id||null)===adm.fid))).map(n=>n.id);if(!ids.length)return;
  if(fail((await sb.from('notes').update({is_published:true}).in('id',ids)).error))return;flash=`${ids.length} draft(s) published.`;done()}
 else if(a==='rnn'){const x=S.notes.find(n=>n.id==v),n=prompt('Rename note',x.title);if(n&&n.trim()&&!fail((await sb.from('notes').update({title:n.trim()}).eq('id',v)).error))done()}
 else if(a==='delf'){const f=folder(v),ids=subtree(+v),files=S.notes.filter(n=>ids.includes(n.folder_id)&&n.file_path).map(n=>n.file_path);
  if(!confirm(`Delete folder "${f.name}" with ALL subfolders and ${files.length} file(s)?`))return;
  if(fail((await sb.from('folders').delete().eq('id',v)).error))return;
  if(files.length)await sb.storage.from('notes').remove(files);
  done()
 }
 else if(a==='deln'){const n=S.notes.find(x=>x.id==v);if(!confirm(`Delete "${n.title}"?`))return;
  if(fail((await sb.from('notes').delete().eq('id',v)).error))return;
  if(n.file_path)await sb.storage.from('notes').remove([n.file_path]);
  done()
 }
 else if(a==='ednt'){const n=S.notices.find(x=>x.id==v),t=prompt('Notice title',n.title);if(!t)return;const b=prompt('Notice text',n.body);
  if(b!==null&&!fail((await sb.from('notices').update({title:t.trim(),body:b}).eq('id',v)).error))done()
 }
 else if(a==='delnt'||a==='delm'){if(!confirm('Delete permanently?'))return;
  if(!fail((await sb.from(a==='delnt'?'notices':'messages').delete().eq('id',v)).error))done()
 }
 else if(a==='pgcanc'){editPg=null;route()}
 else if(a==='pgedit'){editPg=+v;route();scrollTo(0,0)}
 else if(a==='pgbox'){const pg=S.pages.find(x=>x.id==v);if(!pg)return;tab='blocks';editBlk=null;presetPage='pg_'+pg.slug;route();scrollTo(0,0)}
 else if(a==='pgdel'){const pg=S.pages.find(x=>x.id==v);if(!pg)return;
  const bs=S.blocks.filter(b=>b.page==='pg_'+pg.slug);
  if(!confirm(`Delete page "${pg.title}", its menu item and ${bs.length} content box(es)?`))return;
  const paths=bs.flatMap(b=>[b.image_path||pathOf(b.image_url),b.file_path]).filter(Boolean);
  if(fail((await sb.from('blocks').delete().eq('page','pg_'+pg.slug)).error))return;
  if(fail((await sb.from('pages').delete().eq('id',pg.id)).error))return;
  if(paths.length)await sb.storage.from('notes').remove(paths);
  editPg=null;done()
 }
 else if(a==='mncanc'){editNav=null;route()}
 else if(a==='mned'){editNav=+v;route();scrollTo(0,0)}
 else if(a==='mndel'){if(!confirm('Delete this menu item?'))return;if(!fail((await sb.from('menu_items').delete().eq('id',v)).error))done()}
 else if(a==='mnup'||a==='mndn'){const L=navEntries().map(x=>x.key),i=L.indexOf(v),j=a==='mnup'?i-1:i+1;if(i<0||j<0||j>=L.length)return;[L[i],L[j]]=[L[j],L[i]];await saveNav({order:L})}
 else if(a==='nvhide'){const c=navCfg();await saveNav({hidden:c.hidden.includes(v)?c.hidden.filter(x=>x!==v):[...c.hidden,v]})}
 else if(a==='preset'){const p=THEME_PRESETS[v],f=$('#thf');if(!p||!f)return;['navy','navy2','cyan'].forEach(k=>{f.elements.namedItem(k).value=p[k]});applyTheme(p)}
 /* content boxes */
 else if(a==='abbox'){tab='blocks';editBlk=+v;route();scrollTo(0,0)}
 else if(a==='abuse'){if(!fail((await sb.from('settings').upsert({key:'about_image',en:pub('site/'+v),si:''})).error))done()}
 else if(a==='abdel'){const url=pub('site/'+v);if(!confirm('Delete this image permanently?'))return;
  const rows=[];if(S.settings.about_image?.en===url)rows.push({key:'about_image',en:'',si:''});
  const g=aboutGallery();if(g.urls.includes(url))rows.push({key:'about_gallery',en:JSON.stringify({...g,urls:g.urls.filter(x=>x!==url)}),si:''});
  if(rows.length&&fail((await sb.from('settings').upsert(rows)).error))return;
  const r=await sb.storage.from('notes').remove(['site/'+v]);if(fail(r.error))return;done()}
 else if(a==='vreset'){
  if(prompt('This sets Total visits, Visits today and Unique visitors back to 0.\nRegistered users are NOT deleted.\n\nType RESET to continue:')!=='RESET')return;
  const r=await sb.rpc('admin_reset_visits');if(fail(r.error))return;
  await sb.from('settings').upsert({key:'visits_since',en:new Date().toISOString(),si:''});
  await load();await loadStats();chrome();route()}
 else if(a==='bedit'){editBlk=+v;route();scrollTo(0,0)}
 else if(a==='bcanc'){editBlk=null;route()}
 else if(a==='bup')moveBlock(v,-1)
 else if(a==='bdn')moveBlock(v,1)
 else if(a==='btoggle'){
  const b=S.blocks.find(x=>x.id==v);if(!b)return;
  if(fail((await sb.from('blocks').update({is_published:b.is_published===false}).eq('id',v)).error))return;
  done()
 }
 else if(a==='bdel'){const b=S.blocks.find(x=>x.id==v);if(!confirm(`Delete box "${b.title||'(no title)'}"?`))return;
  if(fail((await sb.from('blocks').delete().eq('id',v)).error))return;
  const p=b.image_path||pathOf(b.image_url);
  const toRemove=[...(p?[p]:[]),...(b.file_path?[b.file_path]:[])];
  if(toRemove.length)await sb.storage.from('notes').remove(toRemove);
  editBlk=null;done()
 }
 /* logo */
 else if(a==='rmlogo'){if(!confirm('Remove the logo?'))return;
  const old=pathOf(S.settings.logo_image?.en);
  if(fail((await sb.from('settings').upsert({key:'logo_image',en:'',si:''})).error))return;
  if(old)await sb.storage.from('notes').remove([old]);
  done()
 }
});

/* ===== FORMS (submit) ===== */
app.addEventListener('submit',async e=>{
 e.preventDefault();
 const f=e.target,st=$('#st'),v=Object.fromEntries(new FormData(f)),say=(m,c='')=>{if(st){st.textContent=m;st.className=c}};

 if(f.id==='cf'){const{error}=await sb.from('messages').insert({name:v.name,email:v.email,message:v.message});error?say('Could not send. Try again.','err'):(f.reset(),say('Message sent. Thank you!','ok'))}
 if(f.id==='lf'){const{error}=await sb.auth.signInWithPassword({email:v.email,password:v.password});error?say(error.message,'err'):(loginMsg='',location.hash='#/admin')}

 if(f.id==='af'){
  const idRaw=(v.username||'').trim(),pw=v.password||'';
  if(!idRaw||!pw)return say('Enter your username or email and password.','err');
  let loginEmail='';
  if(idRaw.includes('@')){
   loginEmail=idRaw.toLowerCase();
   if(!EMAIL_FMT.test(loginEmail))return say('Enter a valid email address.','err');
  }else{
   const un=idRaw.toUpperCase();
   if(!USER_FMT.test(un))return say('Username must be in this format: '+USER_EX,'err');
   const{data:prof,error:pErr}=await sb.from('profiles').select('email').eq('username',un).maybeSingle();
   if(pErr)return say(pErr.message,'err');
   if(!prof?.email)return say('No account found with this username.','err');
   loginEmail=prof.email.toLowerCase();
  }
  const{error}=await sb.auth.signInWithPassword({email:loginEmail,password:pw});
  if(error)say('Wrong username/email or password.','err');
 }

 if(f.id==='sg'){
  const un=(v.username||'').trim().toUpperCase();
  const em=(v.email||'').trim().toLowerCase();
  if(!USER_FMT.test(un))return say('Username must be in this format: '+USER_EX,'err');
  if(!EMAIL_FMT.test(em))return say('Enter a valid email address.','err');
  if((v.password||'').length<6)return say('Password must be at least 6 characters.','err');
  if(v.password!==v.password2)return say('Passwords do not match.','err');
  say('Creating account…');

  const{data:dup,error:dupErr}=await sb.from('profiles').select('id').eq('username',un).maybeSingle();
  if(dupErr)return say(dupErr.message,'err');
  if(dup)return say('That username is already taken.','err');

  const{data,error}=await sb.auth.signUp({email:em,password:v.password,options:{data:{username:un}}});
  if(error)return say(/registered|exists|already/i.test(error.message)?'That email or username is already registered.':error.message,'err');
  if(!data.session)say('Account created! Check your email to confirm before logging in.','ok')
 }

 if(f.id==='fp'){
  const idRaw=(v.username||'').trim();let em='';
  if(!idRaw)return say('Enter your username or email.','err');
  if(idRaw.includes('@')){em=idRaw.toLowerCase();if(!EMAIL_FMT.test(em))return say('Enter a valid email address.','err')}
  else{const un=idRaw.toUpperCase();if(!USER_FMT.test(un))return say('Username must be in this format: '+USER_EX,'err');
   const{data:prof,error:pe}=await sb.from('profiles').select('email').eq('username',un).maybeSingle();
   if(pe)return say(pe.message,'err');em=(prof?.email||'').toLowerCase()}
  say('Sending…');
  if(em){const{error}=await sb.auth.resetPasswordForEmail(em,{redirectTo:location.origin+location.pathname});if(error)return say(error.message,'err')}
  say('If an account exists, a reset link has been sent to its email. Check your inbox (and spam folder).','ok')
 }
 if(f.id==='rp'){
  if((v.password||'').length<6)return say('Password must be at least 6 characters.','err');
  if(v.password!==v.password2)return say('Passwords do not match.','err');
  say('Saving…');
  const{error}=await sb.auth.updateUser({password:v.password});if(error)return say(error.message,'err');
  recovering=false;say('Password changed ✔','ok');chrome();setTimeout(()=>{location.hash='#/';route()},1200)
 }
 if(f.id==='crs'){
  const rows=[{key:'course_title',en:(v.t_en||'').trim(),si:(v.t_si||'').trim()},{key:'course_desc',en:(v.d_en||'').trim(),si:(v.d_si||'').trim()},{key:'course_cfg',en:JSON.stringify({w:+v.w,h:+v.h,fit:v.fit==='contain'?'contain':'cover',pos:v.pos}),si:''}];
  const file=f.elements.namedItem('img').files[0],cur=courseImg();let newPath='',old='';
  if(file){const er=await imgErr(file,5);if(er)return say(er,'err');
   say('Uploading image…');newPath=`site/course-${crypto.randomUUID()}.${ext(file.name)}`;
   const up=await sb.storage.from('notes').upload(newPath,file,{contentType:file.type});if(up.error)return say(up.error.message,'err');
   rows.push({key:'course_img',en:pub(newPath),si:''});old=cur?pathOf(cur):''}
  else if(v.rmimg){rows.push({key:'course_img',en:'',si:''});old=cur?pathOf(cur):''}
  if(S.settings.course_img1?.en&&(file||v.rmimg))rows.push({key:'course_img1',en:'',si:''});
  const{error}=await sb.from('settings').upsert(rows);
  if(error){if(newPath)await sb.storage.from('notes').remove([newPath]);return say(error.message,'err')}
  if(old)await sb.storage.from('notes').remove([old]);
  await load();chrome();route()
 }
 if(f.id==='pgf'){
  const ep=S.pages.find(x=>x.id===editPg),slug=(v.slug||'').trim().toLowerCase();
  if(!/^[a-z0-9-]+$/.test(slug))return say('Address: use small letters, numbers and dashes only.','err');
  if(!ep&&S.pages.some(x=>x.slug===slug))return say('That address is already used.','err');
  const row={title:(v.title||'').trim(),title_si:(v.title_si||'').trim(),intro:(v.intro||'').trim(),intro_si:(v.intro_si||'').trim(),is_published:!!v.is_published,is_public:!!v.is_public};
  if(ep){const{error}=await sb.from('pages').update(row).eq('id',ep.id);if(error)return say(error.message,'err')}
  else{
   row.slug=slug;row.sort_order=Math.max(-1,...S.pages.map(x=>x.sort_order||0))+1;
   const{data,error}=await sb.from('pages').insert(row).select().single();if(error)return say(error.message,'err');
   if(v.add_menu){const r2=await sb.from('menu_items').insert({label:row.title,label_si:row.title_si,kind:'page',page_id:data.id,sort_order:Math.max(-1,...S.menu.map(x=>x.sort_order||0))+1});if(r2.error)return say(r2.error.message,'err')}
  }
  editPg=null;done()
 }
 if(f.id==='mnf'){
  const kind=v.kind==='url'?'url':'page',row={label:(v.label||'').trim(),label_si:(v.label_si||'').trim(),kind,page_id:null,url:null,new_tab:true};
  if(kind==='page'){if(!v.page_id)return say('Create a page first.','err');row.page_id=+v.page_id}
  else{const url=(v.url||'').trim();if(!safeUrl(url))return say('URL must start with https://, http://, mailto: or #/','err');row.url=url;row.new_tab=!!v.new_tab}
  const em=S.menu.find(x=>x.id===editNav);
  let r;
  if(em)r=await sb.from('menu_items').update(row).eq('id',em.id);
  else{row.sort_order=Math.max(-1,...S.menu.map(x=>x.sort_order||0))+1;r=await sb.from('menu_items').insert(row)}
  if(r.error)return say(r.error.message,'err');
  editNav=null;done()
 }
 if(f.id==='abf'){
  const file=f.elements.namedItem('img').files[0],cur=S.settings.about_image?.en||'';
  const rows=[{key:'about_cfg',en:JSON.stringify({w:+v.about_w,h:+v.about_h,fit:v.about_fit==='contain'?'contain':'cover'}),si:''},
   {key:'about_gallery',en:JSON.stringify({urls:[...f.querySelectorAll('input[name=gal]:checked')].map(x=>x.value),h:+v.g_h,cols:+v.g_cols,fit:v.g_fit==='contain'?'contain':'cover'}),si:''}];
  rows.push({key:'about_layout',en:JSON.stringify({pos:v.a_pos,align:v.a_align,size:+v.a_size,hh:!!v.a_hh,h2:!!v.a_h2}),si:''});
  ['about_title','about_heading','about_text','about_text2'].forEach(k=>rows.push({key:k,en:(v[k+'_en']||'').trim(),si:(v[k+'_si']||'').trim()}));
  let newPath='';
  if(file){const er=await imgErr(file,5);if(er)return say(er,'err');
   say('Uploading photo…');newPath=`site/about-image-${crypto.randomUUID()}.${ext(file.name)}`;
   const up=await sb.storage.from('notes').upload(newPath,file,{contentType:file.type});if(up.error)return say(up.error.message,'err');
   rows.push({key:'about_image',en:pub(newPath),si:''})}
  else if(v.rmimg&&cur)rows.push({key:'about_image',en:'',si:''});
  const{error}=await sb.from('settings').upsert(rows);
  if(error){if(newPath)await sb.storage.from('notes').remove([newPath]);say(error.message,'err');return toast(error.message,'err')}
  await load();chrome();await route();toast('✔ About page saved.','ok')
 }
 if(f.id==='thf'){
  const t={navy:v.navy,navy2:v.navy2,cyan:v.cyan};if(!Object.values(t).every(hexOk))return say('Invalid colour.','err');
  const{error}=await sb.from('settings').upsert([{key:'theme',en:JSON.stringify(t),si:''},{key:'gear_cfg',en:JSON.stringify(gearFromForm(f)),si:''}]);if(error)return say(error.message,'err');
  await load();chrome();say('Theme saved ✔','ok')
 }
 if(f.id==='mf'){const code=(v.code||'').replace(/\s/g,'');
  const{data:ch,error:e1}=await sb.auth.mfa.challenge({factorId:mfaFactor});if(e1)return say(e1.message,'err');
  const{error:e2}=await sb.auth.mfa.verify({factorId:mfaFactor,challengeId:ch.id,code});if(e2)return say('Wrong code. Try again.','err');
  route()
 }
 if(f.id==='nt'){if(!fail((await sb.from('notices').insert({title:v.title,body:v.body})).error))done()}
 if(f.id==='ff'){if(!fail((await sb.from('folders').insert({name:v.name.trim(),year:adm.year,parent_id:adm.fid})).error))done()}

 /* ---- logo + name ---- */
 if(f.id==='bf'){
  const rows=[{key:'site_name',en:(v.name_en||'').trim(),si:(v.name_si||'').trim()},{key:'site_tagline',en:(v.tag_en||'').trim(),si:(v.tag_si||'').trim()}];
  rows.push({key:'logo_cfg',en:JSON.stringify({h:clamp(v.logo_h,24,120,46)}),si:''});
  const file=f.logo.files[0];let newPath='';
  if(file){const er=await imgErr(file,2);if(er)return say(er,'err');
   say('Uploading logo…');newPath=`site/logo-${crypto.randomUUID()}.${ext(file.name)}`;
   const up=await sb.storage.from('notes').upload(newPath,file,{contentType:file.type});if(up.error)return say(up.error.message,'err');
   rows.push({key:'logo_image',en:pub(newPath),si:''})
  }
  const old=file?pathOf(S.settings.logo_image?.en):'';
  const{error}=await sb.from('settings').upsert(rows);
  if(error){if(newPath)await sb.storage.from('notes').remove([newPath]);return say(error.message,'err')}
  if(old)await sb.storage.from('notes').remove([old]);
  await load();chrome();route()
 }

 /* ---- content box ---- */
 if(f.id==='bk'){
  const ed=S.blocks.find(x=>x.id===editBlk);
  if(!(v.title||'').trim()&&!(v.body||'').trim()&&!f.image.files[0]&&!f.pdf.files[0]&&!(v.link_url||'').trim()&&!(ed&&ed.image_url&&!v.rmimg)&&!(ed&&ed.file_url&&!v.rmpdf))return say('Add a title, text, image or PDF.','err');

  const places=[...f.querySelectorAll('input[name=pg]:checked')].map(x=>x.value);
  if(!places.length)return say('Choose at least one place in “Show on”.','err');
  const lu=(v.link_url||'').trim();
  if(lu&&!/^https?:\/\//i.test(lu))return say('Link must start with http:// or https://','err');
  const row={
   page:places.join(','),
   width_pct:v.size==='c'&&+v.width_pct>=10?Math.min(100,+v.width_pct):null,
   box_h:+v.box_h>0?Math.min(1200,+v.box_h):null,
   align:ALIGNS[v.align]?v.align:'left',
   hover:HOVERS[v.hover]?v.hover:'none',
   img_w:+v.img_w>0&&+v.img_w<100?+v.img_w:null,
   img_h:+v.img_h>0?+v.img_h:null,
   img_fit:v.img_fit==='contain'?'contain':'cover',
   size:v.size,
   style:v.style||'card',
   icon:(v.icon||'').trim(),
   group_name:(v.group_name||'').trim(),
   is_published:!!f.elements.namedItem('is_published').checked,
   title:(v.title||'').trim(),
   title_si:(v.title_si||'').trim(),
   body:(v.body||'').trim(),
   body_si:(v.body_si||'').trim(),
   link_url:lu||null,
   link_label:(v.link_label||'').trim()||null,
   bg_color:v.ccol&&hexOk(v.bg_color)?v.bg_color:null,
   accent_color:v.ccol&&hexOk(v.accent_color)?v.accent_color:null
  };

  if(!ed)row.sort_order=Math.max(-1,...S.blocks.map(x=>x.sort_order||0))+1;
  const file=f.image.files[0];let newPath='';
  if(file){const er=await imgErr(file,5);if(er)return say(er,'err');
   say('Uploading image…');newPath=`blocks/${crypto.randomUUID()}.${ext(file.name)}`;
   const up=await sb.storage.from('notes').upload(newPath,file,{contentType:file.type});if(up.error)return say(up.error.message,'err');
   row.image_url=pub(newPath);row.image_path=newPath
  }
  else if(ed&&v.rmimg){row.image_url=null;row.image_path=null}

  const pdfFile=f.pdf.files[0];let newPdfPath='';
  if(pdfFile){
   const fx=ext(pdfFile.name),bad=!MAGIC[fx]?`${pdfFile.name}: file type not allowed.`:pdfFile.size>MAX?'File must be smaller than 20 MB.':!await magicOk(pdfFile,fx)?'File content does not match its extension.':'';
   if(bad){if(newPath)await sb.storage.from('notes').remove([newPath]);return say(bad,'err')}
   say('Uploading file…');newPdfPath=`blocks/${crypto.randomUUID()}.${fx}`;
   const up=await sb.storage.from('notes').upload(newPdfPath,pdfFile,{contentType:pdfFile.type||undefined});
   if(up.error){if(newPath)await sb.storage.from('notes').remove([newPath]);return say(up.error.message,'err')}
   row.file_url=pub(newPdfPath);row.file_path=newPdfPath
  }
  else if(ed&&v.rmpdf){row.file_url=null;row.file_path=null}

  const r=ed?await sb.from('blocks').update(row).eq('id',ed.id):await sb.from('blocks').insert(row);
  if(r.error){
   const cleanup=[...(newPath?[newPath]:[]),...(newPdfPath?[newPdfPath]:[])];
   if(cleanup.length)await sb.storage.from('notes').remove(cleanup);
   return say(r.error.message,'err')
  }
  if(ed&&(file||v.rmimg)){const p=ed.image_path||pathOf(ed.image_url);if(p)await sb.storage.from('notes').remove([p])}
  if(ed&&(pdfFile||v.rmpdf)&&ed.file_path)await sb.storage.from('notes').remove([ed.file_path])
  editBlk=null;done()
 }

 if(f.id==='sf'){
  const rows=Object.keys(DEF).filter(k=>!HIDDEN.includes(k)).map(k=>({key:k,en:(v[k+'_en']||'').trim(),si:(v[k+'_si']||'').trim()}));
  rows.push({key:'about_cfg',en:JSON.stringify({w:+v.about_w,h:+v.about_h,fit:v.about_fit==='contain'?'contain':'cover'}),si:''});
  const imageFile=f.aboutImage.files[0];
  if(imageFile){const er=await imgErr(imageFile,5);if(er)return say(er,'err');
   say('Uploading About image…');const imagePath=`site/about-image-${crypto.randomUUID()}.${ext(imageFile.name)}`;
   const imageUpload=await sb.storage.from('notes').upload(imagePath,imageFile,{contentType:imageFile.type,upsert:true});
   if(imageUpload.error)return say(imageUpload.error.message,'err');
   rows.push({key:'about_image',en:pub(imagePath),si:''})
  }
  const{error}=await sb.from('settings').upsert(rows);if(error)return say(error.message,'err');
  await load();chrome();say('Saved ✔','ok')
 }

 if(f.id==='nf')return noteSubmit(f,v,say);
});

/* ===== NOTES UPLOAD ===== */
async function noteSubmit(f,v,say){
 const ed=S.notes.find(n=>n.id===editId),fid=v.folder_id?+v.folder_id:null,desc=(v.description||'').trim();
 const files=[...f.elements.namedItem('file').files].sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true}));
 const stop=m=>{say(m,'err');toast(m,'err')};
 if(!ed&&!files.length)return stop('Please choose at least one file first.');
 for(const file of files){const x=ext(file.name);
  if(!MAGIC[x])return stop(`${file.name}: this file type is not allowed.`);
  if(file.size>MAX)return stop(`${file.name}: larger than 20 MB.`);
  if(!await magicOk(file,x))return stop(`${file.name}: the content does not match its extension.`)}
 const base={year:adm.year,folder_id:fid,subject:fid?folder(fid).name:'General',description:desc};
 const ctrls=[...f.querySelectorAll('button,input,select,textarea')],lock=on=>ctrls.forEach(c=>{c.disabled=on}),bucket=()=>sb.storage.from('notes');
 lock(true);say('Working…');
 try{
  if(ed){
   const row={...base,title:(v.title||'').trim()||ed.title};let newPath='';
   if(files[0]){newPath=`${adm.year}/${crypto.randomUUID()}.${ext(files[0].name)}`;
    const up=await bucket().upload(newPath,files[0],{contentType:files[0].type||undefined});
    if(up.error)return stop(up.error.message);row.file_path=newPath;row.file_name=files[0].name}
   const r=await sb.from('notes').update(row).eq('id',ed.id);
   if(r.error){if(newPath)await bucket().remove([newPath]);return stop(r.error.message)}
   if(newPath&&ed.file_path)await bucket().remove([ed.file_path]);
   editId=null;flash='✔ Note saved.';return await done()
  }
  const rows=[],undo=()=>rows.length?bucket().remove(rows.map(r=>r.file_path)):0;
  for(const file of files){
   say(`Uploading ${rows.length+1} / ${files.length}…`);
   const path=`${adm.year}/${crypto.randomUUID()}.${ext(file.name)}`;
   const up=await bucket().upload(path,file,{contentType:file.type||undefined});
   if(up.error){await undo();return stop(`${file.name}: ${up.error.message}`)}
   rows.push({...base,title:(files.length===1&&(v.title||'').trim())?v.title.trim():file.name.replace(/\.[^.]+$/,''),file_path:path,file_name:file.name,is_published:!v.draft})}
  const r=await sb.from('notes').insert(rows);
  if(r.error){await undo();return stop('Could not save the notes: '+r.error.message)}
  flash=`✔ ${rows.length} file${rows.length===1?'':'s'} uploaded successfully${v.draft?' as DRAFT (students cannot see it yet – press Publish).':' and published.'}`;notesOpen=false;editId=null;await done();
  const el=$('#st');if(el){el.textContent='✔ Upload successful!';el.className='ok'}return
 }catch(err){stop(err&&err.message||'Upload failed.')}
 finally{lock(false)}
}

/* ===== FILE PREVIEW ===== */
function previewBody(n){const x=ext(n.file_path),src=pub(n.file_path);
 if(x==='pdf')return`<iframe src="${esc(src)}" title="${esc(n.title)}"></iframe>`;
 if(['png','jpeg','jpg'].includes(x))return`<div class="pimg"><img src="${esc(src)}" alt="${esc(n.title)}"></div>`;
 if(['doc','docx','ppt','pptx','xls','xlsx'].includes(x))return`<iframe src="https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(src)}" title="${esc(n.title)}"></iframe>`;
 return`<p class="pmsg">No preview for this file type. Please download it.</p>`
}
function openPreview(id,item){const n=item||S.notes.find(x=>x.id==id);if(!n||!n.file_path)return;closePreview();
 const m=document.createElement('div');m.id='pv';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');
 m.innerHTML=`<div class="pbox"><div class="phead"><b>${esc(n.title)}</b><span class="acts"><a class="btn s" target="_blank" rel="noopener" href="${esc(pub(n.file_path))}">↗ Open</a><a class="btn alt s" href="${esc(pub(n.file_path))}" download>${u('dl')}</a><button class="s d" data-act="pvx" aria-label="Close">✕</button></span></div><div class="pbody">${previewBody(n)}</div></div>`;
 document.body.appendChild(m);document.body.style.overflow='hidden';m.querySelector('[data-act=pvx]').focus()
}
function closePreview(){const m=$('#pv');if(m)m.remove();document.body.style.overflow=''}
document.addEventListener('click',e=>{const el=e.target.closest('[data-act]');
 if(el&&el.dataset.act==='pv'){e.preventDefault();openPreview(el.dataset.v)}
 else if(el&&el.dataset.act==='bpv'){e.preventDefault();const bk=S.blocks.find(x=>x.id==el.dataset.v);if(bk&&bk.file_path)openPreview(null,{title:bk.title||'File',file_path:bk.file_path})}
 else if((el&&el.dataset.act==='pvx')||e.target.id==='pv')closePreview()
});
addEventListener('keydown',e=>{if(e.key==='Escape')closePreview()});

/* ===== ROUTER ===== */
app.addEventListener('input',e=>{if(e.target.id!=='q')return;const k=e.target.value.toLowerCase();app.querySelectorAll('[data-s]').forEach(x=>x.hidden=!x.dataset.s.includes(k))});
document.addEventListener('click',e=>{if(e.target.id==='lg'){lang=lang==='en'?'si':'en';localStorage.setItem('lang',lang);chrome();route()}else if(e.target.id==='th'){const d=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=d;try{localStorage.setItem('theme',d)}catch(_){}chrome()}else if(e.target.id==='lo'){location.hash='#/';sb.auth.signOut()}});
async function route(){closePreview();if(!sb)return;applyTheme(savedTheme());
 if(recovering&&SESSION){app.innerHTML=resetPage();scrollTo(0,0);return}
 const[p='',a,b]=location.hash.slice(2).split('/');
 const pages={'':home,p:()=>customPage(a),about,notes:()=>notesPage(a,b),notices:noticesPage,contact,'admin-login':home,admin};
 if(!SESSION){
  const openP=(p===''||p==='about'||(p==='p'&&!!S.pages.find(x=>x.slug===a&&x.is_public&&x.is_published!==false)));
  if(openP&&guestLeft()<=0)guestWall=true;
  if(!openP||guestWall){app.innerHTML=authPage();scrollTo(0,0);return}
  app.innerHTML=guestBar()+await pages[p]();startGuest();scrollTo(0,0);return
 }
 app.innerHTML='<div class="wrap mut">…</div>';app.innerHTML=await(pages[p]||home)();scrollTo(0,0)
}
addEventListener('hashchange',()=>{syncMode();route()});
(async()=>{
 chrome();
 if(!sb){app.innerHTML=`<section class="wrap"><h2>Setup needed</h2><p class="err">${esc(cfgErr)}</p><p class="mut">Open app.js, find the line starting with <b>const CFG=</b> and paste your Supabase Project URL and Publishable key.</p></section>`;return}
 SESSION=(await sb.auth.getSession()).data.session;await load();syncMode();
 sb.auth.onAuthStateChange((ev,ns)=>{if(ev==='PASSWORD_RECOVERY'){recovering=true;SESSION=ns;chrome();route();return}if((ns?.user?.id||null)===(SESSION?.user?.id||null))return;SESSION=ns;sessionStorage.removeItem('visited');guestWall=false;sessionStorage.removeItem('gstart');if(/^#\/(login|register)/.test(location.hash))location.hash='#/';
  setTimeout(async()=>{await load();await checkAdmin();await recordVisit();await loadStats();chrome();route()},0)});
 await checkAdmin();await recordVisit();await loadStats();chrome();route()
})();

/* Auto log-out removed: the admin stays logged in until pressing "Sign out". */
