/* Original 2D painted portrait crops, hand-authored articulated ink-and-cel bodies.
No 3D fighter runtime or sprite bake. Reference tiles are 80x98 in two four-column sheets. */
const SpriteArt=(()=>{
const sheets=[0,1].map(i=>{let im=new Image();im.src="illustrations/portraits-"+i+".webp?v=08";return im});
const W=104,H=128,heads=[],portraits=[],atlas=[];
const palettes=[
["#f5dfba","#e4dece","#a7a9bf","#596177","#30374e","#4f5770","#231c2e","vest"],
["#f1ba93","#856099","#593b73","#332344","#36384d","#5e526d","#251c32","hoodie"],
["#f2b58e","#a7c7da","#607ea6","#30476c","#33445e","#5d7790","#252e45","plaid"],
["#e7ba94","#556485","#394766","#23324f","#263651","#536687","#1c2338","suit"],
["#f4ba93","#d8d3e3","#8e99c1","#4d5a82","#34455f","#6d8399","#202b40","rolled"],
["#ebc0a0","#4c5c7b","#30405f","#202d49","#354057","#53627d","#20283a","blazer"],
["#ffd3aa","#a5c6e7","#688ab8","#395b85","#3b475c","#637b9a","#273044","intern"],
["#eac19c","#696082","#4a3f65","#322a48","#34364d","#615b76","#201e32","knit"]];
const outlines=[
[[10,56],[14,39],[18,27],[24,15],[38,6],[51,1],[65,3],[77,10],[84,21],[85,30],[82,37],[88,47],[88,65],[82,77],[72,81],[57,77],[43,68],[25,64]],
[[9,51],[7,39],[14,27],[20,15],[33,7],[47,0],[70,1],[85,7],[93,21],[100,34],[95,49],[89,58],[83,69],[78,75],[69,87],[55,89],[45,75],[29,72],[20,63],[13,63]],
[[8,49],[7,35],[11,22],[23,13],[25,5],[43,3],[57,1],[74,5],[85,10],[94,20],[91,32],[83,40],[86,51],[80,59],[74,70],[63,79],[57,89],[47,87],[39,72],[24,66],[14,62]],
[[9,52],[7,39],[12,23],[21,12],[34,4],[48,0],[63,3],[75,10],[79,22],[77,32],[82,43],[76,55],[70,65],[63,81],[45,82],[31,73],[19,65]],
[[14,58],[17,44],[18,33],[23,20],[34,8],[52,2],[71,0],[86,6],[94,14],[92,29],[86,39],[88,50],[80,57],[71,62],[65,74],[51,76],[36,68],[23,63]],
[[18,63],[19,48],[16,38],[20,28],[23,19],[36,10],[53,8],[69,12],[77,21],[78,33],[82,42],[76,54],[70,63],[63,79],[45,83],[28,74]],
[[15,62],[12,48],[12,34],[21,19],[31,9],[46,2],[63,1],[76,9],[83,20],[84,33],[90,44],[89,56],[82,68],[74,79],[63,83],[45,78],[31,69],[21,65]],
[[8,57],[9,41],[13,29],[21,18],[32,7],[49,0],[65,2],[81,9],[88,22],[89,35],[85,45],[88,53],[80,60],[72,67],[62,75],[51,77],[35,70],[20,64]]
];
const ink="#20162d";
const ok=im=>im&&im.complete&&im.naturalWidth>0;
function path(c,d,fill,stroke=ink,w=2){let p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.lineJoin="round";c.lineCap="round";c.stroke(p)}}
function poly(c,pts,fill,stroke=ink,w=2){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.lineJoin="round";c.stroke()}}
function line(c,pts,col,w=1.5){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.lineJoin="round";c.lineCap="round";c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function oval(c,x,y,rx,ry,col){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=col;c.fill()}
function grad(c,x,y,X,Y,a,b){let v=c.createLinearGradient(x,y,X,Y);v.addColorStop(0,a);v.addColorStop(1,b);return v}
function canvas(w,h){let a=document.createElement("canvas");a.width=w;a.height=h;return a}
function paintFade(c){
 // Rework just the original tall swept hair, retaining the painted face.
 let original=canvas(W,H);original.getContext("2d").drawImage(c.canvas,0,0);
 let bg=c.createLinearGradient(0,0,104,65);bg.addColorStop(0,"#17265c");bg.addColorStop(1,"#203b83");
 path(c,"M 0 0 H 104 V 15 L 83 24 L 75 19 L 65 15 L 49 14 L 34 19 L 26 28 L 21 43 L 18 54 L 0 57 Z",bg,null);
 // Compact textured crop with soft sides, no tall pompadour or cap-shaped edge.
 let clip=new Path2D("M 17 38 Q 18 25 29 17 Q 44 8 57 11 Q 70 11 78 20 L 79 26 Q 71 21 61 23 Q 45 20 34 29 L 27 39 L 24 47 L 20 49 Z");
 c.save();c.clip(clip);c.fillStyle="#302725";c.fillRect(10,5,75,49);c.drawImage(original,18,0,62,30,19,9,59,29);c.fillStyle="#33282b44";c.fillRect(15,8,70,36);c.restore();
 path(c,"M 17 39 Q 19 29 31 22 L 34 27 Q 28 34 24 43 L 22 48 L 19 47 Z","#7d675a",null);
 let side=grad(c,19,44,31,22,"#ad8a6d","#453536");path(c,"M 18 39 Q 21 28 31 23 L 33 27 L 26 40 L 22 48 L 19 46 Z",side,null);
 for(let j=0;j<8;j++){let x=31+j*5;line(c,[[x,17-Math.sin(j*.52)*3],[x+3,15-Math.sin(j*.52)*3],[x+6,18]],j%2?"#d1a27377":"#694f3e99",.7)}
 for(let j=0;j<8;j++){let yy=40-j*1.7,xx=20+j*.8;line(c,[[xx,yy],[xx+2,yy-.8]],"#d1b09377",.5);}
}
function extract(){
 if(!sheets.every(ok)||portraits.length)return;
 for(let i=0;i<8;i++){let p=canvas(W,H),c=p.getContext("2d");c.imageSmoothingEnabled=true;c.drawImage(sheets[i>>2],(i%4)*80,0,80,98,0,0,W,H);
 // Erase the corner traces of printed selection highlights. Live markers are DOM/CSS.
 if(i===4){poly(c,[[0,0],[25,0],[21,8],[0,9]],"#18336c",null)}
 if(i===3){poly(c,[[80,0],[104,0],[104,11],[91,9]],"#18336c",null)}
 if(i===5)paintFade(c);
 portraits.push(p);
 let h=canvas(W,H),ctx=h.getContext("2d");ctx.save();ctx.beginPath();outlines[i].forEach(([x,y],n)=>n?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.clip();ctx.drawImage(p,0,0);ctx.restore();heads.push(h);
 }
}
const ready=Promise.all(sheets.map(im=>im.decode())).then(extract);
function portrait(c,r,w,h,face=1){extract();let i=E.roster.indexOf(r);if(!portraits[i]){Art.portrait(c,r,w,h,face);return false}c.clearRect(0,0,w,h);c.fillStyle="#122752";c.fillRect(0,0,w,h);c.save();c.translate(face===1?0:w,0);c.scale(face,1);let ratio=Math.max(w/W,h/H),dw=W*ratio,dh=H*ratio;c.drawImage(portraits[i],(w-dw)/2,Math.min(0,(h-dh)*.23),dw,dh);c.restore();return true;}
function limb(c,a,b,w1,w2,base,shade,highlight,trim=false){
 let dx=b[0]-a[0],dy=b[1]-a[1],len=Math.max(.01,Math.hypot(dx,dy)),nx=-dy/len,ny=dx/len;
 let q=[ [a[0]+nx*w1,a[1]+ny*w1],[b[0]+nx*w2,b[1]+ny*w2],[b[0]-nx*w2,b[1]-ny*w2],[a[0]-nx*w1,a[1]-ny*w1] ];
 poly(c,q,base,ink,2.1);poly(c,[q[0],q[1],[b[0]+nx*w2*.28,b[1]+ny*w2*.28],[a[0]+nx*w1*.18,a[1]+ny*w1*.18]],shade,null);
 let h0=[a[0]+dx*.12-nx*w1*.70,a[1]+dy*.12-ny*w1*.70],h1=[a[0]+dx*.67-nx*w2*.61,a[1]+dy*.67-ny*w2*.61];line(c,[h0,[a[0]+dx*.37-nx*w1*.53,a[1]+dy*.37-ny*w1*.53],h1],highlight+"",.85);
 if(len>28){for(let j=0;j<3;j++){let k=.68+j*.075;line(c,[[a[0]+dx*k+nx*w2*.35,a[1]+dy*k+ny*w2*.35],[a[0]+dx*(k+.07)+nx*w2*.67,a[1]+dy*(k+.07)+ny*w2*.67]],ink+"40",.7)}}
 line(c,[[a[0]-nx*w1*.73,a[1]-ny*w1*.73],[a[0]+dx*.48-nx*w1*.63,a[1]+dy*.48-ny*w1*.63],[b[0]-nx*w2*.50,b[1]-ny*w2*.50]],highlight,1.3);
 if(trim)line(c,[q[1],q[2]],highlight,2.5);
}
function hand(c,x,y,angle,skin,dark,open){c.save();c.translate(x,y);c.rotate(angle);path(c,open?"M -8 -7 L 3 -11 L 8 -20 Q 12 -22 13 -18 L 11 -8 L 23 -12 Q 27 -10 23 -6 L 15 -1 L 20 -3 Q 24 -1 19 3 L 11 11 Q 2 15 -7 8 Z":"M -8 -9 Q -1 -14 6 -12 L 14 -7 Q 18 -3 14 5 L 7 10 L -8 7 Z",skin);path(c,open?"M -6 4 L 4 8 L 14 3 L 8 11 Q 0 14 -7 8 Z":"M -7 1 Q 4 5 13 0 L 10 9 L -6 8 Z",dark,null);line(c,open?[[2,-4],[7,1],[8,6]]:[[3,-7],[11,-4],[13,0]],dark,1.4);line(c,[[-5,-7],[0,-9],[5,-8]],"#ffe6b8",1.2);c.restore()}
function shoe(c,x,y,faceColor){path(c,"M "+(x-13)+" "+(y-11)+" L "+(x+9)+" "+(y-10)+" L "+(x+26)+" "+(y-3)+" Q "+(x+31)+" "+y+" "+(x+20)+" "+(y+1)+" H "+(x-17)+" Z",faceColor,ink,2.2);line(c,[[x-13,y-1],[x+21,y-1]],"#a18c8b",1.3);line(c,[[x+2,y-8],[x+13,y-5]],"#d4c4b4",1.1)}
function person(c,r,x,y,scale,face,f,t){
 extract();let i=E.roster.indexOf(r);if(!heads[i]){Art.person(c,r,x,y,scale,face,f,t);return false}
 let [skin,shirt,sh,deep,pants,plight,shoeCol,fit]=palettes[i],heavy=r.build==="heavy",athletic=r.build==="athletic",slim=r.build==="runner",compact=r.build==="fit",b=r.body,arm=heavy?1.11:athletic?1.24:slim?.87:1;
 let action=f?.action,move=action?.move,m=action?E.moves[move]:null,p=action?Math.max(0,Math.min(1,action.t/(m.wind+m.recover))):0;
 let charge=action?Math.min(1,action.t/m.wind):0,stroke=action?(action.hit?Math.max(0,1-(action.t-m.wind)/m.recover):Math.pow(charge,1.65)):0;
 let block=!!f?.block,dash=f?.dash>0,stun=f?.stun>0,walk=Math.min(1,Math.abs(f?.walk||0)),phase=(f?.stride||0)*.92,breath=Math.sin(t*4)*1.4;
 let lean=stun?-.16:dash?.14:move==="heavy"?.10*stroke:.045*stroke,bob=block?7:dash?4:walk?Math.abs(Math.sin(phase))*3:breath;
 c.save();c.translate(x,y);c.scale(face*scale,scale*(r.height||1));
 // Stable floor anchor and tapered, articulated legs. Each pose uses the same anatomy.
 let hipY=-111+bob,shoulderY=-206+bob,waist=heavy?36*b:athletic?27*b:slim?24*b:29*b,shoulder=heavy?43*b:athletic?47*b:compact?43*b:38*b;
 let feet=[];for(let side of [-1,1]){let q=phase+(side===1?0:Math.PI),step=walk*Math.sin(q)*21,raise=walk*Math.max(0,Math.cos(q))*8;let footX=side*(24+7*b)+step+(dash?side*17:0)+(side===1?stroke*6:0);let hip=[side*waist*.47,hipY],knee=[side*waist*.59+step*.62+(side===1?4:-2),-59-raise*.5+bob*.3],foot=[footX,-11-raise];feet.push(foot);limb(c,hip,knee,heavy?17*b:14*b,heavy?13*b:11*b,pants,deep,plight);limb(c,knee,foot,heavy?12*b:10.5*b,8.5*b,pants,deep,plight);line(c,[[knee[0]-5,knee[1]-4],[knee[0]+5,knee[1]+1],[knee[0]-3,knee[1]+5]],deep,1.5);shoe(c,foot[0],foot[1]+10,shoeCol);}
 c.save();c.translate(stun?-8:dash?6:stroke*10,0);c.rotate(lean);
 // Back shoulder, rear arm and elbow, then sculpted torso.
 let long=fit==="hoodie"||fit==="suit"||fit==="blazer"||fit==="knit",rearS=[-shoulder*.72,shoulderY+11],rearE=[-shoulder*.98-(block?1:0),-166+bob-(block?15:stroke*9)],rearH=[-shoulder*.28+(block?13:0),-175+bob-(block?42:stroke*18)];
 limb(c,rearS,rearE,13*arm,10*arm,sh,deep,shirt);limb(c,rearE,rearH,9.5*arm,6.5*arm,long?sh:skin,long?deep:"#a35e4c",long?shirt:"#ffd7a3",long);hand(c,...rearH,Math.atan2(rearH[1]-rearE[1],rearH[0]-rearE[0]),skin,"#a35e4c",block);
 let y0=shoulderY,y1=hipY,neck=14;
 path(c,"M "+(-neck)+" "+(y0-9)+" Q "+(-shoulder*.70)+" "+(y0-2)+" "+(-shoulder)+" "+(y0+18)+" L "+(-shoulder*.88)+" "+(y0+44)+" Q "+(-waist*1.12)+" "+(y1-28)+" "+(-waist)+" "+y1+" Q 0 "+(y1+8)+" "+waist+" "+y1+" Q "+(waist*1.14)+" "+(y1-28)+" "+(shoulder*.95)+" "+(y0+46)+" L "+shoulder+" "+(y0+20)+" Q "+(shoulder*.70)+" "+(y0-2)+" "+neck+" "+(y0-9)+" Z",shirt,ink,2.6);
 path(c,"M "+(-shoulder)+" "+(y0+18)+" L "+(-shoulder*.51)+" "+(y0+24)+" L "+(-waist*.45)+" "+(y1-30)+" L "+(-waist*.36)+" "+(y1-7)+" L "+(-waist)+" "+y1+" Q "+(-waist*1.12)+" "+(y1-28)+" "+(-shoulder*.88)+" "+(y0+44)+" Z",sh,null);
 path(c,"M "+(shoulder*.48)+" "+(y0+11)+" L "+(shoulder*.86)+" "+(y0+22)+" L "+(shoulder*.69)+" "+(y0+39)+" L "+(waist*.58)+" "+(y1-23)+" L "+(waist*.72)+" "+(y1-7)+" L "+waist+" "+y1+" Q "+(waist*1.1)+" "+(y1-31)+" "+(shoulder*.95)+" "+(y0+45)+" Z",sh,null);
 path(c,"M "+(-shoulder*.65)+" "+(y0+9)+" Q 0 "+(y0-5)+" "+(shoulder*.61)+" "+(y0+9)+" L "+(shoulder*.49)+" "+(y0+22)+" Q 0 "+(y0+13)+" "+(-shoulder*.51)+" "+(y0+24)+" Z","#fff4d733",null);
 line(c,[[-waist*.7,y1-12],[-waist*.3,y1-20],[-waist*.5,y1-23]],deep,2);line(c,[[waist*.7,y1-13],[waist*.3,y1-25],[waist*.52,y1-29]],deep,2);line(c,[[-shoulder*.45,y0+41],[-waist*.60,y1-39],[-waist*.31,y1-31]],sh,1.6);
 if(fit==="vest"||fit==="suit"||fit==="blazer"){
   let inside=fit==="vest"?"#303149":"#eee4dc",outer=fit==="vest"?"#303149":shirt;
   poly(c,[[-neck,y0-7],[0,y0+15],[neck,y0-7],[waist*.55,y1-3],[-waist*.55,y1-3]],inside,ink,1.6);
   if(fit==="vest"){poly(c,[[-shoulder*.65,y0+5],[-10,y0+19],[-2,y1+2],[-waist,y1]],"#343247");poly(c,[[shoulder*.65,y0+5],[10,y0+19],[2,y1+2],[waist,y1]],"#45425b");}
   else{poly(c,[[-neck,y0-7],[-shoulder*.65,y0+14],[-18,y0+33],[-24,y0+44],[-7,y1-21]],sh);poly(c,[[neck,y0-7],[shoulder*.65,y0+14],[18,y0+33],[24,y0+44],[7,y1-21]],outer);line(c,[[shoulder*.55,y0+43],[shoulder*.22,y0+43]],"#d4d2df",1.7);}
   if(fit==="vest"||fit==="suit"){poly(c,[[-5,y0+15],[5,y0+15],[8,y0+24],[3,y0+67],[0,y0+77],[-6,y0+68],[-4,y0+24]],fit==="vest"?"#a13e39":"#576b9f",ink,1.3)}
 }else if(fit==="hoodie"){
   path(c,"M "+(-neck)+" "+(y0-8)+" Q -35 "+(y0+1)+" -29 "+(y0+25)+" L -8 "+(y0+43)+" L -4 "+(y0+12)+" L 5 "+(y0+12)+" L 12 "+(y0+43)+" L 29 "+(y0+25)+" Q 35 "+(y0+1)+" "+neck+" "+(y0-8)+" Z",deep,ink,1.5);line(c,[[-9,y0+30],[-12,y0+62]],"#e4d1c9",2);line(c,[[10,y0+30],[15,y0+64]],"#e4d1c9",2);line(c,[[0,y0+14],[0,y1]],"#aca1bb",1.7);path(c,"M -23 "+(y1-29)+" H -3 V "+(y1-7)+" H -28 Z",sh,ink,1.1);path(c,"M 3 "+(y1-29)+" H 23 L 28 "+(y1-7)+" H 3 Z",sh,ink,1.1);
 }else if(fit==="knit"){poly(c,[[-neck,y0-7],[0,y0+24],[neck,y0-7],[22,y0+2],[0,y0+33],[-22,y0+2]],"#ddd6d3",ink,1.3);for(let j=-3;j<4;j++)line(c,[[j*waist*.22,y0+44],[j*waist*.22-3,y1-10]],"#9a88aa66",1.8);}
 else{
  poly(c,[[-neck,y0-7],[0,y0+16],[-12,y0+27],[-24,y0+4]],"#dce3ef",ink,1.3);poly(c,[[neck,y0-7],[0,y0+16],[12,y0+27],[24,y0+4]],"#a7b5d3",ink,1.3);
  line(c,[[0,y0+16],[0,y1-5]],deep,1.6);for(let n=0;n<4;n++)oval(c,2,y0+36+n*18,1.5,1.5,deep);
  if(fit==="plaid"){c.save();c.beginPath();c.moveTo(-shoulder*.64,y0+17);c.lineTo(shoulder*.64,y0+17);c.lineTo(waist,y1-2);c.lineTo(-waist,y1-2);c.closePath();c.clip();for(let j=-45;j<=45;j+=11)line(c,[[j,y0+12],[j-4,y1]],"#344f7966",3);for(let j=y0+30;j<y1;j+=12)line(c,[[-shoulder,j],[shoulder,j+4]],"#edf0d966",2.5);c.restore();}
  if(fit==="intern"){line(c,[[-12,y0-3],[3,y0+54],[16,y0-3]],"#294875",3);poly(c,[[-4,y0+54],[12,y0+53],[12,y0+74],[-4,y0+75]],"#e0e1dc",ink,1.2);line(c,[[-1,y0+59],[9,y0+59]],"#446c9a",2);line(c,[[-1,y0+65],[9,y0+65]],"#7f8995",1);}
 }
 line(c,[[-waist,y1],[0,y1+5],[waist,y1]],deep,4);if(fit!=="hoodie"&&fit!=="knit"){poly(c,[[-6,y1-3],[5,y1-2],[5,y1+4],[-6,y1+3]],"#b39b76",ink,1);}
 // Front arm has separate elbow, forearm, wrist and hand shapes. Heavy/special extend visibly.
 let frontS=[shoulder*.77,y0+13],frontE=[shoulder*.96+(dash?11:stroke*(move==="special"?20:move==="heavy"?27:12)),y0+55-(block?14:stroke*12)],frontH=[shoulder*.49+(block?15:stroke*(move==="special"?72:move==="heavy"?62:42)),y0+38-(block?47:stroke*(move==="special"?42:move==="heavy"?18:25))];
 if(stun){frontE[0]+=15;frontH[0]-=16;frontH[1]+=20}
 limb(c,frontS,frontE,15*arm,11*arm,shirt,sh,"#eee2d866");limb(c,frontE,frontH,10.5*arm,7*arm,long?shirt:skin,long?sh:"#b36851",long?"#b8a9b8":"#ffe1ad",true);
 if(fit==="rolled"){line(c,[[frontE[0]-7,frontE[1]-3],[frontE[0]+5,frontE[1]+4]],"#f3e6d7",3)}
 hand(c,...frontH,Math.atan2(frontH[1]-frontE[1],frontH[0]-frontE[0]),skin,"#a65d4d",block||stroke>.25);
 // Existing painted face is separated from the portrait by a hand-authored silhouette.
 // Position the neck under the beard/jaw and rotate with the fighter's reaction.
 let hw=heavy?84:slim?70:74,hh=hw*1.23;
 c.save();c.translate(2,y0+7);c.rotate(stun?-.12:move==="special"?-.10*stroke:stroke*.035);
 c.drawImage(heads[i],0,0,W,H,-hw*.52,-hh*.69,hw,hh);
 c.restore();
 // Thin rim light and small folds, kept deliberately flat and inked.
 line(c,[[-shoulder*.93,y0+16],[-shoulder*.65,y0+5],[-neck,y0-7]],"#f8cd9b99",1.7);line(c,[[shoulder*.87,y0+18],[shoulder*.78,y0+32]],"#ffe0b177",1.5);
 c.restore();c.restore();return true;
}
return {sheets,portraits,atlases:atlas,heads,ready,ok,person,portrait,extract};
})();