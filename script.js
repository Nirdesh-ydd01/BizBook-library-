
var BANNER=`<svg class="banner" viewBox="0 0 800 200" preserveAspectRatio="xMinYMid slice" role="img" aria-label="BizBooks Library banner"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f3d33"/><stop offset="1" stop-color="#1d7a64"/></linearGradient></defs><rect width="800" height="200" fill="url(#g)"/><g opacity=".12" fill="#fff"><circle cx="720" cy="30" r="90"/><circle cx="650" cy="190" r="60"/></g><polyline points="40,150 150,120 250,135 360,80 470,95 580,40 760,20" fill="none" stroke="#f5c542" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/><circle cx="760" cy="20" r="6" fill="#f5c542"/><g transform="translate(40 30)"><rect x="0" y="0" width="50" height="50" rx="12" fill="#fff"/><path d="M10 38V15c5-2 10-2 15 2 5-4 10-4 15-2v23c-5-2-10-2-15 2-5-4-10-4-15-2z" fill="#1d5c4d"/><path d="M25 17v23" stroke="#fff" stroke-width="2"/></g><text x="104" y="52" font-family="Georgia,serif" font-size="34" font-weight="700" fill="#fff">BizBooks Library</text><text x="104" y="78" font-family="system-ui,sans-serif" font-size="16" fill="#d7efe7">Business Books Collection · 50 Books · 30 Students</text><g transform="translate(40 160)"><rect x="0" y="-20" width="14" height="40" fill="#f5c542"/><rect x="16" y="-30" width="14" height="50" fill="#e76f51"/><rect x="32" y="-22" width="14" height="42" fill="#8ecae6"/><rect x="48" y="-34" width="14" height="54" fill="#fff"/><rect x="64" y="-26" width="14" height="46" fill="#f5c542"/><rect x="-6" y="20" width="90" height="4" fill="#fff" opacity=".7"/></g></svg>`;

var KEY='lms_v3',S;

var PAGES=[
['home','Home','🏠'],
['books','Books','📖'],
['issue','Issue','🔄'],
['members','Members','👥'],
['circ','Circulation','📈']
];

function norm(x){
return String(x).toLowerCase().replace(/\s+/g,' ').trim()
}

function capw(x){
return x.trim().split(/\s+/).map(function(w){
return w.charAt(0).toUpperCase()+w.slice(1)
}).join(' ')
}

function findBy(list,key,v){
v=norm(v);
if(!v)return null;
var e=list.filter(function(x){return norm(x[key])==v});
if(e.length)return e[0];
var p=list.filter(function(x){return norm(x[key]).indexOf(v)>-1});
return p.length==1?p[0]:null;
}

function today(){
return new Date().toISOString().slice(0,10)
}

function seed(){
var raw="Rich Dad Poor Dad|Robert Kiyosaki;Zero to One|Peter Thiel;The Lean Startup|Eric Ries;Good to Great|Jim Collins;Think and Grow Rich|Napoleon Hill;The Psychology of Money|Morgan Housel;Atomic Habits|James Clear;Shoe Dog|Phil Knight;The 4-Hour Work Week|Tim Ferriss;Start With Why|Simon Sinek;Blue Ocean Strategy|W. Chan Kim;The Intelligent Investor|Benjamin Graham;Business Adventures|John Brooks;Hooked|Nir Eyal;The Hard Thing About Hard Things|Ben Horowitz;Built to Last|Jim Collins;The Innovator’s Dilemma|Clayton Christensen;Crossing the Chasm|Geoffrey Moore;Principles|Ray Dalio;Deep Work|Cal Newport;The E-Myth Revisited|Michael Gerber;Influence|Robert Cialdini;How to Win Friends and Influence People|Dale Carnegie;The Almanack of Naval Ravikant|Eric Jorgenson;Measure What Matters|John Doerr;Traction|Gabriel Weinberg;Rework|Jason Fried;The Founder’s Dilemmas|Noam Wasserman;Competitive Strategy|Michael Porter;Thinking, Fast and Slow|Daniel Kahneman;The Millionaire Next Door|Thomas Stanley;Secrets of the Millionaire Mind|T. Harv Eker;The Tipping Point|Malcolm Gladwell;Made to Stick|Chip Heath;Purple Cow|Seth Godin;Never Split the Difference|Chris Voss;Extreme Ownership|Jocko Willink;Delivering Happiness|Tony Hsieh;The Everything Store|Brad Stone;Steve Jobs|Walter Isaacson;Elon Musk|Ashlee Vance;Bold|Peter Diamandis;The Score Takes Care of Itself|Bill Walsh;Drive|Daniel Pink;Mindset|Carol Dweck;Business Model Generation|Alexander Osterwalder;The Personal MBA|Josh Kaufman;Loonshots|Safi Bahcall;Crucial Conversations|Kerry Patterson;The Richest Man in Babylon|George Clason";

var b=raw.split(';').map(function(x,i){
var p=x.split('|');
return{id:i+1,title:p[0],author:p[1],total:1}
});

var m="Rohit,Rishav,Mayank,Prakhar,Abhi,Nitin,Vivek,Sonu,Pranshu,Shaitan Singh,Shivam,Veer,Bantu,Dusiyant Singh,Shubham,Aman,Karan,Deepak,Ankit,Harsh,Gaurav,Piyush,Saurabh,Tarun,Yash,Lucky,Manish,Ravi,Sachin,Tushar".split(',').map(function(n,i){
return{id:i+1,name:n}
});

var l=[[1,1,'2026-10-20','2026-10-27'],[2,2,'2026-10-22',null],[3,3,'2026-10-23',null],[6,4,'2026-10-15','2026-10-24'],[7,5,'2026-10-25',null],[8,6,'2026-10-26',null],[10,7,'2026-10-28',null],[12,8,'2026-10-18','2026-10-30'],[15,9,'2026-10-29',null],[20,10,'2026-10-30',null],[22,11,'2026-11-01',null],[30,12,'2026-11-01',null],[1,13,'2026-11-02',null],[36,14,'2026-11-03',null],[40,15,'2026-10-12','2026-10-21']].map(function(x,i){
return{id:i+1,b:x[0],m:x[1],d:x[2],r:x[3]}
});

return{books:b,members:m,log:l};
}

