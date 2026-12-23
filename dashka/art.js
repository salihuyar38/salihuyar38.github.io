// All pixel art is drawn here with small rectangles, so there are no image files.
const T=16;
const mk=(w,h,f)=>{const c=document.createElement("canvas");c.width=w;c.height=h;const g=c.getContext("2d");
 const r=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};f(r,g,c);return c};
const shade=(hex,k)=>{const n=parseInt(hex.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(k<0?v*(1+k):v+(255-v)*k)));
 return "#"+[n>>16,n>>8&255,n&255].map(v=>f(v).toString(16).padStart(2,"0")).join("")};
const rnd=(x,y,s=0)=>{let n=Math.imul(x*374761393+y*668265263+s*1442695041|0,1274126177);n^=n>>>13;n=Math.imul(n,1103515245);return((n^n>>>16)>>>0)/4294967296};
// one-pixel dark contour around any sprite
const outline=(c,col="#22191f")=>mk(c.width,c.height,(r,g)=>{
 for(const[x,y]of[[1,0],[-1,0],[0,1],[0,-1]])g.drawImage(c,x,y);
 g.globalCompositeOperation="source-in";g.fillStyle=col;g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation="source-over";g.drawImage(c,0,0)});

function person(L,dir,fr){ // dir: down, up, side (faces right); 20x30, feet at y=28
 return outline(mk(20,30,r=>{
  const skin=L.skin,sk2=shade(skin,-.14),top=L.top==="skin"?skin:L.top,t2=shade(top,-.16),bot=L.bottom,b2=shade(bot,-.2),h=L.hair,h2=shade(h,-.2),h3=shade(h,.16);
  const side=dir==="side",up=dir==="up",s=fr===1?1:fr===2?-1:0,b=L.buff?1:0;
  // legs
  if(side){r(8+s*2,23,3,4,L.skirt?skin:b2);r(8-s*2+(s?0:1),23,3,4,L.skirt?skin:bot);r(8+s*2,26,4,2,"#4a2f27");r(8-s*2+(s?0:1),26,4,2,"#5f3d31")}
  else{r(7,23,3,s>0?3:4,L.skirt?skin:bot);r(10,23,3,s<0?3:4,L.skirt?skin:b2);r(7,s>0?25:26,3,2,"#5f3d31");r(10,s<0?25:26,3,2,"#4a2f27")}
  // long hair behind
  if(L.style==="long"){if(side)r(4,8,5,11,h2);else if(!up)r(5,8,10,11,h2)}
  // body
  const bx=side?7:6-b,bw=side?6:8+2*b;
  r(bx,14,bw,8,top);r(bx+bw-2,14,2,8,t2);
  if(L.top==="skin"){r(side?11:9,16,side?1:2,1,sk2);r(8,18,side?4:5,1,sk2);r(9,20,side?3:3,1,sk2)}
  if(L.skirt){r(bx,20,bw,2,bot);r(bx-1,22,bw+2,3,bot);r(bx+bw-1,21,2,4,b2);if(L.trim)for(let i=bx-1;i<bx+bw+1;i+=2)r(i,24,1,1,L.trim)}
  else r(bx,21,bw,2,bot);
  if(L.trim&&!up){if(side)r(11,14,1,6,L.trim);else{r(9,14,2,5,L.trim);r(7,18,1,1,L.trim);r(12,18,1,1,L.trim)}}
  if(L.apron&&!up){r(side?9:7,16,side?4:6,7,L.apron);r(side?9:7,22,side?4:6,1,shade(L.apron,-.15))}
  // arms
  const sl=L.top==="skin"?skin:top;
  if(side){r(9+s,15,3,5,shade(sl,-.08));r(9+s*2,19,3,2,skin)}
  else{const a=2+b;r(bx-a+0,14+(s<0?1:0),a,5,sl);r(bx+bw,14+(s>0?1:0),a,5,shade(sl,-.16));r(bx-a,19+(s<0?1:0),a,2,skin);r(bx+bw,19+(s>0?1:0),a,2,sk2)}
  if(L.weights&&!side){for(const x of[0,15]){r(x,19,5,1,"#aab3bd");r(x,18,1,3,"#2d3440");r(x+4,18,1,3,"#2d3440")}}
  // head
  r(6,5,8,8,skin);r(8,13,4,1,sk2);
  if(side){r(13,9,2,2,skin);r(12,8,1,2,"#22191f");r(6,12,8,1,sk2)}
  else if(!up){r(13,6,1,7,sk2);r(7,8,1,2,"#22191f");r(12,8,1,2,"#22191f");r(9,11,2,1,"#a4483f");if(!L.beard){r(6,10,1,1,"#e59a88");r(13,10,1,1,"#e59a88")}}
  if(L.beard&&!up){if(side){r(8,11,6,2,L.beard);r(12,11,2,1,"#a4483f")}else{r(6,10,1,3,L.beard);r(13,10,1,3,L.beard);r(7,12,6,1,L.beard);r(8,10,4,1,L.beard);r(9,11,2,1,"#a4483f")}}
  // hair
  if(up)r(5,4,10,L.style==="long"?15:7,h);
  else if(side){r(5,4,9,3,h);r(5,6,4,L.style==="short"?4:6,h);if(L.style==="long"){r(4,7,4,12,h);r(4,16,3,3,h2)}}
  else{r(5,4,10,3,h);r(5,6,1,L.style==="long"?12:3,h);r(14,6,1,L.style==="long"?12:3,h2);if(L.style==="long"){r(4,12,2,7,h);r(14,12,2,7,h2)}r(6,7,2,1,h)}
  r(7,3,6,1,h);r(8,4,4,1,h3);
  if(up&&L.style==="long"){r(7,8,1,10,h2);r(11,7,1,11,h2);r(9,6,1,11,h3)}
  if(L.style==="bun"){r(side?4:8,1,4,3,h);r(side?4:8,3,4,1,h2)}
  // hats
  const hc=L.hatc||"#c0392b";
  if(L.hat==="wreath")["#c0392b","#f2c53d","#5b8fd0","#f2c53d","#c0392b"].forEach((c,i)=>{r(5+i*2,3+(i===0||i===4?1:0),2,2,c);r(5+i*2,3+(i===0||i===4?1:0),1,1,shade(c,.35))});
  if(L.hat==="chef"){r(5,0,10,4,"#fbfaf6");r(6,4,8,2,"#e4dfd4");r(12,0,3,4,"#e4dfd4");r(8,1,1,3,"#e4dfd4")}
  if(L.hat==="cap"){r(5,3,10,3,hc);r(6,2,8,1,hc);r(6,3,4,1,shade(hc,.3));if(side)r(13,5,4,1,shade(hc,-.25));else if(!up)r(5,6,10,1,shade(hc,-.25))}
  if(L.hat==="straw"){r(6,1,8,3,"#e3bd62");r(2,4,16,2,"#d3a849");r(6,3,8,1,"#8d3b2c")}
  if(L.hat==="scarf"){r(5,3,10,3,hc);r(5,5,1,8,hc);r(14,5,1,8,shade(hc,-.2));r(7,4,1,1,"#ffd23f");r(11,4,1,1,"#ffd23f");if(up)r(5,3,10,10,hc);if(!side&&!up)r(8,13,4,2,hc)}
  if(L.hat==="band"){r(5,6,10,1,"#c0392b")}
 }))}
