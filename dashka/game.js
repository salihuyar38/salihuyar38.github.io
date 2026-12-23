"use strict";
const $=id=>document.getElementById(id);
/* ---------- story position ---------- */
const IDX=Object.fromEntries(STEPS.map((s,i)=>[s.id,i]));
const is=(...ids)=>ids.includes(STEPS[S.step].id),since=id=>S.step>=IDX[id],before=id=>S.step<IDX[id];
/* ---------- town map ---------- */
const W=60,H=44,WOOD=0,GRASS=1,PATH=2,WATER=3,DECK=4,SOIL=5,CONC=6,PLAZA=7,WHEAT=8;
const g=new Uint8Array(W*H),solid=new Uint8Array(W*H),at=(x,y)=>y*W+x;
const fill=(x0,y0,x1,y1,t)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)g[at(x,y)]=t};
const objs=[]; // static, sorted by feet line: {img,x,y,base}
const put=(img,x,y,base,w)=>objs.push({img,x,y,base,win:w});
const block=(x0,y0,x1,y1)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)solid[at(x,y)]=1};
fill(17,15,42,29,GRASS);fill(2,17,14,28,GRASS);fill(18,2,40,9,GRASS);fill(2,2,14,12,GRASS);fill(14,33,41,42,GRASS);
fill(47,14,57,30,GRASS);fill(47,3,57,10,GRASS);fill(41,15,42,30,GRASS);fill(43,0,46,H-1,WATER);
fill(2,22,42,23,PATH);fill(47,22,57,23,PATH);fill(22,8,23,17,PATH);fill(3,6,39,7,PATH);fill(28,24,29,33,PATH);fill(52,8,53,20,PATH);fill(22,17,36,17,PATH);
fill(18,28,28,28,PATH);fill(14,33,41,33,PATH);
fill(23,18,35,26,PLAZA);fill(49,20,57,26,PLAZA);fill(48,7,57,8,PATH);
fill(3,5,12,11,SOIL);fill(3,25,12,28,WHEAT);fill(14,34,24,42,CONC);fill(44,27,47,28,DECK);fill(43,22,46,23,DECK);
const MAZE=["#.###########","#...#.......#","###.#.#####.#","#...#.#...#.#","#.###.#.#.#.#","#.....#.#...#","#.#####.#####","#.......#####","#############"];
MAZE.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==="#"){const x=28+i,y=34+j;solid[at(x,y)]=1;put(hedge,x*T,y*T-8,y*T+15)}else g[at(28+i,34+j)]=PATH}));
function build(x,y,w,h,o){const b=house({w,h,...o});put(b.c,x*T+b.ox,y*T+b.oy,(y+h)*T-1,b.win);block(x,y,x+w-1,y+h-1)}
build(25,14,8,3,{roof:"#b03a4c",wall:"#f1e3c8",sign:"borscht",chimney:1,timber:1,flowers:1,door:3});
build(17,17,5,3,{roof:"#c9803a",wall:"#f5e6cf",sign:"bread",awning:"#d9713a",chimney:1,door:2});
build(18,25,4,3,{roof:"#3f7f8c",wall:"#f7f1e4",flowers:1,chimney:1,door:1,doorc:"#c21f5b"});
build(37,16,4,3,{roof:"#565b63",wall:"#26282d",sign:"phin",trim:"#6b3f22",doorc:"#7b4a2b",door:0,phin:1});
build(5,17,4,4,{roof:"#8a5a3a",wall:"#d9d3c6",brick:1,door:2});
build(26,2,5,3,{roof:"#7a549c",wall:"#f3e9e0",flowers:1,chimney:1,door:2});
build(34,2,4,3,{roof:"#8c3b2e",wall:"#e9e2d3",sign:"borscht",door:1,doorc:"#2b2d32",ruta:1});
build(9,2,4,2,{roof:"#a33b32",wall:"#c65b48",brick:1,door:1});
build(49,3,7,3,{roof:"#4a5563",wall:"#c7ccd0",sign:"dumbbell",brick:1,door:3});
build(49,17,3,3,{roof:"#7d5a94",wall:"#f1e6ee",sign:"sun",awning:"#8a4f7d",door:1});
build(54,17,4,3,{roof:"#c25a86",wall:"#f8e8ea",sign:"dress",awning:"#c25a86",door:1});
const thing=(img,tx,ty,dx=0)=>{put(img,tx*T+dx,(ty+1)*T-img.height,(ty+1)*T-1);solid[at(tx,ty)]=1};
for(const[x,y]of[[23,18],[35,18],[23,26],[35,26],[49,25],[57,25],[24,9],[20,24]])thing(lamp,x,y,3);
for(const[x,y]of[[24,15],[16,21],[30,30],[41,24],[54,13]]){thing(post,x,y,-5)}
for(const[x,y]of[[25,25],[33,25],[25,18],[33,18]])thing(planter,x,y);
thing(parkbench,39,25);block(39,25,40,25);thing(fountain,37,27,-9);block(37,27,38,28);
thing(ramp,15,36);block(15,36,17,36);thing(ramp,20,39);block(20,39,22,39);thing(ramp,16,41);block(16,41,18,41);
thing(bench,48,9);block(48,9,49,9);thing(bench,55,9);block(55,9,56,9);
for(let x=2;x<=13;x++){thing(fence,x,12)}for(let y=4;y<=11;y++)if(y<6||y>7)thing(fence,14,y);
for(const[x,y]of[[18,5],[20,9],[25,9],[32,9],[36,9],[40,4],[40,8],[33,3],[24,3],[18,16],[40,28],[33,28],[14,19],[2,20],[13,27],[47,16],[47,20],[56,29],[50,29],[48,5],[57,5],[26,35],[26,40],[17,29]])thing(bush,x,y,-1);
for(const[x,y]of[[19,3],[31,28],[25,28],[11,18],[2,26],[53,28],[57,12]])if(g[at(x,y)]!==WOOD){put(tree[(x+y)%3],x*T-8,(y+1)*T-43,(y+1)*T-1);solid[at(x,y)]=1}
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=at(x,y);if(g[i]===WOOD){solid[i]=1;const q=rnd(x,y);
 if((x+y)%2===0)put(tree[q*3|0],x*T-8+(q*5|0)-2,(y+1)*T-43+(q*4|0),(y+1)*T-1);else put(bush,x*T-1,y*T+1,y*T+14)}
 if(g[i]===WATER)solid[i]=1}
// the wood gap for each gated street
[[22,10,23,14],[15,6,17,7],[28,30,29,32],[52,11,53,13]].forEach(([a,b,c,d])=>{for(let y=b;y<=d;y++)for(let x=a;x<=c;x++){g[at(x,y)]=PATH;solid[at(x,y)]=0}});
for(let i=objs.length-1;i>=0;i--){const o=objs[i],x=Math.floor((o.x+(o.img===bush?1:8+2))/T),y=Math.floor(o.base/T);if((tree.includes(o.img)||o.img===bush)&&!solid[at(x,y)])objs.splice(i,1)}
objs.sort((a,b)=>a.base-b.base);
const GATES=[{n:"Garden Street",y:12,x:[22,23],from:"halyna1",by:"Luiza has the key."},{n:"The farm",x:[16],ys:[6,7],from:"petro1",by:"Granny Halyna has the key."},
 {n:"Linden Park",y:31,x:[28,29],from:"planks",by:"Bohdan has the key."},{n:"Gym lane",y:12,x:[52,53],from:"gym",by:"Nothing up there yet, just someone counting loudly."}];
const gtiles=GATES.map(q=>q.ys?q.ys.map(y=>[q.x[0],y]):q.x.map(x=>[x,q.y]));

/* ---------- pre-painted ground ---------- */
const ground=mk(W*T,H*T,(r)=>{
 const base={[WOOD]:"#24583a",[GRASS]:"#6db35a",[PATH]:"#dcc08c",[WATER]:"#3d8fb5",[DECK]:"#b98149",[SOIL]:"#8a5a3a",[CONC]:"#a7b0b4",[PLAZA]:"#cfc8b8",[WHEAT]:"#d9b44a"};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const t=g[at(x,y)],X=x*T,Y=y*T,q=s=>rnd(x,y,s);r(X,Y,T,T,base[t]);
  if(t===GRASS||t===WOOD){for(let k=0;k<5;k++){const a=X+(q(k+1)*14|0),b=Y+(q(k+9)*14|0);r(a,b,1,2,t?"#569c49":"#1c4a30");r(a+1,b+1,1,1,t?"#8ccb70":"#2f6a47")}
   if(t===GRASS&&q(30)<.14){const c=["#fff","#ffd23f","#e07a9a","#b9a3e8"][q(31)*4|0];for(const[a,b]of[[4,5],[9,10]]){r(X+a,Y+b-1,1,3,c);r(X+a-1,Y+b,3,1,c);r(X+a,Y+b,1,1,"#e6a21f")}}}
  if(t===PATH){for(let k=0;k<4;k++)r(X+(q(k)*13|0),Y+(q(k+5)*14|0),2,1,k%2?"#c6a670":"#ecd6a8")}
  if(t===PLAZA){for(let a=0;a<2;a++)for(let b=0;b<2;b++){const s=q(a*2+b);r(X+a*8,Y+b*8,7,7,s<.3?"#d9d3c5":s<.6?"#c6beac":"#cfc8b8")}for(let a=0;a<2;a++){r(X,Y+a*8+7,T,1,"#aaa18d");r(X+a*8+7,Y,1,T,"#aaa18d")}}
  if(t===CONC){r(X,Y+15,T,1,"#8f999d");r(X+15,Y,1,T,"#8f999d");if(q(2)<.2)r(X+4,Y+6,5,1,"#96a0a4")}
  if(t===SOIL)for(let k=0;k<4;k++){r(X,Y+k*4+3,T,1,"#6d4429");r(X+(q(k)*13|0),Y+k*4+1,2,1,"#a37048")}
  if(t===WHEAT)for(let k=0;k<8;k++){const a=X+k*2,b=Y+(q(k)*5|0);r(a,b+2,1,11,"#b98a2c");r(a,b,1,4,"#f2d878")}
  if(t===DECK){for(let k=0;k<4;k++){r(X+k*4+3,Y,1,T,"#8c5c30");r(X+k*4,Y+1,2,1,"#d5a067")}}
 }
 // soft edges where a surface meets grass, and river banks
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const t=g[at(x,y)],X=x*T,Y=y*T;
  if(t===PATH||t===SOIL||t===CONC||t===PLAZA)[[0,-1],[0,1],[-1,0],[1,0]].forEach(([a,b],k)=>{const n=g[at(x+a,y+b)];if(n>1)return;const c=n?"#6db35a":"#24583a",d=n?"#4f9145":"#1c4a30";
   for(let i=0;i<T;i+=2){const l=1+(rnd(X+i,Y+k)*3|0);if(k===0){r(X+i,Y,2,l,c);r(X+i,Y+l,2,1,d)}if(k===1)r(X+i,Y+T-l,2,l,c);if(k===2)r(X,Y+i,l,2,c);if(k===3)r(X+T-l,Y+i,l,2,c)}});
  if(t===WATER){if(g[at(x-1,y)]!==WATER&&g[at(x-1,y)]!==DECK){r(X,Y,3,T,"#8a6b45");r(X+3,Y,2,T,"#7cc0d8")}if(g[at(x+1,y)]!==WATER&&g[at(x+1,y)]!==DECK){r(X+13,Y,3,T,"#8a6b45");r(X+11,Y,2,T,"#7cc0d8")}}}
 for(const x of[44,45,46]){r(x*T,27*T,T,1,"#5b3a1c");r(x*T,29*T-1,T,2,"#5b3a1c")}
 // sunflower mosaic in the middle of the square
 for(let y=-38;y<38;y+=2)for(let x=-38;x<38;x+=2){const d=Math.hypot(x+1,y+1),a=Math.atan2(y+1,x+1);let c=null;if(d<13)c=(x+y&2)?"#8a5a3a":"#744a30";else if(d<27+7*Math.cos(a*12))c=d>22?"#e9b93a":"#d99f2c";else if(d>34&&d<38)c="#5b8fae";if(c)r(29*T+8+x,22*T+x*0+y,2,2,(x&6)===0&&d>=13?shade(c,.12):c)}
 r(16*T,34*T+9,7*T,2,"#ffd23f");r(18*T,38*T,3*T,2,"#c21f5b");
});