function load(){
try{S=JSON.parse(localStorage.getItem(KEY))}
catch(e){S=null}
if(!S||!S.books)S=seed()
}

function save(){
try{localStorage.setItem(KEY,JSON.stringify(S))}
catch(e){}
}

function out(id){
return S.log.filter(function(l){
return l.b==id&&!l.r
}).length
}

function bk(id){
return S.books.find(function(b){return b.id==id})
}

function mb(id){
return S.members.find(function(m){return m.id==id})
}

function pc(a,b){
return b?Math.round(a/b*100):0
}

function esc(s){
return String(s).replace(/[&<>"]/g,function(c){
return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]
})
}

function totals(){
var t=0;
S.books.forEach(function(b){t+=b.total});
var i=S.log.filter(function(l){return !l.r}).length;
return{t:t,i:i,a:t-i}
}

function stat(n,l,p,ic,c){
return '<div class="card stat '+(c||'')+'">'+(ic?'<i class="si">'+ic+'</i>':'')+'<b'+(typeof n=='number'?' data-n="'+n+'"':'')+'>'+n+'</b><span>'+l+'</span>'+(p!=null?'<div class="bar"><i style="width:'+p+'%"></i></div><div class="pct">'+p+'%</div>':'')+'</div>'
}

function head(i,t,sb){
return '<div class="ph"><div class="pi">'+i+'</div><div><h1>'+t+'</h1><p class="sub">'+sb+'</p></div></div>'
}

function hue(id){
return (id*47)%360
}

function bookCard(b){
var a=b.total-out(b.id),h=hue(b.id);
return `<div class="bk"><div class="cv" style="background:linear-gradient(145deg,hsl(${h},62%,46%),hsl(${(h+35)%360},60%,26%))"><span class="ini">${esc(b.title.replace(/^the\s+/i,'').charAt(0).toUpperCase())}</span><small>${esc(b.author)}</small></div><div class="bi"><b>${esc(b.title)}</b><span class="tag ${a?'t-ok':'t-no'}">${a?'Available':'Issued'}</span></div></div>`
}

function animateNums(){
document.querySelectorAll('[data-n]').forEach(function(e){
var n=+e.getAttribute('data-n'),t0=null;
function f(t){
if(!t0)t0=t;
var k=Math.min((t-t0)/700,1);
e.textContent=Math.round(n*(1-Math.pow(1-k,3)));
if(k<1)requestAnimationFrame(f)
}
requestAnimationFrame(f)
})
}