const sheets=new Map();
function sheet(key,L){if(!sheets.has(key)){const s={};for(const d of["down","up","side"])s[d]=[0,1,2].map(f=>person(L,d,f));
 s.left=s.side.map(c=>mk(20,30,(r,g)=>{g.translate(20,0);g.scale(-1,1);g.drawImage(c,0,0)}));s.right=s.side;sheets.set(key,s)}return sheets.get(key)}

const icon=(spec)=>outline(mk(16,16,r=>spec.trim().split(";").forEach(p=>{const a=p.trim().split(" ");r(+a[1],+a[2],+a[3],+a[4],a[0])})));
const IC={
 flour:icon("#e8dcc0 3 4 10 11;#cfc09c 11 5 2 10;#e8dcc0 5 2 6 2;#b5813f 4 4 8 1;#d9a441 7 7 2 5;#d9a441 5 8 6 1"),
 bread:icon("#d98f3d 2 7 12 6;#eeb25c 3 5 10 5;#ffd58a 4 5 3 2;#ffd58a 9 5 3 2;#4f8a3a 6 7 1 1;#4f8a3a 11 8 1 1;#b26d28 2 12 12 1"),
 cat:icon("#8f97a3 3 4 10 9;#8f97a3 3 2 3 3;#8f97a3 10 2 3 3;#e8a5a5 4 3 1 1;#e8a5a5 11 3 1 1;#d6e04a 5 7 2 2;#d6e04a 9 7 2 2;#22191f 6 7 1 2;#22191f 9 7 1 2;#f4f4f4 6 10 4 3;#e58f8f 7 10 2 1"),
 beet:icon("#3f8f45 4 1 2 5;#58ad55 7 1 2 5;#3f8f45 10 1 2 5;#a01c52 3 6 10 6;#c8386f 4 7 3 2;#a01c52 5 12 6 2;#7d1340 7 14 2 1"),
 berry:icon("#e0343c 3 5 10 5;#e0343c 5 10 6 3;#b8222c 7 13 2 1;#4ea04a 4 3 8 2;#4ea04a 7 1 2 2;#ffd98a 5 7 1 1;#ffd98a 9 7 1 1;#ffd98a 7 9 1 1;#ffd98a 11 8 1 1"),
 board:icon("#ff6b4a 1 7 14 2;#d34b2d 1 9 14 1;#ff6b4a 1 6 1 1;#ff6b4a 14 6 1 1;#f5f0dc 3 10 3 3;#f5f0dc 10 10 3 3;#ffd23f 5 7 5 1"),
 plank:icon("#b98149 1 4 14 3;#d5a067 1 4 14 1;#a56e39 1 9 14 3;#c58f56 1 9 14 1;#5b3a1c 2 5 1 1;#5b3a1c 13 5 1 1;#5b3a1c 2 10 1 1;#5b3a1c 13 10 1 1"),
 fish:icon("#6fa8c7 3 5 9 6;#a9d3e5 4 8 7 3;#6fa8c7 12 4 3 3;#6fa8c7 12 9 3 3;#6fa8c7 11 6 2 4;#22191f 5 6 1 1;#4a83a5 7 4 4 1"),
 matcha:icon("#3b6e8f 2 6 12 6;#5790b0 2 6 3 5;#2c556f 4 12 8 2;#8fc04d 3 5 10 2;#b8dd76 4 5 4 1;#eef6f0 6 1 1 2;#eef6f0 9 2 1 2"),
 sun:icon("#f6c22d 7 1 2 13;#f6c22d 2 6 12 3;#f6c22d 3 2 3 3;#f6c22d 10 2 3 3;#f6c22d 3 10 3 3;#f6c22d 10 10 3 3;#f6c22d 4 4 8 7;#ffe06a 7 1 1 3;#ffe06a 3 2 2 1;#ffe06a 10 2 2 1;#6b3d1c 5 5 6 5;#8b5730 6 6 2 2"),
 coin:icon("#f2c12e 4 2 8 12;#f2c12e 2 4 12 8;#ffe98a 4 3 3 2;#b98612 7 5 2 6;#d79f1c 11 4 2 8"),
 bag:icon("#b5743a 2 5 12 9;#d0904f 3 5 10 2;#8c5526 2 13 12 1;#8c5526 5 2 6 1;#8c5526 5 2 1 3;#8c5526 10 2 1 3;#ffd23f 7 8 2 3"),
 bowl:icon("#3b6e8f 1 6 14 5;#5790b0 2 6 4 4;#2c556f 4 11 8 2;#18394d 2 6 12 1"),
 powder:icon("#c9d2c4 4 2 8 2;#e6ebdf 3 4 10 10;#7fb23f 4 7 8 5;#a8d160 4 7 3 2"),
 kettle:icon("#59636e 3 6 9 8;#78848f 4 6 3 6;#59636e 12 7 3 2;#59636e 14 5 1 3;#2d3440 5 3 5 1;#2d3440 4 4 1 2;#2d3440 10 4 1 2"),
 whisk:icon("#d9b06a 6 1 4 7;#b98a42 9 1 1 7;#e9cf97 4 8 8 6;#b98a42 5 9 1 5;#b98a42 7 9 1 5;#b98a42 9 9 1 5"),
 borscht:icon("#e8e2d2 1 7 14 5;#f8f4ea 2 7 5 4;#c9c0aa 4 12 8 2;#b01f3a 2 6 12 2;#fff 7 6 3 1;#4ea04a 5 6 1 1;#4ea04a 11 6 1 1;#f4f4f4 5 1 1 3;#f4f4f4 9 2 1 3"),
 baklava:icon("#e8e2d2 1 11 14 2;#c9c0aa 3 13 10 1;#a8622a 2 9 5 2;#e0a044 2 7 5 2;#f6cf7a 2 6 5 1;#a8622a 9 9 5 2;#e0a044 9 7 5 2;#f6cf7a 9 6 5 1;#a8622a 5 5 6 1;#e0a044 5 3 6 2;#f6cf7a 5 2 6 1;#6fae3c 7 2 2 1;#6fae3c 4 6 1 1;#6fae3c 11 6 1 1;#8fc95a 8 1 1 1"),
 dumbbell:icon("#2d3440 1 4 3 8;#2d3440 12 4 3 8;#aab3bd 4 7 8 2;#59636e 1 4 1 8"),
 heart:icon("#e2365f 2 4 5 5;#e2365f 9 4 5 5;#e2365f 3 3 3 1;#e2365f 10 3 3 1;#e2365f 3 6 10 4;#e2365f 5 10 6 2;#e2365f 7 12 2 1;#ff8fa8 3 4 2 2"),
 phin:icon("#2f6b34 4 1 8 14;#2f6b34 1 4 14 8;#2f6b34 2 2 12 12;#f7f5ee 4 3 8 10;#f7f5ee 3 4 10 8;#8a4a2a 6 4 4 2;#8a4a2a 5 6 6 1;#c0392b 10 4 1 2;#8a4a2a 7 8 1 1;#3b2115 6 9 4 3;#8a4a2a 5 12 6 1"),
 coconut:icon("#7a4f30 3 4 10 9;#5b381f 3 10 10 3;#f8f6ee 4 4 8 4;#e4e9ea 5 5 6 2;#a5754c 4 9 2 2"),
 glass:icon("#cfe3e6 4 2 8 12;#eef7f8 5 3 2 9;#a9c6cb 5 13 6 1;#a9c6cb 11 3 1 10"),
 ube:icon("#e9e6de 1 11 14 3;#7a4fb0 3 5 10 6;#8c5fc4 3 5 10 2;#efe6f7 3 7 10 1;#6d3f1f 3 4 10 1;#5d3a92 3 10 10 1"),
 ubematcha:icon("#cfe3e6 4 2 8 12;#8c5fc4 4 9 8 4;#ab84db 4 9 2 4;#efe6f7 4 7 8 2;#7fb23f 4 3 8 4;#a5d160 4 3 2 4;#5f8f2c 4 3 8 1;#a9c6cb 11 7 1 6"),
 dress:icon("#e07a9a 5 2 6 5;#e07a9a 3 9 10 5;#e07a9a 4 7 8 3;#f7b6c8 5 3 2 4;#5b2a4a 5 7 6 1")
};
const iconEl=(k,s=3)=>{const c=mk(16,16,(r,g)=>g.drawImage(IC[k],0,0));c.className="ic";c.style.width=c.style.height=16*s+"px";c.setAttribute("aria-hidden","true");return c};