/* ---------- state ---------- */
const KEY="dashka-town-v1"; // v:2 is the date story; older saves keep their coins, clothes and sunflowers
const SUNS=[[34,28],[13,18],[20,8],[39,3],[3,3],[40,27],[24,41],[39,38],[56,27],[48,29],[56,8],[30,41]];
const BERRIES=[];for(let y=5;y<=9;y+=2)for(let x=4;x<=12;x+=2)BERRIES.push([x,y]);
const PLANKS=[[39,35],[35,37],[19,37]];
const CATS=[[38,8],[20,4],[35,8]];
const fresh=()=>({step:0,xp:0,coins:0,x:23.5*T,y:28.7*T,suns:[],berries:[],planks:[],cat:0,owned:["vysh"],outfit:"vysh",board:false,time:0,ans:{},ruta:0,photos:[],invited:[],v:2});
let S=fresh(),playing=false,busy=false;
const convert=s=>!s?null:s.v===2?{...fresh(),...s}:s.v===1?{...fresh(),coins:s.coins,suns:s.suns.filter(i=>i<SUNS.length),owned:s.owned,outfit:s.outfit}:null;
const load=()=>{try{const s=JSON.parse(localStorage.getItem(KEY));return convert(s)}catch{return null}};
const save=()=>{if(playing)try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const level=()=>1+Math.floor(S.xp/100),rank=()=>RANKS[Math.min(RANKS.length-1,Math.floor((level()-1)/3))];
const look=()=>({...WHO.dashka.look,...OUTFITS.find(o=>o.id===S.outfit).look});
const bag=()=>{const b=[],add=(k,on,n)=>on&&b.push([k,n]);add("flour",is("olena2"));add("bread",since("halyna1")&&before("bohdan1"));add("cat",is("halyna2"));add("beet",since("petro1")&&before("bohdan1"));
 add("berry",since("berries")&&before("bohdan1"),since("petro2")?8:S.berries.length);add("plank",since("planks")&&before("ivan1"),S.planks.length);add("sun",S.suns.length,S.suns.length);return b};

/* ---------- inside: two 10 by 8 rooms, kept under the woods in the south corners of the map ---------- */
const furnish=l=>l.map(([img,x,y])=>({img,tx:x,ty:y,x:x*T+(16-img.width)/2|0,y:(y+1)*T-img.height,base:(y+1)*T-1}));
const ROOMS=[
 {id:"phin",x:2,y:34,has:(x,y)=>x<13&&y>32,door:[37,19],exit:[6,41],art:roomArt,glow:.16,wall:(x,y)=>y===36&&x>=8,open:()=>since("cafe"),
  objs:[{img:counter,x:8*T-1,y:37*T-30,base:37*T-1},...furnish([[wtable,5,39],[stool,9,39],[wtable,10,39],[bigplant,2,41],[bigplant,11,41],[stool,9,41]])]},
 {id:"ruta",x:48,y:34,has:(x,y)=>x>47&&y>32,door:[35,5],exit:[52,41],art:rutaArt,glow:.3,wall:(x,y)=>y===36&&(x>=55||x<=52),open:()=>since("bohdan1")||is("picnic")&&!!S.ruta,
  objs:[{img:pass,x:55*T-1,y:37*T-30,base:37*T-1},...furnish([[rtable,50,39],[chair,55,39],[rtable,56,39],[vase,48,41],[vase,57,41],[chair,55,41],[rtable,56,41]])],lamps:[49,54.5]}
];
const roomAt=(tx,ty)=>ROOMS.find(q=>q.has(tx,ty)),inside=()=>roomAt(S.x/T,(S.y-2)/T);
const roomSolid=(q,x,y)=>x<q.x||x>=q.x+10||y<36||y>=q.y+8||q.wall(x,y)||q.objs.some(f=>f.tx===x&&f.ty===y);
let served=false; // the borscht is on the table
function go2(t,dir){[S.x,S.y]=tileXY(t);P.dir=dir;path=null;SFX.open();if(follows())startFollow(S.x+12,S.y);hud()}
const enter=(q=ROOMS[0])=>go2(q.exit,"up"),leave=()=>go2(inside().door,"down");

/* ---------- people ---------- */
const HOME={oksana:[56,35],salih:[30,18],olena:[22,20],taras:[9,21],halyna:[31,5],petro:[13,5],bohdan:[42,21],mia:[23,35],ivan:[45,28],linh:[8,35],marko:[51,20],solomiya:[56,20],gymsalih:[53,7]};
const TABLE={olena:[25,20],taras:[26,20],halyna:[27,20],petro:[29,20],bohdan:[30,20],mia:[31,20],ivan:[26,23],linh:[27,23],solomiya:[30,23],salih:[29,23],marko:[31,23]};
const SEAT=[28,23],SALIH={picnic:[36,6],skate:[20,35],boat:[46,27],dance:[33,23],free:[41,26]},SITS={cafesit:[4,39],picnic:[49,39],seat:SEAT,stars:[39,26]};
let npcs=[];
const away=()=>since("olena1")&&before("picnic"); // Salih is at the Ausländerbehörde
const party=()=>since("seat"),follows=()=>is("cafe","cafesit","stars")||is("picnic")&&!!S.ruta;
function cast(){const d=party();npcs=Object.entries(d?{...TABLE,oksana:HOME.oksana}:HOME).filter(([k])=>k==="salih"?!follows()&&!is("note","gym")&&!away():k==="gymsalih"?is("note","gym"):true)
 .map(([k,[x,y]])=>{if(k==="salih"&&SALIH[STEPS[S.step].id])[x,y]=SALIH[STEPS[S.step].id];return{k,x:x*T+8,y:y*T+13,tx:x,ty:y,dir:d&&y===23&&k!=="salih"||k==="salih"&&is("seat")?"up":"down"}})}
const salihSheet=()=>{const k=is("meet","cafe","cafesit","picnic","skate","boat","dance","stars","free")?"datesalih":"salih";return sheet(k,WHO[k].look)};
const noteOn=()=>is("note","gym")||away(),tableOn=()=>since("dinner");
// Salih walks behind Dashka on some dates
let F={x:0,y:0,dir:"down",f:0},trail=[];
function startFollow(x,y){F={x,y,dir:"down",f:0,go:false};trail=[];const n=Math.max(1,Math.hypot(S.x-x,S.y-y)/3|0);for(let i=1;i<=n;i++)trail.push([x+(S.x-x)*i/n,y+(S.y-y)*i/n])}
// Salih runs out of the café, Dashka stays at the table
let running=null;
function runOff(done){busy=true;trail=[];running=done;SFX.open()}
function runStep(d){F.dir="down";F.go=true;F.f+=d*14;F.y+=78*d;if(F.y>tileXY(ROOMS[0].exit)[1]+4){const f=running;running=null;F.hide=true;F.go=false;setTimeout(f,700)}}
function followStep(d){const l=trail[trail.length-1];if(!l||Math.hypot(l[0]-S.x,l[1]-S.y)>=3)trail.push([S.x,S.y]);F.go=false;
 for(let left=(S.board?135:90)*d;left>0&&trail.length>7;){const[x,y]=trail[0],dx=x-F.x,dy=y-F.y,m=Math.hypot(dx,dy);if(m>.3)F.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):dy>0?"down":"up";F.go=true;if(m<=left){F.x=x;F.y=y;left-=m;trail.shift()}else{F.x+=dx/m*left;F.y+=dy/m*left;left=0}}
 F.f=F.go?F.f+d*8:0}
const isSolid=(x,y)=>{if(x<0||y<0||x>=W||y>=H)return true;const q=roomAt(x,y);if(q)return roomSolid(q,x,y);if(solid[at(x,y)])return true;
 if(before("ivan1")&&y>=22&&y<=23&&(x===44||x===45))return true;
 for(let i=0;i<GATES.length;i++)if(before(GATES[i].from)&&gtiles[i].some(q=>q[0]===x&&q[1]===y))return true;
 if(noteOn()&&x===29&&y===17)return true;
 if(tableOn()&&(y===21||y===22)&&x>=25&&x<=31)return true;
 return npcs.some(n=>n.tx===x&&n.ty===y)};
const geese=[{x:4*T,y:6*T+13,a:3,b:12,v:26},{x:11*T,y:8*T+13,a:3,b:12,v:-32},{x:7*T,y:10*T+13,a:3,b:12,v:29}];
let honk=0;
const catPos=()=>{const c=CATS[Math.min(S.cat,2)];return[c[0]*T+8,c[1]*T+13]};
let catAt=null; // animated position

/* ---------- sound ---------- */
let AC=null,mute=false;try{mute=localStorage.getItem(KEY+"-mute")==="1"}catch{}
const beep=(notes,d=.09,type="square",v=.035)=>{if(mute)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume();notes.forEach((f,i)=>{const o=AC.createOscillator(),a=AC.createGain(),t=AC.currentTime+i*d;o.type=type;o.frequency.value=f;a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.0008,t+d*1.4);o.connect(a).connect(AC.destination);o.start(t);o.stop(t+d*1.5)})}catch{}};
const SFX={talk:()=>beep([420],.04),pick:()=>beep([660,880]),win:()=>beep([523,659,784,1047],.11),bad:()=>beep([200,150],.12,"sawtooth"),open:()=>beep([392,523,659],.12,"triangle",.07)};