function home(){
var T=totals(),pu=pc(T.i,T.t),pa=100-pu;
var act=S.log.filter(function(l){return !l.r}).slice(-5).reverse().map(function(l){
return `<div class="li"><span class="dot"></span><div><b>${esc(bk(l.b).title)}</b><small>${esc(mb(l.m).name)} · ${l.d}</small></div></div>`
}).join('')||'<p class="sub">Abhi koi book issued nahi hai.</p>';
var C=2*Math.PI*54,dash=(pu/100*C).toFixed(1);

return BANNER+`<div class="cta"><a class="btn" href="#books">📖 Books dekhein</a><a class="btn" href="#issue">🔄 Book issue karein</a><a class="btn gh" href="#circ">📈 Report dekhein</a></div>
<h2 style="margin-top:0">📊 Dashboard</h2><div class="grid">${stat(T.t,'Total books',100,'📚','c1')}${stat(T.a,'Available books',pa,'✅','c2')}${stat(T.i,'Issued books',pu,'🔄','c3')}${stat(S.members.length,'Total students',null,'🎓','c4')}</div>
<div class="two"><div class="card"><h3>Library usage</h3><div class="donut"><svg viewBox="0 0 140 140" width="150" height="150" role="img" aria-label="${pu}% books issued"><circle cx="70" cy="70" r="54" fill="none" stroke="var(--ac2)" stroke-width="16"/><circle cx="70" cy="70" r="54" fill="none" stroke="#e08a1e" stroke-width="16" stroke-linecap="round" stroke-dasharray="${dash} ${C.toFixed(1)}" transform="rotate(-90 70 70)"/><text x="70" y="68" text-anchor="middle" font-size="26" font-weight="700" fill="currentColor">${pu}%</text><text x="70" y="88" text-anchor="middle" font-size="11" fill="var(--mu)">issued</text></svg><div class="lg"><p><i style="background:#e08a1e"></i>Issued ${T.i} (${pu}%)</p><p><i style="background:var(--ac2);border:1px solid var(--bd)"></i>Available ${T.a} (${pa}%)</p></div></div></div>
<div class="card"><h3>🕒 Abhi issued (latest)</h3>${act}</div></div>
<h2>⭐ Books ek nazar mein</h2><div class="strip">${S.books.slice(0,10).map(bookCard).join('')}</div>`
}

var FILT='all';

function booksPage(){
FILT='all';
return head('📖','Book List',S.books.length+' business books · naam, author ya ID se search karein')+`<div class="searchbox"><span>🔍</span><input id="q" placeholder="Book ka naam likhein (small ya CAPITAL kuch bhi)..." oninput="drawBooks()"></div><div class="chips" id="chips"></div><div class="cnt" id="cnt"></div><div class="books" id="bt"></div>
<div class="card" style="margin-top:22px"><h3>➕ Nayi book add karein</h3><div class="row"><input id="nt" placeholder="Title"><input id="na" placeholder="Author"><input id="nc" type="number" min="1" value="1" style="max-width:110px"><button onclick="addBook()">Add</button></div></div>`
}

function setF(f){
FILT=f;
drawBooks()
}

function drawBooks(){
var q=norm(document.getElementById('q').value||'');
var L=S.books.filter(function(b){
var a=b.total-out(b.id);
return norm(b.title+' '+b.author+' '+b.id).indexOf(q)>-1&&(FILT=='all'||(FILT=='av'?a>0:a==0))
});
document.getElementById('chips').innerHTML=[['all','Sab'],['av','Available'],['is','Issued']].map(function(c){
return '<button class="'+(FILT==c[0]?'on':'')+'" onclick="setF(\''+c[0]+'\')">'+c[1]+'</button>'
}).join('');
document.getElementById('cnt').textContent=L.length+' books mili';
document.getElementById('bt').innerHTML=L.map(bookCard).join('')||'<p class="sub">Koi book nahi mili.</p>'
}

function addBook(){
var t=capw(nt.value),a=capw(na.value),c=parseInt(nc.value)||1;
if(!t||!a)return;
S.books.push({id:Math.max.apply(null,S.books.map(function(b){return b.id}))+1,title:t,author:a,total:c});
save();
render()
}

function issuePage(){
var ob=S.books.map(function(b){
return '<option value="'+esc(b.title)+'">'
}).join('');
var om=S.members.map(function(m){
return '<option value="'+esc(m.name)+'">'
}).join('');
var act=S.log.filter(function(l){return !l.r}).map(function(l){
return '<tr><td>'+esc(bk(l.b).title)+'</td><td>'+esc(mb(l.m).name)+'</td><td>'+l.d+'</td><td><button class="sec" onclick="ret('+l.id+')">Return</button></td></tr>'
}).join('');

return head('🔄','Issue &amp; Return','Book issue karein ya wapas lein')+'<div class="card"><h3>📤 Book issue karein</h3><div class="row"><input id="ib" list="bl" autocomplete="off" placeholder="Book ka naam"><datalist id="bl">'+ob+'</datalist><input id="im" list="ml" autocomplete="off" placeholder="Student ka naam"><datalist id="ml">'+om+'</datalist><button onclick="issue()">Issue</button></div><div class="msg" id="msg"></div></div>'+
'<h2>📥 Book wapas karein</h2><div class="card wrap"><table><tr><th>Book</th><th>Member</th><th>Issue date</th><th></th></tr>'+(act||'<tr><td colspan="4">Koi book issued nahi hai.</td></tr>')+'</table></div>'
}

