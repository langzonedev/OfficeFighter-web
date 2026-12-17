/* Original, entirely drawn 2D fighter artwork. One character rig supplies every
   full-body animation, close-up portrait and signature cut-in. No image cutouts. */
const SpriteArt=(()=>{
const palettes=[
["#f5dfba","#e4dece","#a7a9bf","#596177","#30374e","#4f5770","#231c2e","vest"],
["#f1ba93","#856099","#593b73","#332344","#36384d","#5e526d","#251c32","hoodie"],
["#f2b58e","#a7c7da","#607ea6","#30476c","#33445e","#5d7790","#252e45","plaid"],
["#e7ba94","#556485","#394766","#23324f","#263651","#536687","#1c2338","suit"],
["#f4ba93","#d8d3e3","#8e99c1","#4d5a82","#34455f","#6d8399","#202b40","rolled"],
["#ebc0a0","#4c5c7b","#30405f","#202d49","#354057","#53627d","#20283a","blazer"],
["#ffd3aa","#a5c6e7","#688ab8","#395b85","#3b475c","#637b9a","#273044","intern"],
["#eac19c","#696082","#4a3f65","#322a48","#34364d","#615b76","#201e32","knit"]];

const ink="#20192e";
const palettesSkin=[
["#f4c395","#d3916d","#a65e50","#ffe4af"],
["#edbd95","#cc8966","#9c584a","#ffdea9"],
["#f2bf98","#ce8b66","#aa6350","#ffe1b2"],
["#eab994","#c88767","#965447","#ffdbad"],
["#f7c9a5","#d58e6b","#aa614f","#ffe4bc"],
["#efbb97","#c88767","#925347","#ffdfad"],
["#f6ca9e","#dc9874","#ae6a52","#ffe7ba"],
["#e9b78b","#c1825d","#925445","#ffdaa0"]];
function canvas(w,h){let a=document.createElement("canvas");a.width=w;a.height=h;return a}
function path(c,d,fill,stroke=ink,w=1.8){let p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.lineJoin="round";c.lineCap="round";c.stroke(p)}}
function poly(c,pts,fill,stroke=ink,w=1.8){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.lineJoin="round";c.stroke()}}
function line(c,pts,col,w=1.2){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.lineJoin="round";c.lineCap="round";c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function oval(c,x,y,rx,ry,col){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=col;c.fill()}
function grad(c,x,y,X,Y,a,b){let v=c.createLinearGradient(x,y,X,Y);v.addColorStop(0,a);v.addColorStop(1,b);return v}
function curve(c,d,col,w=1){path(c,d,null,col,w)}
function limb(c,a,b,w1,w2,base,shade,highlight,trim=false){
 let dx=b[0]-a[0],dy=b[1]-a[1],len=Math.max(.01,Math.hypot(dx,dy));c.save();c.translate(a[0],a[1]);c.rotate(Math.atan2(dy,dx));let bulge=(w1+w2)*.12;
 let outline="M 0 "+(-w1*.83)+" Q "+(len*.18)+" "+(-w1-bulge)+" "+(len*.42)+" "+(-w1*.91)+" Q "+(len*.78)+" "+(-w2*.96)+" "+len+" "+(-w2)+" Q "+(len+w2*.28)+" 0 "+len+" "+w2+" Q "+(len*.59)+" "+(w2*1.08)+" "+(len*.3)+" "+(w1*.9)+" Q "+(-w1*.22)+" "+w1+" "+(-w1*.15)+" 0 Q "+(-w1*.16)+" "+(-w1*.63)+" 0 "+(-w1*.83)+" Z";
 path(c,outline,base,ink,1.9);path(c,"M 0 "+(w1*.25)+" Q "+(len*.32)+" "+(w1*.45)+" "+(len*.66)+" "+(w2*.12)+" L "+len+" "+(w2*.08)+" L "+len+" "+w2+" Q "+(len*.55)+" "+(w2*1.08)+" "+(len*.3)+" "+(w1*.9)+" Q "+(-w1*.15)+" "+w1+" "+(-w1*.15)+" 0 Z",shade,null);
 curve(c,"M "+(len*.13)+" "+(-w1*.75)+" Q "+(len*.39)+" "+(-w1*.77)+" "+(len*.66)+" "+(-w2*.60),highlight,1.4);
 if(len>25){curve(c,"M "+(len*.68)+" "+(-w2*.53)+" L "+(len*.82)+" "+(-w2*.12)+" L "+(len*.72)+" "+(w2*.17),shade,1.1);curve(c,"M "+(len*.82)+" "+(w2*.65)+" L "+(len*.91)+" "+(w2*.35),ink+"80",.85)}
 if(trim){curve(c,"M "+(len*.88)+" "+(-w2*.94)+" Q "+(len*.95)+" 0 "+(len*.88)+" "+(w2*.94),highlight,2.1)}
 c.restore();
}
function hand(c,x,y,angle,skin,dark,open){c.save();c.translate(x,y);c.rotate(angle);
 path(c,open?"M -9 -8 Q -3 -12 3 -10 L 7 -19 Q 10 -24 13 -20 L 12 -9 L 20 -14 Q 25 -15 25 -11 L 17 -4 L 24 -7 Q 29 -6 25 -2 L 18 3 L 21 3 Q 24 5 19 8 L 10 13 Q 0 15 -9 8 Z":"M -9 -8 Q -1 -13 6 -12 Q 15 -12 17 -5 L 15 5 Q 11 11 4 12 L -9 7 Z",skin,ink,1.7);
 path(c,open?"M -7 1 Q 4 6 10 1 L 18 3 L 10 12 Q 0 14 -8 8 Z":"M -8 1 Q 4 4 15 -1 L 13 7 Q 7 12 -8 7 Z",dark,null);
 curve(c,open?"M 2 -5 Q 8 -2 8 5 M 13 -9 L 10 -4 M 18 -4 L 14 0":"M 2 -9 Q 8 -8 12 -5 M 3 -4 L 13 -1 M 4 2 L 12 4",dark,1.05);curve(c,"M -5 -7 Q 0 -10 5 -8","#ffe4b0",1.1);c.restore();}
function shoe(c,x,y,col){path(c,"M "+(x-14)+" "+(y-12)+" Q "+(x-6)+" "+(y-15)+" "+(x+8)+" "+(y-10)+" L "+(x+21)+" "+(y-6)+" Q "+(x+30)+" "+(y-4)+" "+(x+29)+" "+y+" L "+(x-16)+" "+(y+1)+" Z",col,ink,1.9);curve(c,"M "+(x-13)+" "+(y-2)+" Q "+(x+10)+" "+(y-1)+" "+(x+25)+" "+(y-2),"#98909b",1.3);curve(c,"M "+(x+1)+" "+(y-8)+" L "+(x+10)+" "+(y-6)+" M "+(x+4)+" "+(y-10)+" L "+(x+13)+" "+(y-7),"#c0b1aa",1);}
function drawHead(c,r,i,unused,action=0,guard=false,stun=false,victory=false){
 let [skin,mid,dark,light]=palettesSkin[i],hair=r.hair,beard=r.beard,heavy=r.build==="heavy",slim=r.build==="runner",fit=r.build==="fit",young=r.maturity==="young";
 // Coordinates are relative to the base of the neck; consistent 3/4 turn towards the opponent.
 c.save();c.scale(heavy?1.11:slim?.93:1,1);
 let jaw=heavy?"Q 23 -5 12 2 Q -6 7 -22 -6":"Q 22 -6 9 1 Q -5 3 -19 -7";
 let face="M -23 -36 Q -31 -47 -25 -64 Q -17 -79 2 -80 Q 21 -78 27 -63 L 26 -45 Q 33 -38 31 -33 L 26 -30 Q 28 -21 25 -17 "+jaw+" Q -29 -13 -29 -27 Q -37 -30 -34 -39 Q -30 -44 -24 -37 Z";
 path(c,face,skin,ink,1.8);
 path(c,"M -23 -64 Q -25 -49 -20 -39 L -14 -30 L -16 -18 Q -12 -8 9 1 Q -9 4 -22 -6 Q -29 -15 -29 -28 Q -35 -31 -34 -38 L -26 -39 Q -30 -53 -23 -64 Z",mid,null);
 path(c,"M -21 -68 Q -9 -78 8 -75 Q 17 -72 21 -65 L 10 -63 L -1 -66 L -13 -61 Z",light,null);
 path(c,"M 19 -55 L 25 -47 L 26 -39 L 31 -33 L 26 -30 L 18 -31 L 14 -34 L 20 -40 Z",mid,null);
 path(c,"M -9 -44 Q 0 -49 11 -44 L 15 -39 L 5 -37 L -8 -40 Z",mid,null);
 path(c,"M -13 -30 L -6 -34 L 3 -31 L 1 -26 L -10 -23 Z",light,null);
 path(c,"M -27 -36 Q -33 -37 -32 -31 L -28 -28",null,dark,1.0);curve(c,"M -27 -35 L -29 -31",ink,.8);
 // Distinct hair silhouette, individual locks and shaded sides.
 if(r.style==="bald"){
   curve(c,"M -21 -63 Q -9 -76 8 -75",light,2.2);curve(c,"M -17 -65 Q -4 -70 12 -67 M -12 -60 Q 1 -64 17 -60",mid,1);
 }else{
  let hd=r.style==="scruff"||i===7?
  "M -26 -34 L -31 -43 L -28 -52 L -34 -59 L -27 -63 L -30 -71 L -19 -72 L -18 -80 L -9 -77 L 0 -85 L 10 -80 L 18 -84 L 24 -75 L 33 -74 L 29 -66 L 34 -60 L 27 -52 L 22 -57 L 20 -65 L 8 -61 L 2 -69 L -8 -62 L -16 -66 L -21 -54 L -23 -39 Z":
  r.style==="fade"?
  "M -26 -38 Q -30 -48 -26 -62 Q -23 -74 -12 -77 Q 1 -82 15 -76 Q 26 -71 27 -61 L 23 -55 L 18 -65 L 7 -67 L -4 -63 L -16 -66 L -21 -55 L -23 -40 Z":
  i===2||i===4?
  "M -25 -38 L -30 -50 L -28 -62 L -33 -65 Q -27 -76 -16 -76 L -12 -84 L -3 -79 L 9 -86 L 17 -79 L 27 -80 L 33 -70 L 29 -57 L 23 -53 L 20 -65 L 11 -64 L 6 -71 L -3 -65 L -14 -68 L -21 -54 L -22 -39 Z":
  "M -26 -39 Q -33 -53 -27 -66 Q -25 -79 -10 -81 L -3 -85 L 3 -81 Q 18 -83 27 -72 L 29 -61 L 23 -53 L 20 -64 L 7 -67 L -2 -63 L -12 -68 L -20 -56 L -22 -40 Z";
  path(c,hd,hair,ink,1.5);
  path(c,"M -26 -59 Q -21 -74 -9 -76 L -15 -68 L -6 -71 L -12 -61 L -21 -52 L -23 -40 Z",i===5?"#7e6558":"#211d30",null);
  const warm=i===2||i===4?"#f7af5d":i===5?"#87756b":"#b58a61";
  for(let k=0;k<7;k++){let x=-21+k*6,yy=-70-Math.sin(k*.52)*5;curve(c,"M "+x+" "+(yy+5)+" Q "+(x+3)+" "+(yy-5)+" "+(x+9)+" "+yy+" L "+(x+12)+" "+(yy+3),warm+"b0",1.2);curve(c,"M "+(x+1)+" "+(yy+8)+" Q "+(x+6)+" "+(yy+2)+" "+(x+9)+" "+(yy+5),"#2e2031a0",.9)}
  if(i===5){path(c,"M -25 -55 Q -23 -62 -19 -62 L -20 -52 L -23 -41 L -26 -42 Z","#8c6c5b",null);for(let k=0;k<5;k++)curve(c,"M -25 "+(-48-k*2)+" L -22 "+(-49-k*2),"#d3a68a66",.65)}
 }
 // Eyes and expression: open brows for Jordan, controlled intensity for senior colleagues.
 let brow=stun?-2:action>0.25?1.3:young?-1:0;
 path(c,"M -15 "+(-51+brow)+" Q -6 "+(-55+brow)+" 1 "+(-51+brow)+" L 0 "+(-48+brow)+" Q -7 "+(-50+brow)+" -15 "+(-47+brow)+" Z",hair,null);
 path(c,"M 12 "+(-51+brow)+" Q 19 "+(-53+brow)+" 25 "+(-49+brow)+" L 24 "+(-46+brow)+" Q 18 "+(-49+brow)+" 12 "+(-47+brow)+" Z",hair,null);
 if(stun){curve(c,"M -14 -43 L 0 -43 M 12 -43 L 24 -43",ink,1.6)}
 else{
 path(c,"M -14 -44 Q -7 -49 0 -43 Q -7 -39 -14 -43 Z","#fff0d6",ink,.9);oval(c,-4,-43.7,2.5,2.8,i===2||i===4?"#49687b":"#554335");oval(c,-3.5,-43.5,1.25,1.7,ink);oval(c,-4.5,-44.8,.6,.7,"#fff");
 path(c,"M 12 -44 Q 18 -48 24 -43 Q 18 -40 12 -43 Z","#fff0d6",ink,.85);oval(c,21,-43.7,2,2.5,"#554335");oval(c,21.3,-43.5,1.1,1.5,ink);
 }
 curve(c,"M 10 -45 Q 13 -40 15 -35 L 23 -32 L 18 -30",dark,1.05);curve(c,"M 11 -36 L 16 -34",light,1.5);oval(c,22,-30.5,2.0,.8,dark);
 if(!young){curve(c,"M -13 -40 L -7 -38 M 17 -39 L 22 -38",mid,1);if(i===0||i===2||i===4){curve(c,"M -10 -58 Q 0 -61 12 -57 M -6 -62 Q 4 -64 13 -61",mid,.85)}}
 if(beard){
 let full=beard==="full",short=beard==="short"||beard==="trimmed",end=full?11:short?0:5;
 let d="M -24 -35 L -17 -28 L -10 -24 L -1 -26 L 5 -24 L 13 -27 L 20 -25 L 26 -33 L 28 -19 Q 25 -8 17 -2 L 9 "+end+" Q 0 "+(end+4)+" -10 "+(end-2)+" Q -23 -7 -26 -17 Z";
 path(c,d,hair,ink,1.5);path(c,"M -25 -29 L -16 -21 L -13 -8 L -8 "+(end-2)+" Q -20 -5 -26 -17 Z","#281d2c77",null);
 let hi=i===2||i===4?"#f5a657":"#b88a5b";
 for(let k=0;k<(short?11:19);k++){let xx=-21+k*44/(short?11:19),q=(xx/24)**2,yy=-18+q*2;curve(c,"M "+xx+" "+yy+" Q "+(xx-1)+" "+(yy+5)+" "+(xx*.76)+" "+(end-3-q*5),hi+"99",.85);}
 path(c,"M -5 -23 Q 1 -28 7 -25 Q 14 -29 21 -24 L 17 -20 L 8 -21 L 2 -20 Z",hair,null);
 }
 let mouthY=beard?-20:-18;
 if(action>.19||victory){path(c,"M -3 "+(mouthY-2)+" Q 9 "+(mouthY-5)+" 21 "+(mouthY-1)+" L 18 "+(mouthY+5+action*4)+" Q 9 "+(mouthY+10+action*2)+" 1 "+(mouthY+3)+" Z","#50232d",ink,.9);path(c,"M 0 "+(mouthY-1)+" Q 10 "+(mouthY-3)+" 19 "+mouthY+" L 18 "+(mouthY+2)+" L 2 "+(mouthY+2)+" Z","#fff0d2",null);}
 else if(young&&i===6){path(c,"M -2 -20 Q 10 -15 21 -20 Q 15 -10 5 -13 Z","#fff0d4",ink,.85);curve(c,"M -2 -15 Q 4 -10 11 -11",mid,1);}
 else curve(c,"M -2 "+mouthY+" Q 8 "+(mouthY-2)+" 20 "+(mouthY-1),beard?"#251b29":"#8b4945",1.4);
 if(!beard){curve(c,"M 5 -10 Q 12 -7 18 -11",mid,1.1);path(c,"M 9 -5 L 19 -8 L 13 -3 Z",light,null)}
 // Subtle hatch strokes and warm edge light, used at the same scale throughout.
 for(let k=0;k<4;k++)curve(c,"M "+(-18+k*2)+" "+(-27+k*1.2)+" L "+(-15+k*2)+" "+(-23+k*1.2),dark+"55",.6);
 curve(c,"M -22 -66 Q -27 -54 -24 -44",light+"90",1.3);
 c.restore();
}
function drawFighter(c,r,x,y,scale,face,f,t,portrait=false){
 let i=E.roster.indexOf(r);
 let [skin,shirt,sh,deep,pants,plight,shoeCol,fit]=palettes[i],heavy=r.build==="heavy",athletic=r.build==="athletic",slim=r.build==="runner",compact=r.build==="fit",b=r.body,arm=heavy?1.11:athletic?1.24:slim?.87:1;
 let action=f?.action,move=action?.move,m=action?E.moves[move]:null,p=action?Math.max(0,Math.min(1,action.t/(m.wind+m.recover))):0;
 let charge=action?Math.min(1,action.t/m.wind):0,stroke=action?(action.hit?Math.max(0,1-(action.t-m.wind)/m.recover):Math.pow(charge,1.65)):0;
 let block=!!f?.block,dash=f?.dash>0,stun=f?.stun>0,walk=Math.min(1,Math.abs(f?.walk||0)),phase=(f?.stride||0)*.92,breath=Math.sin(t*4)*1.4;
 let lean=stun?-.19:dash?.16:move==="heavy"?.115*stroke:.055*stroke,bob=block?(f.guardTime>0?5:9):dash?5:walk?Math.abs(Math.sin(phase))*3:breath;let ready=f?.victory,wind=action&&!action.hit?Math.sin(charge*Math.PI)*8:0;
 c.save();c.translate(x,y);c.scale(face*scale,scale*(r.height||1));
 // Stable floor anchor and tapered, articulated legs. Each pose uses the same anatomy.
 let hipY=-112+bob,shoulderY=-209+bob,waist=heavy?33*b:athletic?26*b:slim?25*b:29*b,shoulder=heavy?40*b:athletic?43*b:compact?40*b:37*b;
 if(!portrait){let feet=[];for(let side of [-1,1]){let q=phase+(side===1?0:Math.PI),step=walk*Math.sin(q)*21,raise=walk*Math.max(0,Math.cos(q))*8;let footX=side*(24+7*b)+step+(dash?side*17:0)+(side===1?stroke*6:0);let hip=[side*waist*.47,hipY],knee=[side*waist*.59+step*.62+(side===1?4:-2),-59-raise*.5+bob*.3],foot=[footX,-11-raise];feet.push(foot);limb(c,hip,knee,heavy?17*b:14*b,heavy?13*b:11*b,pants,deep,plight);limb(c,knee,foot,heavy?12*b:10.5*b,8.5*b,pants,deep,plight);line(c,[[knee[0]-5,knee[1]-4],[knee[0]+5,knee[1]+1],[knee[0]-3,knee[1]+5]],deep,1.5);shoe(c,foot[0],foot[1]+10,shoeCol);}}
 c.save();c.translate(stun?-8:dash?6:stroke*10-wind*.45,0);c.rotate(lean);
 // Back shoulder, rear arm and elbow, then sculpted torso.
 let long=fit==="hoodie"||fit==="suit"||fit==="blazer"||fit==="knit",rearS=[-shoulder*.72,shoulderY+11],rearE=[-shoulder*.98-(block?1:0),-166+bob-(block?15:stroke*9)],rearH=[-shoulder*.28+(block?13:0),-175+bob-(block?42:stroke*18)];if(ready){rearE=[-shoulder*1.05,shoulderY+12];rearH=[-shoulder*.70,shoulderY-27];}
 limb(c,rearS,rearE,13*arm,10*arm,sh,deep,shirt);limb(c,rearE,rearH,9.5*arm,6.5*arm,long?sh:skin,long?deep:"#a35e4c",long?shirt:"#ffd7a3",long);hand(c,...rearH,Math.atan2(rearH[1]-rearE[1],rearH[0]-rearE[0]),skin,"#a35e4c",block);
 let y0=shoulderY,y1=hipY,neck=heavy?17:14;path(c,"M -14 "+(y0-26)+" Q -18 "+(y0-14)+" -19 "+(y0+4)+" L 1 "+(y0+16)+" L 18 "+(y0+1)+" L 14 "+(y0-28)+" Z",skin,ink,1.8);path(c,"M -14 "+(y0-25)+" L 11 "+(y0-16)+" L 5 "+(y0+9)+" L -15 "+(y0+2)+" Z","#ae6352",null);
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
 if(stun){frontE[0]+=15;frontH[0]-=16;frontH[1]+=20}if(ready){frontE=[shoulder*.97,y0+8];frontH=[shoulder*.55,y0-39]}
 limb(c,frontS,frontE,15*arm,11*arm,shirt,sh,"#eee2d866");limb(c,frontE,frontH,10.5*arm,7*arm,long?shirt:skin,long?sh:"#b36851",long?"#b8a9b8":"#ffe1ad",true);
 if(fit==="rolled"){line(c,[[frontE[0]-7,frontE[1]-3],[frontE[0]+5,frontE[1]+4]],"#f3e6d7",3)}
 hand(c,...frontH,Math.atan2(frontH[1]-frontE[1],frontH[0]-frontE[0]),skin,"#a65d4d",block||stroke>.25);
 // Face, hair and clothing share the same ink, palette and drawing space.
 c.save();c.translate(4,y0-19);c.rotate(stun?-.15:move==="special"?-.08*stroke:stroke*.045);
 drawHead(c,r,i,skin,stroke,block,stun,ready);
 c.restore();
 // Thin rim light and small folds, kept deliberately flat and inked.
 line(c,[[-shoulder*.93,y0+16],[-shoulder*.65,y0+5],[-neck,y0-7]],"#f8cd9b99",1.7);line(c,[[shoulder*.87,y0+18],[shoulder*.78,y0+32]],"#ffe0b177",1.5);
 c.restore();c.restore();return true;
}

// Discrete arcade keyframes are generated from the very same drawing, not pasted parts.
// Cache only the two recently active character banks to stay within mobile memory budgets.
const poses={idle:4,walk:6,quick:5,heavy:6,special:6,guard:2,dash:3,stun:3,victory:4},banks=new Map(),portraits=[];
const LWIDTH=304,LHEIGHT=384,RASTER=1.25,ANCHORX=136,ANCHORY=354;
function state(kind,k,n){let q=k/Math.max(1,n-1),f={walk:0,stride:0,stun:0,block:false,dash:0};
 if(kind==="walk"){f.walk=1;f.stride=k/n*Math.PI*2/.92;}
 if(kind==="guard"){f.block=true;f.guardTime=k===0?.1:0;}
 if(kind==="dash"){f.dash=.16*(1-q)+.001;f.walk=1;f.stride=q*5;}
 if(kind==="stun"){f.stun=.35*(1-q)+.001;}
 if(kind==="victory"){f.victory=true;}
 if(["quick","heavy","special"].includes(kind)){let m=E.moves[kind];let times=Array.from({length:n},(_,j)=>j===0?0:j===Math.floor(n/2)?m.wind:j<Math.floor(n/2)?m.wind*j/Math.floor(n/2):m.wind+m.recover*(j-Math.floor(n/2))/(n-1-Math.floor(n/2)));let tt=times[k];f.action={move:kind,t:tt,hit:tt>=m.wind};}
 return f;}
function frame(r,kind,k){let id=E.roster.indexOf(r);let bank=banks.get(id);if(!bank){bank=new Map();banks.set(id,bank);if(banks.size>3)banks.delete(banks.keys().next().value)}else{banks.delete(id);banks.set(id,bank)}let key=kind+":"+k;if(bank.has(key))return bank.get(key);
 let im=canvas(LWIDTH*RASTER,LHEIGHT*RASTER),c=im.getContext("2d");c.scale(RASTER,RASTER);drawFighter(c,r,ANCHORX,ANCHORY,1,1,state(kind,k,poses[kind]),k*.11,false);bank.set(key,im);return im;}
function selectFrame(f,t){let kind=f?.victory?"victory":f?.stun>0?"stun":f?.dash>0?"dash":f?.block?"guard":f?.action?f.action.move:Math.abs(f?.walk||0)>.12?"walk":"idle";let n=poses[kind],q=0;
 if(kind==="walk")q=((f.stride||0)*.92/(Math.PI*2))%1;
 else if(kind==="idle"||kind==="victory")q=(t*(kind==="victory"?2:1.8))%1;
 else if(kind==="guard")q=f.guardTime>0?0:.75;
 else if(kind==="dash")q=1-(f.dash||0)/.16;
 else if(kind==="stun")q=1-(f.stun||0)/.35;
 else{let a=f.action,m=E.moves[kind],half=Math.floor(n/2);let k=a.t<m.wind?Math.floor(a.t/m.wind*half):half+Math.floor((a.t-m.wind)/m.recover*(n-half));return {kind,k:Math.max(0,Math.min(n-1,k))};}
 return {kind,k:Math.max(0,Math.min(n-1,Math.floor(q*n)))};}
function person(c,r,x,y,scale,face,f,t){const {kind,k}=selectFrame(f,t),im=frame(r,kind,k);c.save();c.translate(x,y);c.scale(scale*face,scale);c.drawImage(im,-ANCHORX,-ANCHORY,LWIDTH,LHEIGHT);c.restore();return true;}
function portrait(c,r,w,h,face=1){let id=E.roster.indexOf(r);c.clearRect(0,0,w,h);let bg=grad(c,0,0,w,h,"#234f94","#101a45");c.fillStyle=bg;c.fillRect(0,0,w,h);c.save();c.globalAlpha=.20;poly(c,[[0,h*.56],[w*.75,0],[w,0],[w*.25,h],[0,h]],"#79a6e8",null);c.restore();for(let j=-h;j<w;j+=12)line(c,[[j,h],[j+h,0]],"#8ebcf317",.7);
 c.save();c.translate(face===1?w*.48:w*.52,0);let rh=r.height||1,sc=h/(125*rh);c.scale(face*sc,sc);drawFighter(c,r,0,320*rh,1,1,{walk:0,stride:0,block:false},.3,true);c.restore();
 let shade=grad(c,0,h*.78,0,h,"#111a4000","#111a4088");c.fillStyle=shade;c.fillRect(0,h*.78,w,h*.22);return true;}
for(let i=0;i<E.roster.length;i++){let p=canvas(480,460);portrait(p.getContext("2d"),E.roster[i],p.width,p.height);portraits.push(p);}
function verify(){let result=[];for(let r of E.roster){for(let [kind,n] of Object.entries(poses)){let seen=new Set();for(let k=0;k<n;k++){let im=frame(r,kind,k);let data=im.getContext("2d").getImageData(0,0,im.width,im.height).data,count=0,minX=im.width,minY=im.height,maxX=0,maxY=0;for(let y=0;y<im.height;y++)for(let x=0;x<im.width;x++){let a=data[(y*im.width+x)*4+3];if(a>32){count++;minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y)}}if(count<2000||minX<1||minY<1||maxX>=im.width-1||maxY>=im.height-1)throw Error(r.name+" "+kind+" frame "+k+" bounds "+[minX,minY,maxX,maxY]);seen.add(im.toDataURL());}result.push({name:r.name,kind,frames:n,unique:seen.size});}}return result;}
return {person,portrait,portraits,poses,frame,selectFrame,verify,accents:["#efbf80","#bd96df","#eb936c","#88add9","#f8ae68","#e5c475","#83c8f4","#bda4e3"],ready:Promise.resolve(),source:"unified-vector-2d"};
})();