/* ---------- UI ---------- */
let toastT;const toast=(txt,ic)=>{const t=$("toast");t.textContent="";if(ic)t.append(iconEl(ic,2));t.append(txt);t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,2800)};
function hud(){const s=STEPS[S.step];$("qt").textContent=s.t;let goal=is("cafe")&&inside()?"Order at the counter with Linh":is("picnic")&&S.ruta?inside()?"Sit down at the table on the left":"Go into Ruta with Salih":s.g;if(is("berries"))goal+=` (${S.berries.length}/8)`;if(is("planks"))goal+=` (${S.planks.length}/3)`;if(is("guests"))goal+=` (${S.invited.length}/3)`;if(is("free"))goal+=` (${S.suns.length}/${SUNS.length})`;
 $("qg").textContent=goal;$("rank").textContent=rank();$("lv").textContent=level();$("xp").style.width=S.xp%100+"%"}
function gain(xp,coins){const a=level(),r0=rank();S.xp+=xp;S.coins+=coins;if(level()>a){SFX.win();setTimeout(()=>toast(rank()!==r0?`Level ${level()}: ${rank()}!`:`Level ${level()}!`,"sun"),900)}hud()}
function advance(n=S.step+1){S.step=n;cast();if(is("cafe"))startFollow(...tileXY(HOME.salih));if(is("stars"))startFollow(...tileXY(SALIH.dance));hud();save()}
const tileXY=([x,y])=>[x*T+8,y*T+13];
let lines=null;
function say(k,arr,done){lines={arr:arr.slice(),done};busy=true;path=null;stick=null;$("stick").hidden=true;const t=$("talk"),w=WHO[k],c=t.querySelector("canvas").getContext("2d");
 c.clearRect(0,0,16,16);if(w){c.drawImage((k==="salih"?salihSheet():(k==="dashka"?sheet("me-"+S.outfit,look()):sheet(k,w.look))).down[0],2,k==="salih"&&!is("meet","cafe","cafesit","picnic","skate","boat","dance","stars","free")?0:3,16,16,0,0,16,16)}else c.drawImage(IC[k]||IC.sun,0,0);
 t.querySelector("b").textContent=w?w.name:k==="cat"?"Murchyk":"A note";t.hidden=false;next(true)}
// several people talking in turn: [[who, line], ...]
function scene(list,done){if(!list.length)return done();say(list[0][0],[list[0][1]],()=>scene(list.slice(1),done))}
function next(first){if(!lines)return;if(!lines.arr.length){const d=lines.done;lines=null;busy=false;$("talk").hidden=true;d&&d();return}$("talk").querySelector("p").textContent=lines.arr.shift();SFX.talk()}
$("talk").addEventListener("click",()=>next());
// a question with answers to pick from; Salih remembers the answer later
function ask(id,done){const[q,opts]=ASK[id];say("salih",[q]);lines=null;$("talk").classList.add("asking");const b=$("picks");b.textContent="";
 opts.forEach(([txt,reply],i)=>{const e=document.createElement("button");e.textContent=txt;e.onclick=ev=>{ev.stopPropagation();$("talk").classList.remove("asking");b.textContent="";S.ans[id]=i;save();love=2.5;SFX.pick();say("salih",[reply],done)};b.append(e)});b.firstChild.focus({preventScroll:true})}
function open(html){busy=true;path=null;stick=null;$("stick").hidden=true;$("panel").innerHTML=html;$("panel").querySelectorAll("[data-ic]").forEach(e=>e.prepend(iconEl(e.dataset.ic,+e.dataset.s||3)));$("over").hidden=false;$("panel").querySelector("button")?.focus({preventScroll:true})}
function close(){panelDir=null;$("over").hidden=true;$("panel").textContent="";busy=false;panelKey=null}
let panelKey=null,panelDir=null,love=0;
const itemHTML=([k,n])=>`<div data-ic="${k}">${ITEMS[k]}${n!==undefined?` ×${n}`:""}</div>`;
function openBag(){if(busy||!playing)return;const b=bag();
 open(`<h2>Dashka's bag</h2><div class="items"><div data-ic="coin">${S.coins} coins</div>${b.map(itemHTML).join("")}</div>
 ${b.length?"":"<p style='margin-top:14px'>Just coins and pocket lint. Plenty of room for memories.</p>"}
 <p style="margin:16px 0 0">${rank()}, level ${level()}. ${100-S.xp%100} points to the next level.</p>
 <div class="row"><button class="btn" id="bClose">Back to town</button><button class="btn alt" id="bAlbum">Photo album</button>${S.photos.length>1?`<button class="btn alt" id="bBoard">Skateboard: ${S.board?"on":"off"}</button>`:""}<button class="btn alt" id="bMute">Sound: ${mute?"off":"on"}</button></div>`);
 $("bClose").onclick=close;panelKey="esc";$("bAlbum").onclick=album;if($("bBoard"))$("bBoard").onclick=()=>{S.board=!S.board;save();close()};
 $("bMute").onclick=e=>{mute=!mute;try{localStorage.setItem(KEY+"-mute",mute?"1":"0")}catch{}e.target.textContent="Sound: "+(mute?"off":"on")}}
function shop(done){const free=is("dress");const draw=()=>{open(`<h2>Solomiya's window</h2><p>${free&&!S.gift?"Salih already paid. Pick one new outfit.":`You have ${S.coins} coins. Sunflowers around town are worth 5 each.`}</p><div class="items">${OUTFITS.map(o=>`<button data-o="${o.id}" class="${S.outfit===o.id?"on":""}"><span></span>${o.name}<b>${S.outfit===o.id?"Wearing":S.owned.includes(o.id)?"Wear it":free&&!S.gift?"A gift":o.cost+" coins"}</b></button>`).join("")}</div><div class="row"><button class="btn" id="sClose">Done</button></div>`);
 panelKey=free?null:"esc";$("sClose").onclick=()=>{if(free&&!S.gift&&S.owned.length<OUTFITS.length){toast("Pick one first, it's a gift","dress");return}close();done&&done()};$("panel").querySelectorAll("[data-o]").forEach(b=>{const o=OUTFITS.find(q=>q.id===b.dataset.o),c=mk(20,30,(r,q)=>q.drawImage(sheet("o-"+o.id,{...WHO.dashka.look,...o.look}).down[0],0,0));c.className="ic";c.style.width="60px";c.style.height="90px";b.firstChild.append(c);
  b.onclick=()=>{if(!S.owned.includes(o.id)&&free&&!S.gift){S.gift=1;S.owned.push(o.id);SFX.win()}else if(!S.owned.includes(o.id)){if(S.coins<o.cost){toast(`${o.cost-S.coins} coins short`,"coin");SFX.bad();return}S.coins-=o.cost;S.owned.push(o.id);SFX.win()}S.outfit=o.id;save();draw()}})};draw()}

/* ---------- mini-games ---------- */
function fishing(done){let got=0,p=0,v=1,raf,last=0,zone=40,size=26,cool=0;
 open(`<h2>Gone fishing</h2><p>Stop the marker inside the green water. Land 3 fish.</p><div class="bar"><i id="fz"></i><u id="fm"></u></div><div class="row"><button class="btn" id="fb">Reel in!</button><span class="count" id="fc">0 / 3</span></div>`);
 const place=()=>{size=26-got*5;zone=8+Math.random()*(84-size);$("fz").style.left=zone+"%";$("fz").style.width=size+"%"};place();
 const pull=()=>{if(cool>0)return;cool=.35;if(p>=zone&&p<=zone+size){got++;SFX.pick();$("fc").textContent=got+" / 3";if(got===3){cancelAnimationFrame(raf);panelKey=null;setTimeout(()=>{close();done()},500);return}place()}else{SFX.bad();$("fc").textContent=`${got} / 3, it slipped away`}};
 $("fb").onclick=pull;panelKey=pull;
 const tick=t=>{const d=Math.min(.05,(t-last)/1000||0);last=t;cool-=d;p+=v*d*(62+got*16);if(p>99){p=99;v=-1}if(p<0){p=0;v=1}if(!$("fm"))return;$("fm").style.left=p+"%";raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick)}
function matcha(done){const K=[["glass","Glass"],["powder","Matcha"],["whisk","Whisk"],["coconut","Coconut"]];let round=0,seq=[],i=0,lock=true;
 open(`<h2>Matcha Coconut Cloud</h2><p id="mt">Watch the order, then repeat it.</p><div class="items" style="grid-template-columns:repeat(4,minmax(0,1fr))">${K.map(([k,n],j)=>`<button data-j="${j}" data-ic="${k}">${n}</button>`).join("")}</div><div class="row"><span class="count" id="mc">Your cup</span></div>`);
 const bt=[...$("panel").querySelectorAll("[data-j]")],tone=[330,392,494,587];
 const lit=(j,ms)=>{const e=bt[j];if(!e.isConnected)return;e.classList.add("lit");beep([tone[j]],.18,"triangle",.08);setTimeout(()=>e.classList.remove("lit"),ms)};
 const show=()=>{lock=true;i=0;$("mt").textContent="Watch the order…";seq.forEach((j,n)=>setTimeout(()=>lit(j,380),700+n*600));setTimeout(()=>{if($("mt")){$("mt").textContent="Your turn.";lock=false}},700+seq.length*600)};
 const start=()=>{$("mc").textContent=["Your cup","Salih's cup"][round];seq=Array.from({length:3+round},()=>Math.random()*4|0);matcha.seq=seq;show()};
 bt.forEach((e,j)=>e.onclick=()=>{if(lock)return;lit(j,160);if(seq[i]!==j){lock=true;SFX.bad();$("mt").textContent="Not quite. Linh shows you again.";setTimeout(show,1000);return}
  if(++i===seq.length){lock=true;round++;SFX.pick();if(round===2){$("mt").textContent="Perfect foam.";setTimeout(()=>{close();done()},800)}else{$("mt").textContent="Lovely. Next cup.";setTimeout(start,900)}}});start()}