function issue(){
var b=findBy(S.books,'title',ib.value),m=findBy(S.members,'name',im.value),M=document.getElementById('msg');
if(!b){M.textContent='❌ Ye book nahi mili, naam check karein.';return}
if(!m){M.textContent='❌ Ye student nahi mila, naam check karein.';return}
if(b.total-out(b.id)<1){M.textContent='⚠️ Ye book abhi available nahi hai.';return}
S.log.push({id:S.log.length?Math.max.apply(null,S.log.map(function(l){return l.id}))+1:1,b:b.id,m:m.id,d:today(),r:null});
save();
render()
}

function ret(id){
var l=S.log.find(function(x){return x.id==id});
l.r=today();
save();
render()
}

function membersPage(){
var r=S.members.map(function(m){
var n=S.log.filter(function(l){return l.m==m.id&&!l.r}).length,all=S.log.filter(function(l){return l.m==m.id}).length;
return `<div class="mc"><div class="av" style="background:hsl(${hue(m.id+3)},55%,42%)">${esc(m.name.charAt(0))}</div><div class="mi"><b>${esc(m.name)}</b><small>ID #${m.id}</small></div><div class="mn"><span class="tag ${n?'t-wr':'t-ok'}">${n} issued</span><small>Total: ${all}</small></div></div>`
}).join('');
return head('👥','Members','Total students: '+S.members.length)+`<div class="mg">${r}</div><div class="card" style="margin-top:22px"><h3>➕ Naya student add karein</h3><div class="row"><input id="mn" placeholder="Full name"><button onclick="addMember()">Add</button></div></div>`
}

function addMember(){
var n=mn.value.trim().split(/\s+/).map(function(w){
return w.charAt(0).toUpperCase()+w.slice(1).toLowerCase()
}).join(' ');
if(!n)return;
S.members.push({id:Math.max.apply(null,S.members.map(function(m){return m.id}))+1,name:n});
save();
render()
}

function logTable(a){
return '<div class="card wrap"><table><tr><th>Book</th><th>Member</th><th>Issued</th><th>Returned</th></tr>'+(a.map(function(l){
return '<tr><td>'+esc(bk(l.b).title)+'</td><td>'+esc(mb(l.m).name)+'</td><td>'+l.d+'</td><td>'+(l.r?l.r:'<span class="tag t-wr">Pending</span>')+'</td></tr>'
}).join('')||'<tr><td colspan="4">Abhi koi record nahi.</td></tr>')+'</table></div>'
}

function circPage(){
var T=totals(),n=S.log.length,ret=S.log.filter(function(l){return l.r}).length;
var bars=S.books.map(function(b){
var p=pc(out(b.id),b.total);
return '<div style="margin:10px 0"><div style="display:flex;justify-content:space-between;font-size:14px"><span>'+esc(b.title)+'</span><span class="pct">'+p+'% issued</span></div><div class="bar"><i style="width:'+p+'%;background:hsl('+hue(b.id)+',60%,45%)"></i></div></div>'
}).join('');
return head('📈','Book Circulation','Issue/return ka poora record aur percentage')+'<div class="grid">'+stat(n,'Total transactions',null,'🧾','c1')+stat(n-ret,'Abhi issued',pc(n-ret,n),'⏳','c3')+stat(ret,'Returned',pc(ret,n),'✅','c2')+stat(pc(T.i,T.t)+'%','Library utilization',pc(T.i,T.t),'📊','c4')+'</div><h2>Book-wise issue percentage</h2><div class="card">'+bars+'</div><h2>Saara record</h2>'+logTable(S.log.slice().reverse())
}

function labelTables(){
document.querySelectorAll('table').forEach(function(t){
var hd=t.querySelector('tr'),L=[].map.call(hd.querySelectorAll('th'),function(x){return x.textContent});
hd.classList.add('hd');
t.querySelectorAll('tr:not(.hd)').forEach(function(r){
[].forEach.call(r.children,function(c,i){
if(!c.hasAttribute('colspan')&&L[i])c.setAttribute('data-l',L[i])
})
})
})
}

function toggleFS(){
try{
var p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
if(p&&p.catch)p.catch(function(){})
}catch(e){}
}

function render(){
var h=(location.hash||'#home').slice(1);
if(!PAGES.some(function(p){return p[0]==h}))h='home';
document.getElementById('nav').innerHTML=PAGES.map(function(p){
return '<a href="#'+p[0]+'" class="'+(p[0]==h?'on':'')+'"><span class="ic">'+p[2]+'</span><span>'+p[1]+'</span></a>'
}).join('');
var f={home:home,books:booksPage,issue:issuePage,members:membersPage,circ:circPage}[h];
document.getElementById('app').innerHTML=f();
if(h=='books')drawBooks();
labelTables();
animateNums()
}

window.addEventListener('hashchange',function(){
render();
window.scrollTo(0,0)
});

load();
render();
                                                                                        