const tree=[0,1,2].map(v=>outline(mk(32,44,r=>{
 const p=[["#2f7a43","#3f9550","#58b05c","#235f38"],["#3b7d3a","#509a45","#74b856","#2c602f"],["#22664a","#2f7f58","#449a68","#194e3b"]][v];
 r(14,34,5,8,"#6d4a2e");r(17,34,2,8,"#4f3420");
 if(v===2){for(const[y,w]of[[3,6],[7,10],[11,14],[14,12],[18,18],[22,22],[25,18],[29,24],[33,26]]){r(16-w/2,y,w,5,p[0]);r(16-w/2,y+4,w,1,p[3]);r(16-w/2+1,y,w/2-1,2,p[1]);r(16-w/2+2,y,3,1,p[2])}}
 else{r(8,4,16,30,p[0]);r(4,8,24,22,p[0]);r(2,13,28,13,p[0]);r(4,26,24,4,p[3]);r(8,30,16,4,p[3]);r(26,14,4,10,p[3]);
  for(let i=0;i<26;i++){const x=4+Math.floor(rnd(i,v,1)*21),y=6+Math.floor(rnd(i,v,2)*20);r(x,y,4,2,p[1]);r(x+1,y+2,2,1,p[3])}
  for(let i=0;i<11;i++){const x=6+Math.floor(rnd(i,v,3)*12),y=5+Math.floor(rnd(i,v,4)*11);r(x,y,3,1,p[2]);r(x,y+1,1,1,p[2])}}
}),"#17382a"));
const bush=outline(mk(18,16,r=>{r(3,3,12,11,"#3f8f4a");r(1,6,16,8,"#3f8f4a");r(1,12,16,2,"#2c6a38");r(4,4,4,2,"#66b562");r(10,6,3,1,"#66b562");r(3,9,2,1,"#66b562")}),"#17382a");
const hedge=mk(16,24,r=>{r(0,2,16,20,"#2f7540");r(0,2,16,8,"#4c9b50");r(0,20,16,3,"#1f5230");for(let i=0;i<12;i++){r(Math.floor(rnd(i,7)*14),3+Math.floor(rnd(i,8)*6),2,1,"#6fb862");r(Math.floor(rnd(i,9)*14),11+Math.floor(rnd(i,10)*8),2,1,"#245f36")}});