function gymGame(done){let n=0,r=200,raf,last=0,hold=0;
 open(`<h2>Last eight reps</h2><p>Press when the gold ring meets the green one.</p><div class="ring"><i id="gr"></i><span class="count" id="gc">0</span></div><div class="row" style="justify-content:center"><button class="btn" id="gb">Lift!</button><span id="gt"></span></div>`);
 const lift=()=>{if(hold>0)return;hold=.22;const ok=Math.abs(r-98)<27;if(ok){n++;SFX.pick();$("gc").textContent=n;$("gt").textContent=["Good!","Up!","Strong!","Easy!"][n%4]}else{SFX.bad();$("gt").textContent=r>98?"Too early":"Too late"}
  if(n>=8){cancelAnimationFrame(raf);panelKey=null;setTimeout(()=>{close();done()},500);return}r=200};
 $("gb").onclick=lift;panelKey=lift;
 const tick=t=>{const d=Math.min(.05,(t-last)/1000||0);last=t;hold-=d;r-=d*(88+n*9);if(r<56)r=200;const e=$("gr");if(!e)return;e.style.width=e.style.height=r+"px";raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick)}
/* ---------- date mini-games ---------- */
const ARW=["up","down","left","right"],ACOL=["#ffd23f","#6fc3e0","#e07a9a","#8fd07a"];
const arrowBtns=()=>`<div class="pad">${[2,0,1,3].map(d=>`<button data-d="${d}" aria-label="${ARW[d]}"><svg viewBox="0 0 24 24" width="30" height="30" style="transform:rotate(${[0,180,-90,90][d]}deg)"><path fill="${ACOL[d]}" d="M12 3l9 10h-5v8H8v-8H3z"/></svg></button>`).join("")}</div>`;
const bindPad=f=>{panelDir=f;$("panel").querySelectorAll("[data-d]").forEach(b=>b.addEventListener("pointerdown",e=>{e.preventDefault();f(+b.dataset.d)}))};
function skate(done){const N=["Ollie","Kickflip","Tre flip"];let n=0,seq=[],i=0,left=1,raf,last=0,run=true,total=5;
 open(`<h2>Show him how it's done</h2><p id="sk">Press the arrows in order before the time runs out.</p><div class="seq" id="sq"></div><div class="bar" style="height:14px"><i id="st" style="left:0"></i></div>${arrowBtns()}<div class="row"><span class="count" id="sn"></span></div>`);
 const paint=()=>{$("sq").innerHTML=seq.map((d,j)=>`<svg viewBox="0 0 24 24" width="40" height="40" style="opacity:${j<i?.25:1};transform:rotate(${[0,180,-90,90][d]}deg)"><path fill="${ACOL[d]}" d="M12 3l9 10h-5v8H8v-8H3z"/></svg>`).join("");$("sn").textContent=`${N[n]}, trick ${n+1} of 3`};
 const deal=()=>{seq=Array.from({length:3+n},()=>Math.random()*4|0);i=0;left=1;total=5+n*.6;run=true;paint()};skate.st=()=>run?seq[i]:-1;deal();
 const fail=m=>{run=false;SFX.bad();$("sk").textContent=m;setTimeout(()=>{if($("sq"))deal()},900)};
 bindPad(d=>{if(!run)return;if(seq[i]!==d)return fail("Wobble! Same trick again.");i++;beep([330+i*70]);paint();if(i===seq.length){run=false;SFX.pick();$("sk").textContent=["Clean!","He's clapping!","He fell off his board clapping."][n];if(++n===3){cancelAnimationFrame(raf);setTimeout(()=>{close();done()},1000)}else setTimeout(deal,900)}});
 const tick=t=>{const d=Math.min(.05,(t-last)/1000||0);last=t;if(!$("st"))return;if(run&&(left-=d/total)<=0)fail("Too slow. Breathe, and again.");$("st").style.width=Math.max(0,left*100)+"%";raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick)}
function boat(done){let x=60,vx=0,got=0,t0=0,last=0,raf,things=[],spawn=0,hurt=0,tx=null,scroll=0;
 open(`<h2>Lanterns on the river</h2><p>Steer left and right. Catch 8 lanterns, avoid the logs.</p><canvas id="bc" width="120" height="130" class="mini" style="--r:.923"></canvas><div class="row"><span class="count" id="bn">0 / 8</span><div class="pad two"><button data-s="-1" aria-label="left">◀</button><button data-s="1" aria-label="right">▶</button></div></div>`);
 const c=$("bc"),q=c.getContext("2d");panelDir=d=>{if(d>1){vx=d===2?-1:1;tx=null}};panelUp=()=>vx=0;
 $("panel").querySelectorAll("[data-s]").forEach(b=>{b.addEventListener("pointerdown",e=>{e.preventDefault();vx=+b.dataset.s;tx=null});for(const ev of["pointerup","pointerleave","pointercancel"])b.addEventListener(ev,()=>vx=0)});
 const aim=e=>{const r=c.getBoundingClientRect();tx=(e.clientX-r.left)/r.width*120};c.addEventListener("pointerdown",aim);c.addEventListener("pointermove",e=>{if(e.buttons)aim(e)});
 boat.st=()=>({x,things,set:v=>tx=v});
 const end=()=>{cancelAnimationFrame(raf);panelUp=null;setTimeout(()=>{close();done()},700)};
 const tick=t=>{const d=Math.min(.05,(t-last)/1000||0);last=t;if(!c.isConnected)return;scroll+=d*38;if(tx!==null)x+=Math.max(-95*d,Math.min(95*d,tx-x));else x+=vx*95*d;x=Math.max(20,Math.min(100,x));hurt-=d;
  if((spawn-=d)<0){spawn=.72;things.push({x:20+Math.random()*80,y:-10,log:Math.random()<.32})}
  for(const o of things){o.y+=d*38;if(!o.hit&&Math.abs(o.y-104)<11&&Math.abs(o.x-x)<(o.log?17:15)){o.hit=true;if(o.log){if(hurt<0){hurt=1.2;got=Math.max(0,got-1);SFX.bad()}}else{got++;SFX.pick()}$("bn").textContent=got+" / 8"}}
  things=things.filter(o=>o.y<145&&!(o.hit&&!o.log));
  q.fillStyle="#2b5f86";q.fillRect(0,0,120,130);for(let i=0;i<26;i++){q.fillStyle=i%2?"#4d8db3":"#214c6e";q.fillRect(14+rnd(i,1)*88|0,(rnd(i,2)*130+scroll)%130|0,6,1)}
  for(const sx of[0,110]){q.fillStyle="#3f7a45";q.fillRect(sx,0,10,130);for(let i=0;i<7;i++)q.drawImage(bush,sx?106:-6,((i*20+scroll)%140|0)-14)}
  for(const o of things){if(o.log){q.fillStyle="#22191f";q.fillRect(o.x-13|0,o.y-4|0,26,8);q.fillStyle="#7a532f";q.fillRect(o.x-12|0,o.y-3|0,24,6);q.fillStyle="#a87843";q.fillRect(o.x-12|0,o.y-3|0,24,2)}else{q.globalAlpha=.7;q.drawImage(glowImg,o.x-16|0,o.y-16|0,32,32);q.globalAlpha=1;q.fillStyle="#22191f";q.fillRect(o.x-5|0,o.y-6|0,10,11);q.fillStyle="#ffd98a";q.fillRect(o.x-4|0,o.y-5|0,8,9);q.fillStyle="#e2503f";q.fillRect(o.x-4|0,o.y-5|0,8,2)}}
  if(!(hurt>0&&(t/90|0)%2)){const X=x|0;q.fillStyle="#22191f";q.fillRect(X-13,96,26,26);q.fillRect(X-9,91,18,5);q.fillStyle="#a56a38";q.fillRect(X-12,97,24,24);q.fillRect(X-8,92,16,5);q.fillStyle="#6d4426";q.fillRect(X-9,100,18,18);q.drawImage(sheet("me-"+S.outfit,look()).up[0],0,0,20,20,X-14,94,20,20);q.drawImage(sheet("datesalih",WHO.datesalih.look).up[0],0,0,20,20,X-5,97,20,20)}
  if(got>=8)return end();raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick)}
function dance(done){const N=16,notes=Array.from({length:N},(_,i)=>({d:Math.random()*4|0,t:1.6+i*.62}));let t0=null,ok=0,raf,flash=[0,0,0,0],now=0;
 open(`<h2>One dance</h2><p>Press each arrow when it reaches the line.</p><canvas id="dc" width="128" height="120" class="mini" style="--r:1.067"></canvas>${arrowBtns()}<div class="row"><span class="count" id="dn">Listen…</span></div>`);
 const c=$("dc"),q=c.getContext("2d"),lane=[1,2,0,3];dance.st=()=>notes.find(n=>!n.s&&Math.abs(n.t-now)<.06)?.d??-1;
 bindPad(d=>{flash[d]=.15;const n=notes.find(n=>!n.s&&n.d===d&&Math.abs(n.t-now)<.24);if(n){n.s=1;ok++;beep([[523,392,440,587][d]],.16,"triangle",.09);$("dn").textContent=["Nice!","Smooth!","Twirl!","He's smiling!"][ok%4]}});
 let last=0;const tick=t=>{if(!c.isConnected)return;t0=t0??t;const dt=(t-last)/1000;last=t;now=(t-t0)/1000;q.fillStyle="#2a2350";q.fillRect(0,0,128,120);
  for(let i=0;i<4;i++){q.fillStyle=(Math.floor(now/.62)+i)%2?"#352c66":"#3d3375";q.fillRect(i*32,0,32,120)}
  q.fillStyle="#fff";q.fillRect(0,98,128,2);for(let d=0;d<4;d++){flash[d]-=dt;if(flash[d]>0){q.fillStyle="rgba(255,255,255,.3)";q.fillRect(lane[d]*32,84,32,30)}}
  for(const n of notes){if(n.s===1)continue;const y=98-(n.t-now)*62;if(!n.s&&now-n.t>.26){n.s=2;$("dn").textContent="Oops, that was a foot"}if(y<-14||y>130)continue;q.save();q.globalAlpha=n.s?.3:1;q.translate(lane[n.d]*32+16,y|0);q.rotate([0,Math.PI,-Math.PI/2,Math.PI/2][n.d]);for(const[c,o]of[["#22191f",1],[ACOL[n.d],0]]){q.fillStyle=c;for(let i=0;i<5;i++)q.fillRect(-2-i*2-o,-10+i*2-o,4+i*4+o*2,2+o*2);q.fillRect(-3-o,0-o,6+o*2,9+o*2)}q.restore()}
  const b=Math.sin(now/.62*Math.PI)>0?0:1;q.drawImage(sheet("me-"+S.outfit,look()).right[b],0,0,20,30,46,2+b,20,30);q.drawImage(sheet("datesalih",WHO.datesalih.look).left[b],0,0,20,30,60,3-b,20,30);
  if(now>notes[N-1].t+1){panelDir=null;S.dance=Math.max(S.dance||0,ok);SFX.win();$("dn").textContent=`${ok} of ${N} steps. ${ok>12?"Wow.":ok>7?"Lovely.":"Very brave."}`;setTimeout(()=>{close();done()},1500);return}
  raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick)}
