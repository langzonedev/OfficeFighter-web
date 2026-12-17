/* Original illustrated fighters and late-shift office arena. No third-party assets. */
const Art=(()=>{
const ink="#161522",styles=[
["#f6be62","#e5e0c8","#8b9aa2","#35424c","shirt"],["#a1e6ac","#72917c","#354c47","#404149","flannel"],["#f391a7","#b94a6a","#602c4c","#372941","blazer"],["#ff794c","#dd523d","#782b32","#324959","polo"],["#c5a5ff","#b4a2d4","#66547d","#413952","knit"],["#74d8ff","#467d9a","#263f58","#454a53","polo"],["#edc16e","#4f5551","#292f32","#343239","suit"]];
function shape(c,d,fill,stroke=ink,w=2.1){let p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.lineJoin="round";c.lineCap="round";c.stroke(p)}}
function ln(c,d,stroke,w=2){shape(c,d,null,stroke,w)}
function el(c,x,y,rx,ry,fill,stroke=null){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();if(stroke){c.lineWidth=2;c.strokeStyle=stroke;c.stroke()}}
function gr(c,x,y,x2,y2,a,b){let g=c.createLinearGradient(x,y,x2,y2);g.addColorStop(0,a);g.addColorStop(1,b);return g}
function rect(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function limb(c,pts,base,shadow,width){let d="M "+pts.map(p=>p.join(" ")).join(" L ");ln(c,d,ink,width+5);ln(c,d,shadow,width);ln(c,d,base,width*.65)}
function hand(c,x,y,angle,skin,shadow,open){c.save();c.translate(x,y);c.rotate(angle);shape(c,open?"M -8 -8 L 1 -11 L 6 -20 Q 10 -22 11 -17 L 9 -8 L 17 -19 Q 22 -20 20 -14 L 14 -5 L 24 -13 Q 28 -11 24 -7 L 18 -1 L 25 -5 Q 29 -3 24 2 L 12 11 Q 3 13 -7 7 Z":"M -8 -7 Q 0 -13 8 -10 L 14 -5 Q 18 -1 12 6 L 6 10 L -7 7 Z",skin);ln(c,open?"M 1 -3 Q 8 0 8 6":"M 3 -7 L 11 -4 M 3 -2 L 13 0",shadow,1.4);c.restore()}
function person(c,r,x,y,scale,face,f,t,portrait=false){
 let i=E.roster.indexOf(r),[accent,cloth,sh,pants,fit]=styles[i],b=r.body,skin=r.skin,ss=["#a96650","#9f6351","#774434","#a96b55","#aa725b","#b27b60","#99654c"][i],h=r.hair,a=f?.action,m=a?E.moves[a.move]:null,gesture=a?Math.sin(Math.min(1,a.t/m.wind)*Math.PI/2)*(a.hit?Math.max(0,1-(a.t-m.wind)/m.recover):1):0,block=f?.block,walk=f?.walk?Math.sin(t*12)*15:0,bob=portrait?0:Math.sin(t*4)*1.8,heavy=r.build==="heavy",athletic=r.build==="athletic",slim=r.build==="slim",upper=athletic?1.16:heavy?1.08:slim?.93:1,waist=heavy?1.18:athletic?.82:slim?.83:1,arm=athletic?1.23:heavy?1.12:slim?.85:1; 
 c.save();c.translate(x,y);c.scale(scale*face,scale*(portrait?1:(r.height||1)));if(!portrait)el(c,0,2,48*b,8,"#10121b70");c.translate(f?.stun?-9:gesture*9,bob);c.rotate(f?.stun?-.055:gesture*.035);
 if(!portrait){for(let side of [-1,1]){let k=side*walk,hip=side*17*b,foot=side*22*b+k;shape(c,"M "+(hip-15)+" -109 L "+(hip+16)+" -108 L "+(foot+14)+" -54 L "+(foot+10)+" -10 L "+(foot-12)+" -9 L "+(foot-16)+" -54 Z",pants);shape(c,"M "+hip+" -104 L "+(foot+9)+" -55 L "+(foot+8)+" -14 L "+(foot-1)+" -14 L "+(foot-3)+" -53 Z","#20253677",null);ln(c,"M "+(hip-8)+" -91 L "+(foot-9)+" -54 L "+(foot-5)+" -37","#b9c7cd35",2);shape(c,"M "+(foot-12)+" -13 L "+(foot+10)+" -13 L "+(foot+23)+" -4 Q "+(foot+27)+" 1 "+(foot+18)+" 2 L "+(foot-16)+" 2 Z",i===3?"#e5ded1":"#292630");ln(c,"M "+(foot-13)+" 0 L "+(foot+21)+" 0",i===3?"#8c9b9b":"#757078",2)}}
 // Back arm, broad torso, individually cut garments.
 let back=[[-35*b*upper,-181],[-49*b*upper,-148+(block?-13:0)],[-24*b+(block?20:0),-157-(block?27:0)]];
 limb(c,back.slice(0,2),cloth,sh,25*arm);limb(c,back.slice(1),fit==="suit"||fit==="blazer"||fit==="knit"?cloth:skin,fit==="suit"||fit==="blazer"||fit==="knit"?sh:ss,16*arm);hand(c,...back[2],-.8,skin,ss,!!block);
 if(i===2)shape(c,"M -26 -249 Q -42 -238 -37 -209 L -45 -173 Q -23 -164 -13 -190 L 27 -179 Q 38 -193 33 -236 Q 26 -259 0 -261 Z",h);
 c.save();c.scale(b,1);
 shape(c,"M -15 -207 Q "+(-33*upper)+" -201 "+(-44*upper)+" -189 L "+(-49*upper)+" -167 L "+(-35*upper)+" -148 Q "+(-39*waist)+" -124 "+(-31*waist)+" -105 Q 0 "+(heavy?-91:-98)+" "+(33*waist)+" -105 L "+(38*waist)+" -149 L "+(49*upper)+" -171 Q "+(48*upper)+" -191 "+(32*upper)+" -199 L 15 -207 Z",gr(c,-50,-203,48,-103,cloth,sh));
 if(heavy){shape(c,"M -30 -153 Q 0 -142 31 -154 Q 37 -129 31 -113 Q 0 -101 -32 -113 Z","#ffffff13",null);ln(c,"M -26 -118 Q 0 -110 27 -119",sh,2.1)}
 if(athletic){shape(c,"M -48 -186 Q -31 -199 -15 -194 L -9 -179 Q -30 -164 -46 -177 Z","#ffffff32",null);shape(c,"M 14 -195 Q 35 -197 48 -180 L 30 -166 L 9 -180 Z","#ffffff24",null);ln(c,"M -31 -161 Q -15 -170 -2 -159 M 4 -159 Q 18 -169 32 -159",sh,2.2)}
 shape(c,"M -42 -186 L -29 -170 L -23 -144 L -29 -115 L -17 -103 L -33 -105 Q -39 -128 -35 -148 L -49 -167 Z",sh,null);
 shape(c,"M 20 -199 L 37 -189 L 43 -175 L 29 -158 L 18 -166 L 26 -185 Z","#ffffff23",null);
 ln(c,"M -31 -147 L -12 -137 L -28 -130 M 27 -150 L 11 -138 L 28 -127 M -20 -112 Q 0 -117 21 -111",sh,3);
 if(fit==="suit"||fit==="blazer"){shape(c,"M -15 -203 L 0 -185 L 16 -203 L 13 -111 L -13 -111 Z","#e7d9c7");shape(c,"M -17 -203 L -30 -191 L -19 -177 L -26 -169 L -7 -134 L -10 -185 Z",cloth);shape(c,"M 16 -203 L 31 -191 L 19 -178 L 26 -168 L 8 -134 L 12 -185 Z",cloth);if(fit==="suit")shape(c,"M -5 -187 L 5 -187 L 7 -181 L 3 -148 L -3 -141 L -7 -148 L -3 -181 Z","#d29c50");else{ln(c,"M -8 -187 L 0 -177 L 8 -187","#4c334b",2);el(c,1,-124,2,2,accent)}}
 else if(fit==="knit"){shape(c,"M -17 -204 L 0 -181 L 17 -204 L 23 -197 L 0 -169 L -23 -197 Z","#e8deef",null);for(let j=0;j<5;j++)ln(c,"M "+(-25+j*12)+" -118 L "+(-25+j*12)+" -107",sh,2)}
 else {shape(c,"M -17 -205 L 0 -187 L -11 -177 L -25 -195 Z",fit==="polo"?"#f8a67e":"#e8e3cf");shape(c,"M 17 -205 L 0 -187 L 11 -177 L 25 -195 Z",fit==="polo"?"#f8a67e":"#e8e3cf");ln(c,"M 0 -187 L 0 "+(fit==="polo"?-168:-105),sh,2);if(fit==="shirt"){shape(c,"M -5 -185 L 5 -185 L 7 -180 L 4 -146 L 0 -138 L -5 -146 L -6 -180 Z","#7b4247");rect(c,15,-163,17,11,"#acb3af");ln(c,"M 16 -164 L 30 -164","#f4e9d0",1.5)}if(fit==="flannel"){c.save();let p=new Path2D("M -32 -193 L 32 -193 L 36 -151 L 30 -105 L -31 -105 L -35 -151 Z");c.clip(p);for(let j=-30;j<40;j+=12)ln(c,"M "+j+" -203 L "+j+" -101","#d9e0b438",4);for(let j=-190;j<-100;j+=13)ln(c,"M -42 "+j+" L 42 "+j,"#1f383d77",4);c.restore()}if(fit==="polo"){shape(c,"M 16 -173 L 29 -173 L 29 -164 L 16 -164 Z","#f4b765",null);ln(c,"M 18 -170 L 27 -170","#742b35",1.5)}}
 if(fit!=="knit"){ln(c,"M -31 -105 Q 0 -100 33 -105","#242331",6);rect(c,-5,-108,10,6,"#b8ac91")}
 c.restore();
 // Front arm gestures: pointed rebuttal, open-handed argument or guard.
 let shoulder=[35*b*upper,-181],elbow=[46*b*upper+gesture*12,-147-(block?19:gesture*10)],handpos=[30*b+gesture*(a?.move==="special"?57:39)+(block?4:0),-164-(block?31:gesture*17)];
 limb(c,[shoulder,elbow],cloth,sh,27*arm);let long=fit==="suit"||fit==="blazer"||fit==="knit";limb(c,[elbow,handpos],long?cloth:skin,long?sh:ss,17*arm);if(athletic&&!long){ln(c,"M "+(elbow[0]-3)+" "+(elbow[1]+4)+" Q "+(elbow[0]-13)+" "+(elbow[1]-12)+" "+(handpos[0]+4)+" "+(handpos[1]+3),"#ffe0bd66",2)}if(long)ln(c,"M "+(handpos[0]-5)+" "+(handpos[1]+6)+" L "+(handpos[0]+5)+" "+(handpos[1]-7),"#eee3d7",3);
 hand(c,...handpos,Math.atan2(handpos[1]-elbow[1],handpos[0]-elbow[0]),skin,ss,!!(gesture>.35||block));
 // Sculpted three-quarter head, asymmetric jaw and individually drawn hair.
 c.save();c.translate(3,-205);c.scale(heavy?1.12:slim?.90:1,1);
 shape(c,"M -12 -8 L -16 19 Q 0 30 16 18 L 14 -8 Z",ss);
 shape(c,"M -25 -29 Q -35 -33 -32 -20 Q -31 -12 -23 -12 L -21 -3 Q -13 12 3 12 Q 17 10 27 -2 L 29 -17 Q 34 -31 26 -48 Q 20 -61 0 -62 Q -22 -62 -27 -43 Z",skin);
 shape(c,"M -25 -39 L -15 -41 L -13 -25 L -5 -16 L -12 -8 L 0 9 Q -15 5 -21 -4 L -25 -17 L -29 -25 Z",ss,null);
 shape(c,"M -11 -55 Q 7 -62 21 -49 L 23 -42 L 8 -46 L -5 -43 L -14 -49 Z","#ffe4bd40",null);
 shape(c,"M 13 -29 L 23 -25 L 25 -19 L 32 -15 L 27 -11 L 18 -12 L 15 -5 L 8 -8 L 12 -17 Z",ss,null);
 if(i===0){ln(c,"M -23 -46 Q -17 -58 -2 -58","#ffe7bc99",3);ln(c,"M -12 -41 Q 1 -45 14 -41 M -9 -36 L 11 -36",ss,1.2)}
 else if(i===1){shape(c,"M -26 -25 L -32 -42 L -27 -47 L -33 -53 L -20 -54 L -21 -62 L -7 -58 L 0 -66 L 9 -59 L 19 -65 L 24 -55 L 34 -53 L 29 -46 L 35 -39 L 25 -32 L 20 -43 L 9 -41 L 1 -49 L -8 -39 L -17 -44 L -20 -26 Z",h);ln(c,"M -24 -51 L -8 -54 L -14 -44 M 0 -58 L 8 -49 L 18 -57 M 22 -48 L 28 -43","#b09b795d",2)}
 else if(i===2){shape(c,"M -27 -21 Q -36 -42 -22 -55 Q -3 -69 22 -55 Q 33 -47 31 -31 Q 15 -35 3 -47 Q -9 -32 -23 -24 L -25 -12 Z",h);ln(c,"M -25 -38 Q -15 -57 3 -53 Q 17 -43 27 -40",i===4?"#e6b36a":"#645364",3);ln(c,"M -26 -31 Q -9 -39 0 -51",i===4?"#d59952":"#52434f",2)}
 else if(i===6){shape(c,"M -27 -24 L -29 -39 Q -26 -58 -9 -61 Q 14 -65 29 -50 L 30 -30 L 23 -36 L 20 -46 Q 5 -48 -7 -43 L -19 -49 L -23 -26 Z",h);ln(c,"M -22 -49 Q -9 -58 13 -55 M -18 -44 Q -6 -51 17 -50","#a9a39977",2);ln(c,"M 20 -52 L 15 -44","#cfb8a966",1.7)}
 else if(i===5){shape(c,"M -26 -25 L -31 -39 L -28 -51 Q -20 -63 -4 -62 L 3 -67 L 9 -62 L 19 -64 L 30 -49 L 28 -30 L 20 -38 L 20 -48 L 6 -50 L -7 -44 L -17 -49 L -22 -25 Z",h);ln(c,"M -23 -50 Q -7 -61 12 -56 M -17 -44 L -2 -53 L 19 -52","#f2b46c99",2.5)}
 else{shape(c,i===4?"M -26 -23 L -30 -41 Q -29 -58 -10 -62 L 10 -64 Q 27 -61 32 -48 L 29 -31 L 20 -43 L 7 -48 L -7 -42 L -19 -44 L -22 -24 Z":i===3?"M -25 -22 L -30 -36 Q -33 -57 -9 -62 Q 17 -69 29 -48 L 31 -31 L 23 -36 L 19 -45 Q -5 -40 -20 -45 L -22 -24 Z":"M -27 -23 L -30 -42 Q -27 -60 -9 -62 L 11 -64 Q 31 -60 33 -42 L 25 -32 L 22 -45 L 6 -47 L -9 -40 L -19 -45 L -22 -25 Z",h);ln(c,"M -22 -50 Q -3 -60 18 -51",i===3?"#f0a669aa":i===4?"#85716588":"#a8a1a455",3)}
 if(i<2){shape(c,i===0?"M -24 -21 L -14 -9 L -6 -15 L 1 -10 L 9 -15 L 20 -12 L 27 -23 L 30 -3 Q 27 15 13 23 L 3 30 L -9 25 L -21 18 Q -30 4 -24 -21 Z":"M -25 -20 L -17 -10 L -10 -13 L -4 -8 L 4 -14 L 13 -9 L 23 -20 L 28 -4 L 22 8 L 15 9 L 11 14 L 2 12 L -5 16 L -14 10 L -20 12 L -26 1 Z",h);for(let k=0;k<11;k++){let bx=-21+k*4;ln(c,"M "+bx+" "+(-5+(k%3)*3)+" Q "+(bx+1)+" "+(i===0?11:4)+" "+(bx*.78)+" "+(i===0?19:8),"#d0af8460",1.3)}}
 if(r.beard==="ginger"){shape(c,"M -24 -22 L -17 -10 L -9 -10 L -1 -14 L 6 -10 L 15 -12 L 24 -22 L 27 -5 Q 25 8 15 15 L 4 19 L -10 15 L -21 7 Z",h);for(let j=0;j<8;j++){let bx=-18+j*5;ln(c,"M "+bx+" -3 Q "+(bx+1)+" 4 "+(bx*.75)+" 11","#ebaa68aa",1.4)}}
 if(r.beard==="trimmed"){shape(c,"M -24 -22 L -20 -10 Q -14 -5 -6 -8 L 1 -12 L 9 -10 L 18 -8 L 24 -20 L 26 -7 Q 21 8 8 12 Q -8 13 -19 4 L -24 -7 Z",h);ln(c,"M -19 -8 Q -11 -2 -6 -5 L 1 -9 M 10 -8 L 19 -6 Q 23 -9 24 -16","#9f856a99",1.3);ln(c,"M -15 5 Q 1 13 14 7","#b28a7055",1.2)}
 // Subtle age cues, not exaggerated wrinkles.
 if(r.maturity==="mature"){ln(c,"M -14 -39 Q -2 -41 12 -39 M -18 -35 L -8 -36 M 20 -19 L 24 -17 M -19 -18 L -15 -17",ss+"88",1);if(i===6)ln(c,"M -25 -34 L -23 -43 M 25 -35 L 26 -42","#aaa69b88",2)}
 if(r.maturity==="young"){shape(c,"M -17 -37 Q -10 -40 -4 -36 L -13 -33 Z","#ffe3c833",null)}
 // angled eyes, brows, nose, expression and glasses
 shape(c,"M -18 -31 L -6 -34 L -3 -30 L -16 -27 Z",h,null);shape(c,"M 8 -34 L 22 -31 L 23 -27 L 9 -29 Z",h,null);
 shape(c,"M -17 -25 Q -10 -29 -4 -24 Q -10 -20 -17 -23 Z","#fff0dc",ink,1);shape(c,"M 9 -25 Q 15 -28 21 -23 Q 16 -20 9 -22 Z","#fff0dc",ink,1);el(c,-7,-24,2.3,2.8,"#24232d");el(c,18,-23,2.3,2.8,"#24232d");ln(c,"M 5 -25 L 9 -17 L 15 -15 L 9 -12",ss,1.5);
 if(gesture>.17){shape(c,"M -3 -6 Q 7 -11 19 -5 L 16 3 Q 6 8 -2 2 Z","#351e25",ink,1);shape(c,"M -1 -6 Q 8 -9 17 -5 L 16 -2 L 0 -2 Z","#fff1dc",null)}else ln(c,"M -2 -3 Q 8 -7 17 -3",r.beard?"#271b1a":"#753e40",2);
 if(i===2){shape(c,"M -21 -31 L -2 -32 L -2 -20 L -19 -20 Z",null,"#302738",2);shape(c,"M 7 -32 L 25 -30 L 24 -20 L 7 -20 Z",null,"#302738",2);ln(c,"M -2 -27 L 7 -27","#302738",2);ln(c,"M -18 -29 L -8 -29 M 10 -29 L 19 -28","#ffffff77",1)}
 if(i===2)el(c,-25,-10,3,4,accent,ink);
 c.restore(); // face
 // hand-painted rim highlights
 ln(c,"M "+(-40*b)+" -189 Q "+(-28*b)+" -199 "+(-16*b)+" -202",accent+"aa",2);ln(c,"M "+(36*b)+" -178 L "+(43*b)+" -163","#f9dbb366",2);c.restore();
}
function portrait(c,r,w,h,face=1){let i=E.roster.indexOf(r),a=styles[i][0];rect(c,0,0,w,h,gr(c,0,0,w,h,"#2a263c","#111423"));shape(c,"M 0 "+h*.72+" L "+w*.75+" 0 L "+w+" 0 L "+w*.2+" "+h+" Z",a+"32",null);for(let j=-h;j<w;j+=18)ln(c,"M "+j+" "+h+" L "+(j+h)+" 0",a+"17",1);el(c,w*.5,h*.37,w*.32,h*.29,a+"24");c.save();c.beginPath();c.rect(0,0,w,h);c.clip();let sc=h/174;person(c,r,w*.49,h+105*sc,sc,face,null,0,true);c.restore();rect(c,0,h-23,w,23,gr(c,0,h-23,0,h,"#14132300","#141323e0"))}
let bg=null;
function stage(c,t){
 if(!bg){bg=document.createElement("canvas");bg.width=960;bg.height=540;let b=bg.getContext("2d");
 rect(b,0,0,960,540,gr(b,0,0,0,540,"#222c48","#4c4957"));
 // ceiling perspective, warm strip lights
 shape(b,"M 0 0 H 960 L 845 103 H 115 Z","#35364a",null);for(let x=-160;x<1150;x+=160)ln(b,"M "+x+" 0 L "+(480+(x-480)*.76)+" 103","#202234",2);for(let y of [30,67,101])ln(b,"M 0 "+y+" H 960","#55546b",1);
 for(let x of [125,407,689]){shape(b,"M "+x+" 20 H "+(x+150)+" L "+(x+135)+" 43 H "+(x+15)+" Z","#f3dcb0","#716a77",2);rect(b,x+16,44,118,3,"#ffb57166")}
 // sunset city, layered silhouettes
 rect(b,20,104,920,220,gr(b,0,104,0,324,"#394b71","#ec967a"));
 for(let layer=0;layer<2;layer++){for(let j=0;j<25;j++){let x=j*41-8+layer*9,hh=36+(j*73%104)+layer*16,y=324-hh;rect(b,x,y,36+layer*2,hh,layer?"#39435a":"#666780");if(layer)for(let k=0;k<3;k++)for(let l=0;l<Math.floor(hh/12);l++)if((j+k*3+l*5)%4===0)rect(b,x+6+k*10,y+5+l*12,3,4,"#e8b87896")}}
 for(let x=20;x<940;x+=153){rect(b,x,100,7,224,"#252c41");ln(b,"M "+(x+12)+" 112 L "+(x+128)+" 218","#e9c8ba1e",4)}
 rect(b,0,100,960,8,"#222938");rect(b,0,320,960,26,"#3b3e53");rect(b,0,346,960,194,gr(b,0,346,0,540,"#777582","#37394c"));for(let x=-550;x<1600;x+=115)ln(b,"M "+(480+(x-480)*.4)+" 347 L "+x+" 540","#ded3c31b",1);for(let y of [359,380,411,454,515])ln(b,"M 0 "+y+" H 960","#24263855",1.5);
 // middle distance glass meeting room and wood-and-metal cubicles
 shape(b,"M 321 110 H 638 V 331 H 321 Z","#64788949","#272b3c",6);rect(b,480,112,5,218,"#2c3546");rect(b,332,195,294,22,"#e3d5bd33");rect(b,463,244,5,22,"#d9b58d");rect(b,490,244,5,22,"#d9b58d");
 rect(b,394,130,173,37,"#292939");b.fillStyle="#f1ce9b";b.font="bold 15px system-ui";b.textAlign="center";b.fillText("MEETING ROOM 02",480,146);b.font="9px system-ui";b.fillText("BOOKED UNTIL FURTHER NOTICE",480,159);
 function desk(x,y,w){shape(b,"M "+x+" "+(y-58)+" L "+(x+w)+" "+(y-58)+" L "+(x+w)+" "+y+" L "+x+" "+y+" Z","#535d70","#293044",2);rect(b,x+4,y-54,w-8,3,"#98a6ac");shape(b,"M "+(x-13)+" "+y+" L "+(x+w+12)+" "+y+" L "+(x+w+22)+" "+(y+12)+" L "+(x-20)+" "+(y+12)+" Z","#b49d87","#423746",2);rect(b,x-17,y+12,w+37,6,"#6b5052");rect(b,x+3,y+18,8,58,"#303446");rect(b,x+w-8,y+18,8,58,"#303446");rect(b,x+22,y-44,63,37,"#202a3a");rect(b,x+27,y-40,53,28,gr(b,x,y-40,x,y-12,"#5d849d","#2c4258"));for(let j=0;j<4;j++)rect(b,x+32,y-35+j*5,23+j*4,2,"#bdd9e15e");rect(b,x+49,y-7,6,7,"#202a3a");rect(b,x+39,y,26,3,"#252c37");rect(b,x+w-22,y-15,10,14,"#e3cfb5");el(b,x+w-17,y-15,5,2,"#705046");}
 desk(30,307,139);desk(184,322,124);desk(653,322,124);desk(791,307,139);
 // plants, cooler, floor markings
 for(let x of [12,947]){rect(b,x-10,313,20,45,"#4e464a");for(let j=0;j<5;j++){let dx=(j-2)*11;ln(b,"M "+x+" 324 Q "+(x+dx)+" 285 "+(x+dx*1.3)+" "+(261+j%2*15),"#638b74",5)}}
 rect(b,610,280,30,70,"#beb7b2");el(b,625,269,16,22,"#729aaf","#3e5467");el(b,621,264,5,13,"#b2d1d477");rect(b,614,302,22,13,"#47505f");rect(b,616,296,5,4,"#e8766e");rect(b,630,296,5,4,"#79c7e6");
 shape(b,"M 115 472 L 845 472 L 897 508 H 63 Z","#aab4ba13",null);ln(b,"M 116 473 H 844","#f4d6a039",2);
 let v=b.createRadialGradient(480,255,120,480,270,550);v.addColorStop(0,"#18162800");v.addColorStop(1,"#11132388");rect(b,0,0,960,540,v);
 }c.drawImage(bg,0,0);
 // atmospheric moving dust and blinking server indicator
 for(let j=0;j<17;j++){let x=(j*137+Math.sin(t*.4+j)*12)%960,y=110+(j*43%230)+Math.sin(t*.6+j)*5;el(c,x,y,1.2,1.2,"#ffe3bc30")}rect(c,813,276,3,2,Math.sin(t*3)>0?"#a1f1b4":"#3c6259");
}
return {person,portrait,stage,styles};
})();