function house(o){ // o: w,h (tiles), roof, wall, trim, sign, awning, door
 const W=o.w*T,H=o.h*T,wall=26,E=5,cw=W+E*2,ch=H+18;
 const c=outline(mk(cw+2,ch+2,(r,g)=>{g.translate(1,0);
  const wy=ch-wall,w=o.wall,w2=shade(w,-.12),tr=o.trim||"#6d4a2e";
  r(E,wy-4,W,wall+4,w);r(E,ch-3,W,3,shade(w,-.35));r(E+W-4,wy,4,wall-3,w2);
  if(o.brick)for(let y=wy;y<ch-3;y+=4)for(let x=0;x<W;x+=8)r(E+x+(y/4%2?0:4),y,5,1,w2);
  if(o.timber){r(E,wy,2,wall-3,tr);r(E+W-2,wy,2,wall-3,tr);for(let x=T*2;x<W-8;x+=T*2)r(E+x,wy,2,wall-3,tr)}
  // roof
  const rh=wy+3,R=o.roof;for(let y=0;y<rh;y++){const k=Math.max(0,Math.round((10-y)/2));r(k,y,cw-k*2,1,y%5===4?shade(R,-.28):y%5===0?shade(R,.12):R);if(y%5<4)for(let x=k+((y/5|0)%2?3:0);x<cw-k;x+=6)r(x,y,1,1,shade(R,-.16))}
  r(4,0,cw-8,2,shade(R,.25));r(0,rh,cw,2,shade(R,-.45));r(E,rh+2,W,2,shade(w,-.28));
  // chimney
  if(o.chimney){r(E+W-18,0,8,9,"#9a5a48");r(E+W-19,0,10,2,"#b9786a");r(E+W-12,2,2,7,"#7c4436")}
  // door and windows
  const dx=E+(o.door??Math.floor(o.w/2))*T+2;r(dx,ch-20,12,18,tr);r(dx+1,ch-19,10,17,o.doorc||"#7b4a2b");r(dx+2,ch-17,8,5,"#bfe0e6");r(dx+9,ch-9,1,2,"#ffd23f");r(dx-1,ch-2,14,2,"#b9b2a4");
  o.win=[];for(let i=0;i<o.w;i++){const x=E+i*T+3;if(Math.abs(x-dx)<14)continue;if(o.w>5&&i%2===(o.door??0)%2)continue;
   r(x-1,ch-19,12,11,"#fdf8ec");r(x,ch-18,10,9,"#7fb6cc");r(x,ch-18,4,3,"#c5e6ee");r(x+4,ch-18,1,9,"#fdf8ec");r(x,ch-14,10,1,"#fdf8ec");r(x-1,ch-8,12,2,tr);
   if(o.flowers){r(x-1,ch-9,12,2,"#4a9a4a");for(let k=0;k<4;k++)r(x+k*3,ch-10,2,2,["#e0343c","#ffd23f","#fff","#e07a9a"][k])}o.win.push([x+1,ch-18])}
  if(o.ruta){r(E+20,wy-3,W-22,12,"#22191f");const L=["##..#.#.###..#.","#.#.#.#..#..#.#","##..#.#..#..###","#.#.#.#..#..#.#","#.#.###..#..#.#"];L.forEach((l,j)=>[...l].forEach((c,i)=>{if(c==="#")r(E+25+i*2,wy-2+j*2,2,2,"#ff5a45")}))}
  if(o.phin){ // the black front of Cà Phê Phin: big white letters on the window, plants behind the glass
   const x=dx+15,y=wy+4,w=E+W-x-3;r(x-1,y-1,w+2,20,"#0f1113");r(x,y,w,18,"#3d4a4c");r(x,y,w,2,"#5d6c6e");
   const L=["###.#.#.#.#..#","#.#.#.#.#.##.#","###.###.#.#.##","#...#.#...#..#","#...#.#.#.#..#"];L.forEach((l,j)=>[...l].forEach((c,i)=>{if(c==="#")r(x+5+i*2,y+2+j*2,2,2,"#f4f2ea")}));
   for(let i=0;i<w-2;i+=5){r(x+1+i,y+14-(i%3),4,4,"#4f9a4e");r(x+2+i,y+13-(i%3),1,3,"#8fcb6d");r(x+1+i,y+16,4,2,["#e8e2d2","#b5653c"][i%2])}o.win=[]}
  if(o.awning)for(let x=0;x<W-4;x+=6){r(E+2+x,wy+1,3,6,o.awning);r(E+5+x,wy+1,3,6,"#fdf8ec");r(E+2+x,wy+7,3,1,shade(o.awning,-.25));r(E+5+x,wy+7,3,1,"#d6cfc0")}
  if(o.sign){const sx=dx-5;r(sx-2,wy-19,26,20,"#3b2a1e");r(sx-1,wy-18,24,18,"#e8d4a4");g.drawImage(IC[o.sign],sx+3,wy-17)}
 }));
 return{c,ox:-E-1,oy:H-ch,win:o.win}}