function stars(done){const H=[[80,38],[96,24],[116,26],[124,44],[112,66],[80,92],[48,66],[36,44],[44,26],[64,24]];let n=0;
 open(`<h2>Look up</h2><p id="sp">Salih sees a shape up there. Connect the stars, start with the bright one.</p><canvas id="sc" width="160" height="112" class="mini" style="--r:1.43;cursor:pointer"></canvas>`);
 const c=$("sc"),q=c.getContext("2d");let raf;
 const paint=t=>{if(!c.isConnected)return;q.fillStyle="#171a3d";q.fillRect(0,0,160,112);for(let i=0;i<60;i++){q.fillStyle=Math.sin(t/500+i)>.4?"#8f95d0":"#4a4f8a";q.fillRect(rnd(i,1)*160|0,rnd(i,2)*100|0,1,1)}
  q.fillStyle="#0e2a24";q.fillRect(0,103,160,9);for(let i=0;i<20;i++)q.fillRect(i*8,100-(rnd(i,4)*4|0),7,6);
  q.strokeStyle="#ff8fb0";q.lineWidth=2;q.beginPath();for(let i=0;i<n;i++)q[i?"lineTo":"moveTo"](...H[i]);if(n===H.length)q.closePath();if(n===H.length){q.fillStyle="rgba(255,90,130,.35)";q.fill()}q.stroke();
  H.forEach(([x,y],i)=>{const on=i<n,nx=i===n,r=nx?3+Math.sin(t/180):2;q.fillStyle=on?"#ffb3c7":nx?"#ffe27a":"#cfd3ff";q.fillRect(x-r,y-1,r*2+1,2);q.fillRect(x-1,y-r,2,r*2+1)});raf=requestAnimationFrame(paint)};raf=requestAnimationFrame(paint);
 const hit=()=>{if(n>=H.length)return;n++;beep([[523,587,659,784,880,988,1047,1175,1319,1568][n-1]],.2,"triangle",.07);if(n===H.length){panelKey=null;$("sp").textContent="A heart. He swears he didn't plan it.";setTimeout(()=>{close();done()},1900)}};panelKey=hit;
 c.addEventListener("pointerdown",e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*160,y=(e.clientY-r.top)/r.height*112;if(n<H.length&&Math.hypot(x-H[n][0],y-H[n][1])<13)hit()})}

/* ---------- photos ---------- */
function photo(i,w=3){const D=DATES[i],p=S.photos.find(p=>p.d===i),X=D.at[0]*T,Y=D.at[1]*T;const o=OUTFITS.find(o=>o.id===(p?.o||"vysh"));
 const c=mk(84,64,(r,q)=>{q.drawImage(ground,-X,-Y);for(const b of objs)if(b.x<X+84&&b.x+b.img.width>X&&b.y<Y+64&&b.y+b.img.height>Y&&b.base<Y+52)q.drawImage(b.img,b.x-X,b.y-Y);
  const me=sheet("o-"+o.id,{...WHO.dashka.look,...o.look}).down[0],him=sheet(D.id==="gym"?"gymsalih":"datesalih",WHO[D.id==="gym"?"gymsalih":"datesalih"].look).down[0];
  if(D.id==="boat"){r(0,0,84,64,"#2b5f86");for(let k=0;k<24;k++)r(rnd(k,1)*84|0,rnd(k,2)*64|0,6,1,"#4d8db3");for(const[a,b]of[[8,12],[66,18],[14,50]]){q.drawImage(glowImg,a-12,b-12,32,32);r(a,b,8,9,"#ffd98a");r(a,b,8,2,"#e2503f")}}
  if(D.id==="cafesit"){q.drawImage(roomArt,-20,0);q.drawImage(wtable,33,42);q.drawImage(IC.ubematcha,0,0,16,16,30,38,13,13);q.drawImage(IC.ubematcha,0,0,16,16,42,38,13,13)}
  if(D.id==="picnic"){q.drawImage(rutaArt,-42,0);q.drawImage(rtable,32,42);q.drawImage(IC.borscht,0,0,16,16,29,38,13,13);q.drawImage(IC.borscht,0,0,16,16,42,38,13,13)}
  const y=26,gap=D.id==="cafesit"||D.id==="picnic"?9:0;q.drawImage(me,22-gap,y);q.drawImage(him,42+gap,y);
  if(D.id==="boat"){r(12,46,60,10,"#22191f");r(13,47,58,8,"#a56a38");r(13,47,58,2,"#c98a52")}
  const ic={skate:"board",gym:"dumbbell"}[D.id];if(ic)q.drawImage(IC[ic],D.id==="skate"?24:34,D.id==="skate"?50:44);
  if(D.id==="dance"||D.id==="stars"){q.globalCompositeOperation="multiply";r(0,0,84,64,"#8a84c4");q.globalCompositeOperation="source-over"}
  q.drawImage(IC.heart,0,0,16,16,37,14,10,10)});c.className="ic";c.style.width=84*w+"px";c.style.height="auto";c.style.maxWidth="100%";return c}
function snap(id,done){const i=DATES.findIndex(d=>d.id===id),again=S.photos.some(p=>p.d===i);if(!again)S.photos.push({d:i,o:S.outfit});save();if(again){done&&done();return}
 SFX.win();open(`<h2>A photo for the album</h2><figure class="pola"><span id="ph"></span><figcaption><b>${DATES[i].t}</b>${DATES[i].c}</figcaption></figure><div class="row"><button class="btn" id="pk">Keep it</button></div>`);$("ph").append(photo(i));$("pk").focus();$("pk").onclick=()=>{close();done&&done()}}
function album(){open(`<h2>Photo album</h2><div class="album">${DATES.map((d,i)=>`<figure class="pola"><span data-ph="${i}"></span><figcaption>${S.photos.some(p=>p.d===i)?d.t:"Not yet"}</figcaption></figure>`).join("")}</div><div class="row"><button class="btn" id="aC">Back to town</button></div>`);panelKey="esc";
 $("panel").querySelectorAll("[data-ph]").forEach(e=>{const i=+e.dataset.ph;if(S.photos.some(p=>p.d===i))e.append(photo(i,2));else e.className="empty"});$("aC").onclick=close}
function again(){const G={cafesit:matcha,skate,boat,gym:gymGame,dance,stars};open(`<h2>Where to?</h2><p>Salih is free. He is always free.</p><div class="row" style="margin:0">${DATES.filter(d=>G[d.id]).map(d=>`<button class="btn alt" data-g="${d.id}">${d.t}</button>`).join("")}</div><div class="row"><button class="btn" id="gC">Just walking</button></div>`);panelKey="esc";$("gC").onclick=close;
 $("panel").querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{close();G[b.dataset.g](()=>{love=3;toast("Still a good one","heart")})})}

/* ---------- story ---------- */
const GUESTS=["marko","halyna","taras"];
const go=(xp,c)=>{advance();gain(xp,c);save()},prize=(ic,txt)=>{SFX.win();toast(txt,ic)};
function dinner(done){SFX.win();open(`<h2>Dinner at Salih's Kitchen</h2><p>Twelve chairs, one pot of borscht, and Salih in the middle of it, looking at nobody but Dashka. The whole town noticed.</p><div class="items">${[["borscht","Salih's borscht"],["bread","Luiza's pão de queijo"],["fish","Ivan's fish"],["berry","Petro's strawberries"],["baklava","Salih's baklava"],["sun","Marko's flowers"]].map(([k,n])=>`<div data-ic="${k}">${n}</div>`).join("")}</div><div class="row"><button class="btn" id="dOk">Finish the bowl</button></div>`);$("dOk").onclick=()=>{close();done()}}
function finale(){const m=Math.max(1,Math.round(S.time/60));SFX.win();open(`<h2>What a day</h2><p>It started with matcha.</p><div class="album">${DATES.map((d,i)=>`<figure class="pola"><span data-ph="${i}"></span><figcaption>${d.t}</figcaption></figure>`).join("")}</div><p style="margin:16px 0 0">${rank()}, level ${level()}. ${S.suns.length} of ${SUNS.length} sunflowers, in ${m} minute${m>1?"s":""}.</p><div class="row"><button class="btn" id="fOk">Stay a little longer</button></div>`);
 $("panel").querySelectorAll("[data-ph]").forEach(e=>e.append(photo(+e.dataset.ph,2)));$("fOk").onclick=()=>{close();love=4;toast("Salih is up for another date any time","heart")}}
const memory=()=>Object.entries(S.ans).filter(([k])=>ASK[k]).map(([k,i])=>ASK[k][1][i][2]);
function sitDown(t){[S.x,S.y]=tileXY(t);P.dir="up";path=null;
 if(is("cafesit")){[F.x,F.y]=tileXY([6,39]);F.dir="left";F.go=false;trail=[];P.dir="right";say("salih",["Two purple potatoes and you. I'm doing great."],()=>ask("cafesit",()=>snap("cafesit",()=>{F.dir="down";beep([880,660,880,660],.1);scene(SAY.leaving,()=>runOff(()=>scene(SAY.afterLeaving,()=>{go(60,10);leave()})))})));return}
 if(is("picnic")){[F.x,F.y]=tileXY([51,39]);F.dir="left";F.go=false;trail=[];P.dir="right";
  scene(SAY.ruta.slice(0,3),()=>{served=true;SFX.pick();scene(SAY.ruta.slice(3),()=>ask("picnic",()=>snap("picnic",()=>say("salih",SAY.picnicDone,()=>{served=false;go(60,15);leave()}))))});return}
 if(is("seat"))return say("salih",SAY.seat,()=>dinner(()=>go(60,30)));
 if(is("stars")){[F.x,F.y]=tileXY([40,26]);F.dir="up";F.go=false;trail=[];const m=memory();
  say("salih",["I want to remember all of today.",...(m.length>2?[`Like how ${m[0]}.`,`Or that ${m[1]}, and ${m[m.length-1]}.`]:[]),"Hey, look up. Do you see that?"],()=>stars(()=>{love=6;say("salih",["Matcha tomorrow? Same table?"],()=>snap("stars",()=>{go(100,50);finale()}))}))}}
function talk(k){const line=SAY[STEPS[S.step].id];
 const next=(who,xp,c,after)=>k===who&&(say(k,line,()=>{go(xp,c);after&&after()}),true);
 if(is("meet")&&next("salih",20,5))return;
 if(is("cafe")&&k==="linh")return scene(SAY.cafe,()=>{go(40,10);prize("ubematcha","Two ube matchas")});
 if(is("olena1")&&next("olena",20,5))return;
 if(is("taras")&&next("taras",30,10,()=>prize("flour","Sack of flour")))return;
 if(is("olena2")&&next("olena",50,15,()=>prize("bread","Pão de queijo! Garden Street is open")))return;
 if(is("halyna1")&&next("halyna",20,5))return;
 if(is("halyna2")&&next("halyna",50,15,()=>prize("beet","Beets! The farm is open")))return;
 if(is("petro1")&&next("petro",20,5))return;
 if(is("berries")&&k==="petro")return say(k,[`That's ${S.berries.length}. Bring me eight and we'll talk.`]);
 if(is("petro2")&&next("petro",40,15,()=>{S.board=true;save();prize("board","Skateboard! You move much faster now")}))return;
 if(k==="salih"){
  if(is("picnic"))return say(k,line,()=>{const n=npcs.find(n=>n.k==="salih");S.ruta=1;cast();startFollow(n.x,n.y);hud();save()});
  if(is("skate"))return say(k,line,()=>skate(()=>ask("skate",()=>say(k,SAY.skateDone,()=>snap("skate",()=>go(60,15))))));
  if(is("boat"))return say(k,line,()=>boat(()=>ask("boat",()=>say(k,SAY.boatDone,()=>snap("boat",()=>go(70,20))))));
  if(is("dinner"))return say(k,line,()=>{go(30,10);SFX.open()});
  if(is("dance"))return say(k,line,()=>dance(()=>ask("dance",()=>say(k,SAY.danceDone,()=>snap("dance",()=>go(70,20))))));
  if(is("free"))return say(k,[DINNER.salih],again)}
 if(k==="gymsalih"&&is("gym"))return say(k,line,()=>gymGame(()=>ask("gym",()=>say(k,SAY.gymDone,()=>snap("gym",()=>{go(60,20);SFX.open()})))));
 if(is("bohdan1")&&next("bohdan",20,5))return;
 if(is("planks")&&k==="bohdan")return say(k,[`${S.planks.length} of 3 planks so far. The park is south of the square.`]);
 if(is("bohdan2")&&next("bohdan",60,20,()=>{prize("plank","The bridge is fixed!");SFX.open()}))return;
 if(is("ivan1")&&k==="ivan")return say(k,line,()=>fishing(()=>say(k,SAY.ivanDone,()=>{go(50,20);prize("fish","Ivan's boat is yours")})));
 if(is("dress")&&k==="solomiya")return say(k,line,()=>shop(()=>say(k,SAY.dressDone,()=>go(40,0))));
 if(is("guests")&&GUESTS.includes(k)&&!S.invited.includes(k))return say(k,SAY[k==="taras"?"taras_inv":k],()=>{S.invited.push(k);SFX.pick();if(S.invited.length===3){go(50,15);toast("Everybody's coming!","borscht")}else{gain(10,5);save()}});
 if(k==="oksana")return say(k,CHAT[k]);
 if(k==="solomiya")return say(k,party()?[DINNER[k]]:CHAT[k],shop);
 say(k,party()?[DINNER[k]]:k==="bohdan"&&since("ivan1")?["Measure twice, cut once, then blame the wood."]:CHAT[k])}
function readNote(){if(away())return say("note",SAY.awayNote);if(is("note"))return say("note",SAY.note,()=>{go(20,5);toast("Gym lane is open, north of the market","dumbbell");SFX.open()});say("note",SAY.note.slice(0,1))}

/* ---------- what is near ---------- */
function near(){const c=[],add=(x,y,label,f,r=25)=>{const d=Math.hypot(x-S.x,(y-S.y)*1.05);if(d<r)c.push([d,label,f])};
 for(const n of npcs)add(n.x,n.y,"Talk",()=>{const dx=S.x-n.x,dy=S.y-n.y;if(!party()||n.k==="salih")n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):dy>0?"down":"up";face(n.x,n.y);talk(n.k)},(n.k==="linh"||n.k==="oksana")&&!party()?40:27);
 const room=inside();if(room)add(...tileXY(room.exit),"Go out",leave,13);else for(const q of ROOMS)if(q.open())add(...tileXY(q.door),"Go in",()=>enter(q),20);else if(q.id==="ruta")add(...tileXY(q.door),"Look",()=>toast("Ruta. The borscht is still cooking","borscht"),16);
 if(noteOn())add(29*T+8,17*T+13,"Read",readNote,27);
 if(is("cat")&&S.cat>=2&&!catAt)add(...catPos(),"Pick up",()=>say("cat",SAY.cat,()=>{advance();gain(30,5);SFX.pick();save()}),28);
 const sit=sitAt();if(sit)add(...tileXY(sit),"Sit down",()=>sitDown(sit),24);
 GATES.forEach((q,i)=>{if(before(q.from))for(const[x,y]of gtiles[i])add(x*T+8,y*T+10,"Look",()=>toast(`${q.n} is locked. ${q.by}`),24)});
 c.sort((a,b)=>a[0]-b[0]);return c[0]}
const sitAt=()=>is("picnic")&&!S.ruta?null:SITS[STEPS[S.step].id];
const face=(x,y)=>{const dx=x-S.x,dy=y-S.y;P.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):dy>0?"down":"up"};

/* ---------- input ---------- */
const keys=new Set(),DIR={arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1],arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0]};
let stick=null,path=null,pathDo=null;
const act=()=>{const n=near();if(n&&!busy){path=null;n[2]()}};
addEventListener("keydown",e=>{const k=e.key.toLowerCase();if(!playing)return;
 if(lines&&(k===" "||k==="enter"||k==="e")){e.preventDefault();if(!e.repeat)next();return}
 if(!$("over").hidden){if(panelDir&&DIR[k]){e.preventDefault();if(!e.repeat)panelDir(DIR[k][1]<0?0:DIR[k][1]>0?1:DIR[k][0]<0?2:3)}else if(typeof panelKey==="function"&&(k===" "||k==="enter")){e.preventDefault();if(!e.repeat)panelKey()}else if(panelKey==="esc"&&k==="escape")close();return}
 if(DIR[k]){keys.add(k);path=null;e.preventDefault()}else if((k===" "||k==="enter"||k==="e")&&!e.repeat){if(e.target.tagName==="BUTTON"&&k!=="e"&&e.target.id!=="act")return;e.preventDefault();act()}else if(k==="b"||k==="i")openBag()});
addEventListener("keyup",e=>{const k=e.key.toLowerCase();keys.delete(k);panelUp&&DIR[k]&&panelUp()});let panelUp=null;addEventListener("blur",()=>keys.clear());
$("act").addEventListener("click",act);$("bagBtn").append(iconEl("bag",2));$("bagBtn").addEventListener("click",openBag);
const cv=$("game"),cx=cv.getContext("2d");let Z=3,vw=0,vh=0,camX=0,camY=0;
cv.addEventListener("pointerdown",e=>{if(!playing||busy)return;cv.setPointerCapture(e.pointerId);stick={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0,on:false}});
cv.addEventListener("pointermove",e=>{if(!stick||stick.id!==e.pointerId)return;const dx=e.clientX-stick.x,dy=e.clientY-stick.y,l=Math.hypot(dx,dy);if(l>12)stick.on=true;if(stick.on){path=null;const m=Math.min(1,l/40);stick.dx=l?dx/l*m:0;stick.dy=l?dy/l*m:0;const s=$("stick");s.hidden=false;s.style.left=stick.x+"px";s.style.top=stick.y+"px";s.firstElementChild.style.transform=`translate(${stick.dx*34}px,${stick.dy*34}px)`}});
const up=e=>{if(!stick||stick.id!==e.pointerId)return;const s=stick;stick=null;$("stick").hidden=true;if(!s.on&&e.type==="pointerup"&&!busy)tapTo(camX+e.clientX/Z,camY+e.clientY/Z)};
cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
function route(tx,ty){const sx=Math.floor(S.x/T),sy=Math.floor((S.y-2)/T),prev=new Int32Array(W*H).fill(-1),q=[at(sx,sy)];prev[q[0]]=q[0];let best=q[0],bd=1e9;
 for(let h=0;h<q.length;h++){const c=q[h],x=c%W,y=c/W|0,d=Math.hypot(x-tx,y-ty);if(d<bd){bd=d;best=c;if(!d)break}for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=at(x+a,y+b);if(!isSolid(x+a,y+b)&&prev[n]<0){prev[n]=c;q.push(n)}}}
 const out=[];for(let c=best;c!==prev[c];c=prev[c])out.unshift([c%W*T+8,(c/W|0)*T+13]);if(!out.length)out.push([(best%W)*T+8,(best/W|0)*T+13]);return{out,d:bd}}
const doorAt=(tx,ty)=>{const r=inside();if(r)return tx===r.exit[0]&&ty>=r.exit[1]?r.exit:null;return ROOMS.find(q=>q.open()&&tx===q.door[0]&&ty<=q.door[1]&&ty>=q.door[1]-2)?.door};
function tapTo(x,y){let tx=Math.floor(x/T),ty=Math.floor(y/T);const n=npcs.find(n=>Math.abs(x-n.x)<11&&y>n.y-28&&y<n.y+5);pathDo=null;
 if(n){tx=n.tx;ty=n.ty;pathDo="talk"}else if(doorAt(tx,ty)){[tx,ty]=doorAt(tx,ty);pathDo="talk"}else if(noteOn()&&tx===29&&(ty===17||ty===16)){ty=17;pathDo="talk"}else if(is("cat")&&S.cat>=2&&Math.hypot(x-catPos()[0],y-catPos()[1]+6)<14)pathDo="talk";else if(sitAt()?.every((v,i)=>v===[tx,ty][i]))pathDo="talk";
 if(!n){const nr=near();if(nr&&Math.hypot(x-S.x,y-S.y)<14)return act()}
 path=route(tx,ty).out;mark={x:tx*T+8,y:ty*T+8,t:.5}}
let mark=null;

/* ---------- simulation ---------- */
const P={dir:"down",f:0,moving:false};
const free=(x,y)=>!isSolid(Math.floor((x-5)/T),Math.floor((y-5)/T))&&!isSolid(Math.floor((x+4.9)/T),Math.floor((y-5)/T))&&!isSolid(Math.floor((x-5)/T),Math.floor(y/T))&&!isSolid(Math.floor((x+4.9)/T),Math.floor(y/T));
function move(dx,dy,d){const sp=(S.board?118:74)*d;P.dir=Math.abs(dx)>Math.abs(dy)*1.05?(dx>0?"right":"left"):dy>0?"down":"up";
 const mx=dx*sp,my=dy*sp;let ok=false;if(mx&&free(S.x+mx,S.y)){S.x+=mx;ok=true}if(my&&free(S.x,S.y+my)){S.y+=my;ok=true}return ok}