const cat=[0,1].map(f=>outline(mk(20,16,r=>{const g="#8f97a3",d="#69717d";r(5,7,9,5,g);r(12,4,5,5,g);r(12,2,1,2,g);r(16,2,1,2,g);r(15,6,1,1,"#d6e04a");r(16,7,1,1,"#e8a5a5");r(7,7,1,3,d);r(10,7,1,3,d);r(5,12,2,2+0,g);r(12-f,12,2,2,g);r(3,f?3:4,2,5,g);r(7+f,12,1,2,d)})));
const goose=[0,1].map(f=>outline(mk(20,20,r=>{r(4,9,10,6,"#f7f7f2");r(3,8,3,3,"#f7f7f2");r(5,13,9,2,"#cfd3cf");r(12,4,3,7,"#f7f7f2");r(12,2,4,4,"#f7f7f2");r(16,4,3,1,"#f08a24");r(14,3,1,1,"#22191f");r(6,10,5,2,"#dfe3df");r(7+f,15,1,3,"#f08a24");r(10-f,15,1,3,"#f08a24")})));
const fence=mk(16,20,r=>{for(const x of[1,6,11]){r(x,3,4,15,"#c99a62");r(x+3,3,1,15,"#8a5f34");r(x+1,2,2,1,"#c99a62");r(x,17,4,1,"#6d4826")}r(0,7,16,2,"#a87843");r(0,13,16,2,"#a87843")});
const lamp=outline(mk(10,32,r=>{r(4,10,2,20,"#2f3a40");r(2,29,6,2,"#2f3a40");r(2,3,6,8,"#2f3a40");r(3,4,4,5,"#ffe9a0");r(3,1,4,2,"#2f3a40")}));
const post=outline(mk(26,24,r=>{r(12,8,3,15,"#7a532f");r(1,2,24,9,"#d9b06a");r(1,10,24,1,"#a87d3e");r(4,5,17,1,"#6d4a2e");r(4,7,12,1,"#6d4a2e")}));
const note=outline(mk(14,22,r=>{r(6,8,2,13,"#7a532f");r(1,1,12,11,"#fffdf2");r(3,3,8,1,"#6d4a2e");r(3,5,7,1,"#6d4a2e");r(3,7,8,1,"#6d4a2e");r(8,9,3,1,"#c21f5b")}));
const ramp=outline(mk(50,30,r=>{for(let i=0;i<46;i++){const h=Math.round(24*Math.pow(1-i/46,2.1))+2;r(2+i,28-h,1,h,"#b9c0c4");r(2+i,28-h,1,1,"#eef2f3");if(i%9===0)r(2+i,28-h,1,h,"#98a1a6")}r(1,1,5,2,"#ff6b4a")}));
const bench=outline(mk(34,18,r=>{r(2,5,30,4,"#c0392b");r(2,5,30,1,"#e06a5c");r(5,9,3,8,"#3a434b");r(26,9,3,8,"#3a434b");r(0,2,34,1,"#c8d0d6");r(0,0,3,6,"#2d3440");r(31,0,3,6,"#2d3440")}));
const fountain=outline(mk(50,40,r=>{r(4,20,42,16,"#a9b2b0");r(1,23,48,10,"#a9b2b0");r(4,33,42,4,"#7f8a89");r(6,22,38,9,"#58a9c4");r(9,23,10,1,"#c9ecf4");r(28,27,11,1,"#c9ecf4");r(21,8,8,18,"#c3cac8");r(26,8,3,18,"#97a19f");r(15,8,20,3,"#c3cac8");r(17,6,16,3,"#8fd0e2")}));
const planter=outline(mk(18,20,r=>{r(2,11,14,7,"#a86a4a");r(2,11,14,2,"#c98a66");r(2,17,14,1,"#7a4632");r(3,6,12,6,"#3f8f4a");[[3,4,"#e0343c"],[7,3,"#ffd23f"],[11,4,"#f4f4f4"],[5,7,"#f4f4f4"],[9,7,"#e07a9a"],[13,7,"#ffd23f"]].forEach(([x,y,c])=>{r(x,y,3,3,c);r(x+1,y+1,1,1,"#a86a1c")})}));
const cafe=outline(mk(20,30,r=>{r(9,2,2,14,"#7a532f");r(1,4,18,4,"#6f9a4a");r(4,2,12,2,"#8dba62");for(let x=1;x<19;x+=6)r(x,4,3,4,"#fdf8ec");r(2,16,16,3,"#d9b06a");r(2,18,16,1,"#a87d3e");r(9,19,2,8,"#7a532f");r(6,27,8,1,"#5b3a1c");r(4,14,3,2,"#8fc04d");r(4,15,3,2,"#3b6e8f");r(13,14,3,2,"#8fc04d");r(13,15,3,2,"#3b6e8f")}));
const parkbench=outline(mk(34,20,r=>{r(2,4,30,3,"#b98149");r(2,8,30,3,"#a56e39");r(1,12,32,3,"#c58f56");r(4,4,2,14,"#3a434b");r(28,4,2,14,"#3a434b")}));
// inside Cà Phê Phin: grey walls, black counter, green shutters, wooden shelves, red cushions, plants everywhere
const plant=(r,x,y,p="#e8e2d2")=>{r(x+1,y+6,6,5,p);r(x+1,y+6,2,5,"#fff");r(x,y+1,3,5,"#3f8f4a");r(x+5,y,3,6,"#4fa257");r(x+3,y-2,2,8,"#66b562")};
const ivy=(r,x,y,n)=>{for(let i=0;i<n;i++){r(x+(i%2),y+i*3,3,2,i%3?"#3f8f4a":"#6fb862")}};
const roomArt=mk(160,128,(r,g)=>{
 for(let y=0;y<6;y++)for(let x=0;x<10;x++){r(x*16,32+y*16,16,16,(x+y)%2?"#5a5c61":"#54565b");r(x*16,47+y*16,16,1,"#484a4f");r(x*16+(rnd(x,y)*12|0),36+y*16,3,1,"#66686d")}
 r(0,0,160,32,"#8d9196");r(0,0,160,3,"#22191f");r(0,28,160,4,"#3b3d42");r(96,3,64,25,"#2b2d32");
 // shelf with books and plants
 r(8,6,40,25,"#22191f");r(9,7,38,23,"#c98a4a");for(const y of[8,16,24])r(11,y,34,6,"#7a4a24");for(let i=0;i<9;i++)r(12+i*2+(i>4?12:0),9,2,5,["#c0392b","#f4f2ea","#3d7ea6","#e8b83a","#5d8f57"][i%5]);r(13,18,4,4,"#f4f2ea");r(20,18,4,4,"#b5653c");for(let i=0;i<7;i++)r(28+i*2,17,2,5,["#5a2d82","#f4f2ea","#c0392b"][i%3]);r(13,26,5,4,"#e8e2d2");r(30,25,8,5,"#2f5d3a");ivy(r,42,6,7);ivy(r,9,4,4);
 // posters and the sign
 r(56,7,11,15,"#22191f");r(57,8,9,13,"#f4e9d0");r(59,10,5,5,"#c0392b");r(59,17,5,1,"#2b2d32");
 g.drawImage(IC.phin,72,7);ivy(r,90,3,6);
 // shutters, machine, menu behind the counter
 for(const x of[100,142]){r(x,6,12,17,"#1d4a2b");r(x+1,7,10,15,"#2f7a45");for(let k=0;k<5;k++)r(x+2,8+k*3,8,1,"#1d4a2b")}r(114,7,26,14,"#3a3d42");for(let k=0;k<4;k++)r(117,9+k*3,k%2?14:19,1,"#e8e2d2");r(112,24,48,2,"#a56e39");for(let k=0;k<7;k++)r(116+k*6,21,3,3,["#cfe3e6","#7fb23f","#8c5fc4","#f4f2ea"][k%4]);
 // doormat
 r(68,118,24,10,"#2f5d3a");r(70,120,20,6,"#3f7a4c");r(66,126,28,2,"#d8dcdf");
});
const counter=outline(mk(66,30,r=>{r(1,8,64,21,"#2b2d32");r(1,8,64,5,"#c98a4a");r(1,8,64,1,"#e0a868");for(let x=5;x<64;x+=8)r(x,14,1,14,"#3a3d42");r(4,2,12,7,"#c9d0d4");r(4,2,12,2,"#eef2f3");r(7,7,2,2,"#22191f");r(22,3,4,6,"#cfe3e6");r(28,3,4,6,"#7fb23f");r(44,1,14,8,"#dfeef0");r(45,5,5,3,"#8c5fc4");r(52,5,4,3,"#f0d28a")}));
const wtable=outline(mk(18,18,r=>{r(1,4,16,8,"#c98a4a");r(1,4,16,1,"#e0a868");r(1,11,16,1,"#8f5c2c");r(3,12,2,5,"#22191f");r(13,12,2,5,"#22191f")}));
const stool=outline(mk(14,14,r=>{r(1,3,12,4,"#c0392b");r(1,3,12,1,"#e06a5c");r(2,7,10,2,"#c98a4a");r(2,9,2,4,"#8f5c2c");r(10,9,2,4,"#8f5c2c")}));
const bigplant=outline(mk(20,30,r=>{r(5,20,10,8,"#f0ece0");r(5,20,3,8,"#fff");r(9,8,2,13,"#4a6b35");for(const[x,y,w]of[[2,4,7],[10,2,8],[1,10,7],[11,9,8],[5,0,8],[4,14,6]]){r(x,y,w,5,"#3f8f4a");r(x+1,y,w-3,2,"#6fb862")}}));
// inside Ruta: parquet floor, orange leather bench, red RUTA letters on the window, shelves of bottles, brass lamps
const rutaArt=mk(160,128,(r,g)=>{
 for(let y=0;y<12;y++)for(let x=0;x<21;x++){const o=(x+y)%2;r(x*8-(y%2)*4,32+y*8,8,8,["#a8683a","#96582f"][o]);r(x*8-(y%2)*4,39+y*8,8,1,"#7c4524");r(x*8-(y%2)*4,32+y*8,3,1,"#bd7c4a")}
 r(0,0,160,32,"#b9b4ae");r(0,0,160,3,"#22191f");r(0,20,160,12,"#ece7de");for(let x=0;x<160;x+=5)r(x,20,1,12,"#d8d1c5");
 // two windows, one with the name
 for(const x of[8,46]){r(x,5,32,20,"#fdf8ec");r(x+2,7,28,16,"#a9cfdc");r(x+2,7,28,4,"#cfe6ec");r(x+15,7,2,16,"#fdf8ec")}
 const L=["##..#.#.###..#.","#.#.#.#..#..#.#","##..#.#..#..###","#.#.#.#..#..#.#","#.#.###..#..#.#"];L.forEach((l,j)=>[...l].forEach((c,i)=>{if(c==="#"){r(48+i*2-1,11+j*2,2,2,"#d8372b")}}));
 // picture and bottle shelves
 r(83,7,12,14,"#6d4426");r(84,8,10,12,"#f7f1e4");r(86,10,2,7,"#d8372b");r(90,10,2,7,"#d8372b");r(88,12,2,5,"#d8372b");
 for(const y of[12,22,31]){r(100,y,60,2,"#a8683a");r(100,y+1,60,1,"#6d4426")}
 for(let k=0;k<2;k++)for(let i=0;i<14;i++){const c=["#2d4a34","#4a1a26","#20262b","#6d8a3a"][(i*3+k)%4];r(102+i*4,5+k*10,1,2,c);r(101+i*4,7+k*10,3,5,c);r(101+i*4,9+k*10,3,2,i%3?"#f4ecd8":"#d8372b")}
 // orange bench along the wall
 r(4,27,80,6,"#22191f");r(5,24,78,8,"#c9622b");for(let x=5;x<83;x+=6)r(x,24,1,8,"#a24a1d");r(5,24,78,1,"#e58a4e");r(5,32,78,6,"#d8743a");r(5,37,78,2,"#8c4019");
 r(68,118,24,10,"#8f2f22");r(70,120,20,6,"#b8443a");r(66,126,28,2,"#d8dcdf");
});
const pass=outline(mk(50,30,r=>{r(1,8,48,21,"#ece7de");r(1,8,48,5,"#a8683a");r(1,8,48,1,"#c98a4a");for(let x=4;x<48;x+=5)r(x,14,1,14,"#cfc7b8");r(4,3,8,6,"#d8372b");r(4,3,8,2,"#f4ecd8");r(16,4,10,5,"#e8e2d2");r(17,3,8,2,"#fff");r(38,2,8,7,"#c9d0d4");r(38,2,8,2,"#eef2f3")}));
const rtable=outline(mk(20,18,r=>{r(1,4,18,8,"#b9774a");r(1,4,18,1,"#dca070");r(1,11,18,1,"#7c4524");r(4,12,2,5,"#22191f");r(14,12,2,5,"#22191f")}));
const chair=outline(mk(14,20,r=>{r(2,2,10,3,"#2b2d32");r(2,5,2,6,"#2b2d32");r(10,5,2,6,"#2b2d32");r(1,11,12,3,"#c9622b");r(2,14,2,5,"#2b2d32");r(10,14,2,5,"#2b2d32")}));
const vase=outline(mk(16,28,r=>{r(5,17,6,9,"#c9c2b2");r(5,17,2,9,"#e8e2d2");r(7,9,1,9,"#4a6b35");r(9,8,1,10,"#4a6b35");r(5,11,1,7,"#4a6b35");for(const[x,y,c]of[[2,6,"#e9a03a"],[6,3,"#f4d9d0"],[10,5,"#d8372b"],[4,10,"#f2c53d"],[9,10,"#e9a03a"]])r(x,y,4,4,c)}));
const brass=outline(mk(18,26,r=>{r(8,0,1,14,"#3b3d42");r(3,14,12,4,"#c79a3f");r(1,17,16,2,"#e3bd62");r(5,19,8,3,"#fff2c0")}));