let clock=0,saveT=0;
function update(d){clock+=d;if(!playing)return;S.time+=d;P.moving=false;if(running)runStep(d);
 if(!busy){let dx=0,dy=0;for(const k of keys){dx+=DIR[k][0];dy+=DIR[k][1]}if(stick&&stick.on){dx=stick.dx;dy=stick.dy}else if(dx||dy){const l=Math.hypot(dx,dy);dx/=l;dy/=l}
  if(dx||dy){path=null;P.moving=move(dx,dy,d)}
  else if(path&&path.length){const[px,py]=path[0],ex=px-S.x,ey=py-S.y,l=Math.hypot(ex,ey),sp=(S.board?118:74)*d;
   if(l<=sp){S.x=px;S.y=py;path.shift();P.moving=true;if(!path.length&&pathDo){pathDo=null;const n=near();n&&n[2]()}}
   else{P.dir=Math.abs(ex)>Math.abs(ey)?(ex>0?"right":"left"):ey>0?"down":"up";S.x+=ex/l*sp;S.y+=ey/l*sp;P.moving=true}}
  P.f=P.moving?P.f+d*8:0;if(follows()&&!F.hide)followStep(d);
  // pickups
  const hit=(x,y,r=12)=>Math.hypot(x*T+8-S.x,y*T+10-S.y)<r;
  SUNS.forEach(([x,y],i)=>{if(!S.suns.includes(i)&&hit(x,y,14)){S.suns.push(i);SFX.pick();toast(S.suns.length===SUNS.length?"All the sunflowers! +50 coins":"A sunflower! +5 coins","sun");gain(10,S.suns.length===SUNS.length?55:5);save()}});
  if(is("berries")){BERRIES.forEach(([x,y],i)=>{if(S.berries.length<8&&!S.berries.includes(i)&&hit(x,y)){S.berries.push(i);SFX.pick();hud();if(S.berries.length===8){advance();gain(20,5);toast("Eight strawberries! Back to Petro","berry")}}});
   honk-=d;if(is("berries"))for(const q of geese)if(honk<0&&Math.hypot(q.x-S.x,q.y-S.y)<13){honk=1.6;SFX.bad();if(S.berries.length){S.berries.pop();toast("Honk! A goose stole a berry","berry")}else toast("Honk!");hud()}}
  if(is("planks"))PLANKS.forEach(([x,y],i)=>{if(!S.planks.includes(i)&&hit(x,y,14)){S.planks.push(i);SFX.pick();toast(`Plank ${S.planks.length} of 3`,"plank");hud();if(S.planks.length===3){advance();gain(20,5)}save()}});
  if(is("cat")&&S.cat<2&&!catAt){const[x,y]=catPos();if(Math.hypot(x-S.x,y-S.y)<34){catAt={x,y};S.cat++;SFX.bad();toast(S.cat===1?"Murchyk bolts to the other end of the street!":"Off he goes again. He looks tired","cat")}}
 }
 love-=d;
 if(catAt){const[x,y]=catPos(),l=Math.hypot(x-catAt.x,y-catAt.y),s=150*d;if(l<=s){catAt=null}else{catAt.fx=x>catAt.x;catAt.x+=(x-catAt.x)/l*s;catAt.y+=(y-catAt.y)/l*s}}
 for(const q of geese){q.x+=q.v*d;if(q.x>q.b*T+8)q.v=-Math.abs(q.v);if(q.x<q.a*T+4)q.v=Math.abs(q.v)}
 if(mark&&(mark.t-=d)<0)mark=null;
 if((saveT+=d)>4){saveT=0;save()}
 const n=!busy&&near(),b=$("act");b.hidden=!n;if(n&&b.textContent!==n[1])b.textContent=n[1]}

/* ---------- drawing ---------- */
function resize(){const w=innerWidth,h=innerHeight;Z=Math.max(2,Math.round(Math.min(w/235,h/190)));if(w<600)Z=2;vw=Math.ceil(w/Z);vh=Math.ceil(h/Z);cv.width=vw;cv.height=vh;cv.style.width=vw*Z+"px";cv.style.height=vh*Z+"px";cx.imageSmoothingEnabled=false}
addEventListener("resize",resize);resize();
const nearestOf=l=>l.sort((a,b)=>Math.hypot(a[0]-S.x,a[1]-S.y)-Math.hypot(b[0]-S.x,b[1]-S.y))[0]||null;
const target=()=>{const t=goal();if(!t)return null;const a=inside(),b=roomAt(t[0]/T,(t[1]-2)/T);return a===b?t:tileXY(a?a.exit:b.door)};
const goal=()=>{const s=STEPS[S.step].to;if(!s)return null;if(Array.isArray(s))return tileXY(s);if(s==="cat")return catAt?[catAt.x,catAt.y]:catPos();
 if(is("picnic")&&S.ruta)return tileXY(SITS.picnic);
 if(s==="plank")return nearestOf(PLANKS.filter((_,i)=>!S.planks.includes(i)).map(tileXY));
 if(s==="guests")return nearestOf(npcs.filter(n=>GUESTS.includes(n.k)&&!S.invited.includes(n.k)).map(n=>[n.x,n.y]));
 const n=npcs.find(n=>n.k===s);return n?[n.x,n.y]:null};
const dim=()=>before("boat")?0:before("dress")?.35:before("seat")?.7:1;
let glow=null;const glowImg=mk(64,64,(r,q)=>{const G=q.createRadialGradient(32,32,2,32,32,32);G.addColorStop(0,"rgba(255,205,110,.75)");G.addColorStop(.5,"rgba(255,170,70,.22)");G.addColorStop(1,"rgba(255,150,60,0)");q.fillStyle=G;q.fillRect(0,0,64,64)});
const shadow=(x,y,w)=>{cx.fillStyle="rgba(20,40,30,.28)";cx.fillRect(x-w/2|0,y-1,w,3);cx.fillRect((x-w/2|0)+1,y-2,w-2,5)};
function drawRoom(){const room=inside(),X=room.x*T,Y=room.y*T;camX=Math.round(vw>=160?X+80-vw/2:Math.max(X,Math.min(X+160-vw,S.x-vw/2)));camY=Math.round(Y+68-vh/2);
 cx.setTransform(1,0,0,1,0,0);cx.fillStyle="#14181a";cx.fillRect(0,0,vw,vh);cx.translate(-camX,-camY);cx.fillStyle="#22191f";cx.fillRect(X-4,Y-4,168,136);cx.drawImage(room.art,X,Y);
 const L=room.objs.slice();if(room.id==="ruta"&&served)L.push({base:40*T,draw(){cx.drawImage(IC.borscht,0,0,16,16,50*T-4,39*T-4,13,13);cx.drawImage(IC.borscht,0,0,16,16,50*T+7,39*T-4,13,13)}});if(is("cafesit"))L.push({base:40*T,draw(){cx.drawImage(IC.ubematcha,0,0,16,16,5*T-3,39*T-5,12,12);cx.drawImage(IC.ubematcha,0,0,16,16,5*T+8,39*T-5,12,12);cx.drawImage(IC.ube,0,0,16,16,5*T+2,39*T+1,12,12)}});
 for(const n of npcs)if(room.has(n.tx,n.ty))L.push({base:n.y,draw(){cx.drawImage(sheet(n.k,WHO[n.k].look)[n.dir][0],n.x-10|0,(n.y-27|0)+(Math.sin(clock*2.2)>.6?-1:0))}});
 L.push({base:S.y,draw(){shadow(S.x,S.y,12);cx.drawImage(sheet("me-"+S.outfit,look())[P.dir][P.moving?[0,1,0,2][(P.f|0)%4]:0],S.x-10|0,S.y-28|0)}});
 if(follows()&&!F.hide)L.push({base:F.y-.1,draw(){shadow(F.x,F.y,12);cx.drawImage(salihSheet()[F.dir][F.go?[0,1,0,2][(F.f|0)%4]:0],F.x-10|0,F.y-28|0)}});
 hearts(L);L.sort((a,b)=>a.base-b.base);for(const o of L)o.draw?o.draw():cx.drawImage(o.img,o.x,o.y);
 cx.globalCompositeOperation="lighter";for(const l of room.lamps||[]){cx.globalCompositeOperation="source-over";cx.drawImage(brass,l*T-1,Y+2);cx.globalCompositeOperation="lighter"}cx.globalAlpha=room.glow;for(const x of[30,80,130])cx.drawImage(glowImg,X+x-48,Y+10,96,96);cx.globalAlpha=1;cx.globalCompositeOperation="source-over";arrow()}
const hearts=L=>{if(love>0)L.push({base:1e6,draw(){for(let i=0;i<4;i++){const u=(clock*.7+i/4)%1;cx.drawImage(IC.heart,0,0,16,16,S.x+(i%2?6:-14)+Math.sin(u*6+i)*4|0,S.y-26-u*22|0,10,10)}}})};
function draw(){if(playing&&inside())return drawRoom();const px=playing?S.x:30*T+Math.sin(clock*.12)*90,py=playing?S.y-8:(vw<300?21:19)*T+Math.cos(clock*.09)*24;
 camX=Math.round(Math.max(0,Math.min(W*T-vw,px-vw/2-(playing?0:vw>380?vw*.12:0))));camY=Math.round(Math.max(0,Math.min(H*T-vh,py-vh/2+(playing?0:vw<300?vh*.22:0))));
 cx.setTransform(1,0,0,1,0,0);cx.fillStyle="#24583a";cx.fillRect(0,0,vw,vh);cx.translate(-camX,-camY);cx.drawImage(ground,camX,camY,vw,vh,camX,camY,vw,vh);
 const R=(x,y,w,h,c)=>{cx.fillStyle=c;cx.fillRect(x,y,w,h)},vis=(x,y,w,h)=>x<camX+vw&&x+w>camX&&y<camY+vh&&y+h>camY;
 // water shimmer
 for(let y=Math.max(0,camY/T|0);y<Math.min(H,(camY+vh)/T+1);y++)for(let x=43;x<47;x++)if(g[at(x,y)]===WATER){const o=(clock*7+rnd(x,y)*20)%16|0;R(x*T+3+(rnd(x,y,2)*6|0),y*T+o,5,1,"#8fd0e2");R(x*T+5,y*T+(o+7)%16,3,1,"#2f7a9c")}
 if(before("ivan1")){for(let x=44;x<=45;x++)for(let y=22;y<=23;y++){R(x*T,y*T,T,T,"#3d8fb5");R(x*T+4,y*T+((clock*6|0)%14),6,1,"#8fd0e2")}R(44*T,22*T+3,5,3,"#8c5c30");R(46*T-6,23*T+6,6,3,"#8c5c30")}
 for(const y of[22*T-1,24*T-2])R(43*T,y,before("ivan1")?T:4*T,3,"#6d4826"),before("ivan1")&&R(46*T,y,T,3,"#6d4826");
 // berries plants, planks, sunflowers
 for(const[i,[x,y]]of BERRIES.entries()){const X=x*T,Y=y*T;R(X+3,Y+6,10,7,"#3f8f4a");R(X+2,Y+8,12,4,"#4ea04a");R(X+5,Y+6,3,1,"#8ccb70");if(!(is("berries")&&S.berries.includes(i))&&!since("petro2")){R(X+4,Y+10,3,3,"#e0343c");R(X+9,Y+9,3,3,"#e0343c");R(X+4,Y+10,1,1,"#ffb3a8");R(X+9,Y+9,1,1,"#ffb3a8")}}
 if(is("planks"))PLANKS.forEach(([x,y],i)=>{if(!S.planks.includes(i))cx.drawImage(IC.plank,x*T,y*T-1+Math.sin(clock*4)*1|0)});
 if(mark){cx.strokeStyle="rgba(255,255,255,.9)";const s=4+mark.t*10|0;cx.strokeRect(mark.x-s/2+.5,mark.y-s/2+.5,s,s)}
 const L=[];for(const o of objs)if(vis(o.x,o.y,o.img.width,o.img.height))L.push(o);
 SUNS.forEach(([x,y],i)=>{if(!S.suns.includes(i))L.push({base:y*T+13,draw(){R(x*T+7,y*T+2,2,12,"#3f8f4a");cx.drawImage(IC.sun,x*T,y*T-10+(Math.sin(clock*2+i)*1.2|0))}})});
 GATES.forEach((q,i)=>{if(before(q.from))for(const[x,y]of gtiles[i])L.push({base:y*T+14,draw(){if(q.ys){R(x*T+6,y*T-4,4,19,"#6d4826");R(x*T+7,y*T-4,1,19,"#c99a62");}else cx.drawImage(fence,x*T,y*T-5);if(x===gtiles[i][0][0]&&y===gtiles[i][0][1]){const lx=q.ys?x*T+4:x*T+12,ly=q.ys?y*T+8:y*T+1;R(lx,ly,8,7,"#22191f");R(lx+1,ly+1,6,5,"#ffd23f");R(lx+3,ly+3,2,2,"#22191f")}}})});
 if(noteOn())L.push({img:note,x:29*T+1,y:18*T-22,base:18*T-1});
 if(tableOn())L.push({base:22*T+8,draw(){const X=25*T-4,Y=21*T-3,w=7*T+8;R(X,Y,w,29,"#22191f");R(X+1,Y+1,w-2,22,"#fdf8ec");R(X+1,Y+9,w-2,6,"#c21f5b");for(let i=2;i<w-4;i+=6)R(X+i,Y+11,3,2,"#ffd23f");R(X+1,Y+23,w-2,5,"#cfc5ae");for(let i=1;i<w-2;i+=8)R(X+i,Y+23,1,5,"#b3a88e");
  ["bread","borscht","berry","borscht","baklava","fish","matcha"].forEach((k,i)=>cx.drawImage(IC[k],X+4+i*16,Y+4))}});
 for(const n of npcs)if(vis(n.x-10,n.y-28,20,30))L.push({base:n.y,draw(){shadow(n.x,n.y,12);const b=n.k==="gymsalih"?Math.sin(clock*5)>0?-1:0:Math.sin(clock*2.2+n.tx)>.6?-1:0;const s=(n.k==="salih"?salihSheet():sheet(n.k,WHO[n.k].look))[n.dir];cx.drawImage(s[0],0,0,20,24,n.x-10|0,(n.y-27|0)+b,20,24);cx.drawImage(s[0],0,24,20,6,n.x-10|0,n.y-3|0,20,6)}});
 if(is("cat")){const[x,y]=catAt?[catAt.x,catAt.y]:catPos();L.push({base:y,draw(){shadow(x,y,14);cx.save();cx.translate(x|0,y-14|0);if(catAt&&!catAt.fx)cx.scale(-1,1);cx.drawImage(cat[(clock*(catAt?12:2)|0)%2],-10,0);cx.restore()}})}
 else if(since("petro1"))L.push({base:(party()?21:5)*T+13,draw(){const x=33*T+4,y=(party()?21:5)*T+13;shadow(x,y,14);cx.drawImage(cat[(clock*1.5|0)%2],x-10,y-14)}});
 for(const q of geese)L.push({base:q.y,draw(){shadow(q.x,q.y,10);cx.save();cx.translate(q.x|0,q.y-18|0);if(q.v<0)cx.scale(-1,1);cx.drawImage(goose[(clock*7|0)%2],-10,0);cx.restore()}});
 // mill sails turn on top of the mill
 L.push({base:21*T,draw(){const x=7*T,y=17*T-2;cx.save();cx.translate(x,y);cx.rotate(clock*.6);for(let i=0;i<4;i++){cx.rotate(Math.PI/2);cx.fillStyle="#5b3a1c";cx.fillRect(-1,0,2,34);cx.fillStyle="#f4ecd8";cx.fillRect(1,8,8,25);cx.fillStyle="#a89c80";for(let k=8;k<33;k+=6)cx.fillRect(1,k,8,1)}cx.fillStyle="#22191f";cx.fillRect(-3,-3,6,6);cx.restore()}});
 if(!playing)L.push({base:20*T,draw(){shadow(33*T,20*T,12);cx.drawImage(sheet("o-vysh",WHO.dashka.look).down[0],33*T-10,20*T-28)}});
 if(playing)L.push({base:S.y,draw(){const ride=S.board,f=ride?0:P.moving?[0,1,0,2][(P.f|0)%4]:0;if(honk>0&&is("berries")&&(clock*12|0)%2)return;shadow(S.x,S.y,12);const lift=ride?3:0;
  const s=sheet("me-"+S.outfit,look())[P.dir][f];if(ride){const v=P.dir==="up"||P.dir==="down";R(S.x-(v?4:9)|0,S.y-(v?4:3)|0,v?8:18,v?6:3,"#22191f");R((S.x-(v?3:8))|0,(S.y-(v?3:3))|0,v?6:16,v?4:1,"#ff6b4a");if(!v){R(S.x-6|0,S.y|0,2,2,"#f5f0dc");R(S.x+4|0,S.y|0,2,2,"#f5f0dc")}}
  cx.drawImage(s,S.x-10|0,(S.y-28-lift|0)-(P.moving&&f?1:0));if(is("olena2"))cx.drawImage(IC.flour,S.x-8|0,S.y-15|0);if(is("halyna2"))cx.drawImage(cat[0],S.x-4|0,S.y-33|0)}});
 if(playing&&follows())L.push({base:F.y-.1,draw(){shadow(F.x,F.y,12);cx.drawImage(salihSheet()[F.dir][F.go?[0,1,0,2][(F.f|0)%4]:0],F.x-10|0,F.y-28|0)}});
 if(playing)hearts(L);
 L.sort((a,b)=>a.base-b.base);for(const o of L)o.draw?o.draw():cx.drawImage(o.img,o.x,o.y);
 // evening
 const e=playing?dim():0;if(e){cx.globalCompositeOperation="multiply";cx.fillStyle=e<.5?"#ffe2b8":e<1?"#e8a987":"#6d6aa8";cx.fillRect(camX,camY,vw,vh);cx.globalCompositeOperation="source-over";
  if(e>.5){for(const o of L)if(o.win)for(const[x,y]of o.win){R(o.x+1+x-1,o.y+1+y,10,9,"#ffdf87");R(o.x+x+4,o.y+1+y,1,9,"#a86a2e")}cx.globalCompositeOperation="lighter";cx.globalAlpha=e===1?.6:.75;for(const o of L)if(o.img===lamp)cx.drawImage(glowImg,o.x-43,o.y-37,96,96);
   if(e===1){cx.globalAlpha=.28;for(let i=0;i<9;i++)cx.drawImage(glowImg,23.4*T+i*24-20,17*T-10,44,44);cx.globalAlpha=.45;cx.drawImage(glowImg,22*T,17*T,13*T,9*T)}cx.globalAlpha=1;cx.globalCompositeOperation="source-over";
   if(e===1)for(let i=0;i<9;i++){const x=23.4*T+i*24|0,y=17*T-1+Math.round(Math.sin(i/8*Math.PI)*4);R(x,y,4,5,["#ffd23f","#ff8a5c","#ffd23f"][i%3]);if(i<8)R(x+4,y+1,20,1,"#3a2d3f")}}}
 if(e===1)for(let i=0;i<14;i++){const x=camX+(rnd(i,3)*vw+Math.sin(clock*.6+i)*16)%vw,y=camY+(rnd(i,5)*vh+Math.cos(clock*.5+i*2)*12)%vh;if(Math.sin(clock*2+i*1.7)>0)R(x|0,y|0,1,1,"#fff2a0")}
 arrow()}
// arrow to the goal
function arrow(){if(playing&&!busy){const t=target();if(t){const[x,y]=t,m=18,bx=Math.max(camX+m,Math.min(camX+vw-m,x)),by=Math.max(camY+m+34,Math.min(camY+vh-m,y-36)),off=Math.abs(bx-x)>2||Math.abs(by-(y-36))>2,a=off?Math.atan2(y-14-by,x-bx):Math.PI/2,b=Math.sin(clock*5)*2;
  cx.save();cx.translate(Math.round(bx+Math.cos(a)*b),Math.round(by+Math.sin(a)*b));cx.rotate(Math.round(a/(Math.PI/4))*Math.PI/4);cx.fillStyle="#22191f";cx.beginPath();cx.moveTo(12,0);cx.lineTo(-8,-9);cx.lineTo(-3,0);cx.lineTo(-8,9);cx.fill();cx.fillStyle="#ffd23f";cx.beginPath();cx.moveTo(9,0);cx.lineTo(-5,-6);cx.lineTo(-1,0);cx.lineTo(-5,6);cx.fill();cx.restore()}}}
let last=0;function loop(t){const d=Math.min(.05,(t-last)/1000||0);last=t;update(d);draw();requestAnimationFrame(loop)}

/* ---------- start ---------- */
function begin(s){S=s;playing=true;busy=false;$("title").hidden=true;$("hud").hidden=false;catAt=null;cast();if(follows())startFollow(S.x,S.y);hud();save();document.activeElement?.blur()}
let kept=load();const menu=()=>{$("play").textContent=kept?"Continue":"Play";$("fresh").hidden=!kept};menu();
$("play").addEventListener("click",()=>begin(kept||fresh()));
let sure=false;$("fresh").addEventListener("click",e=>{if(!sure){sure=true;e.target.textContent="Erase the old game?";return}begin(fresh())});
addEventListener("pagehide",save);document.addEventListener("visibilitychange",()=>document.hidden&&save());
cast();requestAnimationFrame(loop);
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S,playing}));const boot=d=>{if(d?.playing&&convert(d.S))begin(convert(d.S))};hot?.ready?hot.ready(boot):boot(hot?.data);
