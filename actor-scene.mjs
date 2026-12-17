import * as T from "./node_modules/three/build/three.module.js";
/* Original parametric mesh artwork. The game ships baked sprites, not this renderer.
   Units are approximate metres. A consistent floor anchor is used for every pose. */
const W=256,H=384,COLS=6,ROWS=6;
const frames={idle:[0,4],walk:[4,6],quick:[10,4],heavy:[14,5],special:[19,6],guard:[25,2],dash:[27,2],stun:[29,2],victory:[31,3]};
const renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:"high-performance"});
renderer.setPixelRatio(1);renderer.setSize(W,H,false);renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;renderer.setClearColor(0x000000,0);document.body.append(renderer.domElement);
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const sphereGeo=new T.SphereGeometry(1,24,18),up=V(0,1,0);
const palette=[
{shirt:0xe1e5e4,shade:0x697d87,pants:0x374552,tie:0x713c40,shoes:0x26272b,fit:"shirt"},
{shirt:0x708873,shade:0x394d42,pants:0x3f4449,shoes:0x302b28,fit:"flannel"},
{shirt:0xb93b35,shade:0x622b31,pants:0x374959,shoes:0xe7e2d7,fit:"polo"},
{shirt:0xa3b9c8,shade:0x5d7485,pants:0x374454,shoes:0x303134,fit:"knit"},
{shirt:0x426c89,shade:0x27455d,pants:0x444b54,shoes:0x303239,fit:"polo"},
{shirt:0x52677f,shade:0x303c50,pants:0x303949,shoes:0x25282e,fit:"blazer"},
{shirt:0x88adbe,shade:0x486d84,pants:0x3c4855,shoes:0x363338,fit:"polo"},
{shirt:0xaeb9c1,shade:0x596874,pants:0x414b57,tie:0x63505b,shoes:0x30343a,fit:"shirt"}];
function rng(seed){return()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)}
function texture(color,kind="fabric",seed=1){let c=document.createElement("canvas");c.width=c.height=256;let g=c.getContext("2d"),r=rng(seed),col=new T.Color(color);g.fillStyle="#"+col.getHexString();g.fillRect(0,0,256,256);
 if(kind==="flannel"){for(let i=0;i<256;i+=32){g.fillStyle="#dce0c42e";g.fillRect(i,0,8,256);g.fillRect(0,i,256,8);g.fillStyle="#263c4560";g.fillRect(i+13,0,11,256);g.fillRect(0,i+13,256,11)}}
 for(let j=0;j<12000;j++){g.fillStyle=r()>.5?"rgba(255,255,255,.025)":"rgba(0,0,0,.032)";g.fillRect(r()*256,r()*256,kind==="hair"?1:1+r()*2,kind==="hair"?3+r()*5:1)}
 if(kind==="knit"){g.strokeStyle="#ffffff19";g.lineWidth=1;for(let x=0;x<256;x+=4){g.beginPath();g.moveTo(x,0);g.lineTo(x,256);g.stroke()}}
 let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t;}
function mat(color,rough=.72,metal=0,map=null){return new T.MeshStandardMaterial({color:map?0xffffff:color,roughness:rough,metalness:metal,map});}
function add(group,geo,m,x=0,y=0,z=0){let o=new T.Mesh(geo,m);o.position.set(x,y,z);group.add(o);return o;}
function ball(group,m,x,y,z,sx,sy,sz){let o=add(group,sphereGeo,m,x,y,z);o.scale.set(sx,sy,sz);return o;}
function tube(group,m,pts,r=.004,rad=6){let path=new T.CatmullRomCurve3(pts.map(p=>Array.isArray(p)?V(...p):p));return add(group,new T.TubeGeometry(path,Math.max(8,pts.length*4),r,rad,false),m)}
function facePoly(group,m,pts){let positions=[];for(let i=1;i<pts.length-1;i++)positions.push(...pts[0],...pts[i],...pts[i+1]);let geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(positions,3));geo.computeVertexNormals();m.side=T.DoubleSide;return add(group,geo,m);}
function loft(rings,segments=40,sides=1){ // [y, width radius, depth radius, center z, center x]
 const pos=[],uv=[],idx=[];let smooth=[];for(let k=0;k<rings.length-1;k++){const a=rings[k],b=rings[k+1];for(let n=0;n<3;n++){let t=n/3;smooth.push(a.map((v,i)=>v+(b[i]-v)*t));}}smooth.push(rings.at(-1));
 for(let j=0;j<smooth.length;j++){let [y,rx,rz,cz=0,cx=0]=smooth[j];for(let i=0;i<=segments;i++){let theta=i/segments*Math.PI*2;pos.push(cx+Math.sin(theta)*rx,y,cz+Math.cos(theta)*rz);uv.push(i/segments,j/(smooth.length-1));}}
 for(let j=0;j<smooth.length-1;j++)for(let i=0;i<segments;i++){let a=j*(segments+1)+i,b=a+segments+1;idx.push(a,a+1,b,b,a+1,b+1)}
 let g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g;}
function segment(group,m,rings){return add(group,loft(rings.map(q=>[q[0],q[1],q[2],0,0]),24),m)}
function placeSeg(o,a,b){let d=b.clone().sub(a);o.position.copy(a);o.quaternion.setFromUnitVectors(up,d.clone().normalize());o.scale.y=d.length();}
function headMesh(r,group,skin,skinDark,skinLight,hair,hairLight,detail){let head=new T.Group();group.add(head);
 const broad=r.build==="heavy"?1.09:r.build==="runner"?.94:1;
 const rx=.133*broad;
 // Sculpted facial silhouette, cheekbone and jaw sections, not a spherical head.
 let rings=[[-.022,.025,.030,.004,0],[.005,.073*broad,.069,.016,0],[.038,.106*broad,.090,.006,0],[.078,.124*broad,.105,-.003,0],[.125,.135*broad,.110,-.007,0],[.172,.132*broad,.105,-.009,0],[.218,.116*broad,.093,-.014,0],[.252,.078*broad,.064,-.015,0],[.271,.007,.008,-.016,0]];
 add(head,loft(rings,48),skin);
 ball(head,skin,0,-.037,-.011,.074,.075,.071);
 for(let k of [-1,1]){ball(head,skin,k*rx*.99,.099,-.012,.024,.045,.021);ball(head,skinDark,k*rx*1.05,.102,.003,.010,.025,.008);}
 // Eye sockets, subtle white sclera, iris, eyelids.
 const sclera=mat(0xede2d7,.48),iris=mat(detail.iris,.38),pupil=mat(0x161a20,.40),white=mat(0xffffff,.3);
 for(let k of [-1,1]){
   let xx=k*.052*broad,zz=.098;
   ball(head,skinDark,xx,.149,zz,.039,.019,.013);
   ball(head,sclera,xx,.148,zz+.008,.028,.0105,.011);
   ball(head,iris,xx+.007,.148,zz+.019,.010,.009,.005);
   ball(head,pupil,xx+.008,.148,zz+.023,.005,.006,.003);
   ball(head,white,xx+.005,.151,zz+.027,.003,.003,.001);
   tube(head,skinDark,[[xx-.031,.148,zz+.005],[xx-.016,.160,zz+.017],[xx+.011,.160,zz+.019],[xx+.030,.150,zz+.006]],.0036);
   tube(head,skin,[[xx-.031,.146,zz+.006],[xx-.008,.136,zz+.016],[xx+.017,.138,zz+.015],[xx+.030,.147,zz+.006]],.0036);
   let by=.178+(r.maturity==="young"?.002:0);tube(head,hair,[[xx-.034,by-.003,.097],[xx-.008,by+.004,.111],[xx+.016,by+.003,.109],[xx+.034,by-.005,.097]],.0068);
 }
 // Shaped nose bridge and alar detail.
 ball(head,skin,0,.134,.105,.025,.045,.026);ball(head,skinLight,0,.110,.132,.023,.026,.031);ball(head,skin,-.016,.101,.125,.014,.012,.019);ball(head,skin,.016,.101,.125,.014,.012,.019);
 ball(head,skinDark,-.012,.097,.143,.008,.003,.003);ball(head,skinDark,.012,.097,.143,.008,.003,.003);
 const lip=mat(new T.Color(r.skin).multiplyScalar(.67).lerp(new T.Color(0x934e48),.25).getHex(),.76);
 tube(head,lip,[[-.033,.066,.099],[-.012,.070,.113],[0,.068,.116],[.014,.070,.113],[.034,.065,.099]],.0042);
 let mouth=ball(head,mat(0x38272a,.8),0,.066,.111,.030,.003,.012),teeth=ball(head,mat(0xf0dfc8,.62),0,.072,.123,.025,.002,.003);teeth.visible=false;
 // Subtle forehead/eye folds on mature characters.
 if(r.maturity==="mature"||r.name==="Daniel"){tube(head,skinDark,[[-.057,.200,.086],[-.020,.204,.100],[.019,.204,.101],[.057,.200,.087]],.0021);tube(head,skinDark,[[-.041,.214,.086],[0,.217,.092],[.043,.214,.084]],.0015);}
 if(r.beard){
   let full=r.beard==="full",trim=r.beard==="trimmed",scruffy=r.beard==="scruffy";
   let br=full?.132:trim?.113:.124,bottom=full?-.065:trim?-.011:-.028;
   const bpos=[],uv=[],ind=[];let nr=14,nc=42;
   for(let j=0;j<=nr;j++){let v=j/nr;for(let k=0;k<=nc;k++){let th=-1.58+3.16*k/nc;let side=Math.abs(Math.sin(th));let yTop=.105-.048*(1-side);let yy=bottom+(yTop-bottom)*v;let rr=br*(.47+.53*Math.sin(Math.PI*(.13+.79*v)));let zz=.017+Math.cos(th)*(.107+.013*Math.sin(v*Math.PI));bpos.push(Math.sin(th)*rr,yy,zz);uv.push(k/nc,v);}}
   for(let j=0;j<nr;j++)for(let k=0;k<nc;k++){let q=j*(nc+1)+k,n=q+nc+1;ind.push(q,n,q+1,n,n+1,q+1);}
   let bg=new T.BufferGeometry();bg.setAttribute("position",new T.Float32BufferAttribute(bpos,3));bg.setAttribute("uv",new T.Float32BufferAttribute(uv,2));bg.setIndex(ind);bg.computeVertexNormals();let bm=mat(r.hair,.94,0,texture(r.hair,"hair",14));bm.side=T.DoubleSide;add(head,bg,bm);
   // moustache and lip opening stay readable under a beard.
   for(let k of [-1,1])tube(head,hair,[[k*.003,.083,.133],[k*.014,.085,.131],[k*.032,.077,.117]],trim?.007:.010);
   mouth.position.z=.143;mouth.position.y=.065;teeth.position.z=.153;
   const rr=rng(83);for(let n=0;n<(full?58:trim?24:42);n++){let th=(rr()-.5)*2.55,yy=bottom+.025+rr()*(.065-bottom),xx=Math.sin(th)*(br*.78),zz=.019+Math.cos(th)*.116;let len=full?.010:trim?.0045:.007;tube(head,hairLight,[[xx,yy,zz],[xx*.96,yy-len,zz+.001]],.0011,4);}
 }
 if(r.style!=="bald"){
   // Hair cap with an individually shaped hairline, crown and sideburns.
   let p=[],u=[],ix=[],ns=48,nr=18,young=r.name==="Jordan"||r.name==="Angus",scruff=r.style==="scruff";
   for(let j=0;j<=nr;j++){let t=j/nr;for(let k=0;k<=ns;k++){let ang=k/ns*Math.PI*2,front=Math.cos(ang),edge=front>.25?.86:front<-.25?1.54:1.24,phi=.035+t*edge;let swell=scruff?1+.030*Math.sin(k*2.4+j*.7):1;let x=Math.sin(ang)*Math.sin(phi)*(.141*broad)*swell,y=.153+Math.cos(phi)*.128,z=-.010+Math.cos(ang)*Math.sin(phi)*.112*swell;p.push(x,y,z);u.push(k/ns,t);}}
   for(let j=0;j<nr;j++)for(let k=0;k<ns;k++){let q=j*(ns+1)+k,n=q+ns+1;ix.push(q,q+1,n,n,q+1,n+1)}
   let hg=new T.BufferGeometry();hg.setAttribute("position",new T.Float32BufferAttribute(p,3));hg.setAttribute("uv",new T.Float32BufferAttribute(u,2));hg.setIndex(ix);hg.computeVertexNormals();let hm=mat(r.hair,.84,0,texture(r.hair,"hair",21));hm.side=T.DoubleSide;add(head,hg,hm);
   let rr=rng(19);for(let j=0;j<46;j++){let ang=(rr()-.5)*3.9,phi=.25+rr()*.68,xx=Math.sin(ang)*Math.sin(phi)*(.142*broad),yy=.154+Math.cos(phi)*.128,zz=-.009+Math.cos(ang)*Math.sin(phi)*.114;let len=(scruff?.029:.018)*(young?1.1:1);tube(head,j%3===0?hairLight:hair,[[xx,yy,zz],[xx+.006,yy+.004,zz+.008],[xx+.013,yy-.004,zz+len]],scruff?.004:.0027,5)}
   for(let k of [-1,1])ball(head,hair,k*rx*.90,.155,-.016,.018,.033,.029);
 }
 return {head,mouth,teeth};}
function actor(r,index){let cfg=palette[index],root=new T.Group(),rig=new T.Group();root.add(rig);root.scale.setScalar(r.height||1);let skinCol=new T.Color(r.skin),skin=mat(skinCol.getHex(),.71),skinDark=mat(skinCol.clone().multiplyScalar(.77).getHex(),.8),skinLight=mat(skinCol.clone().lerp(new T.Color(0xffddbd),.18).getHex(),.68),hair=mat(new T.Color(r.hair).getHex(),.88),hairLight=mat(new T.Color(r.hair).lerp(new T.Color(0xd4a277),.24).getHex(),.88);
 const shirt=mat(cfg.shirt,.83,0,texture(cfg.shirt,cfg.fit,index+1)),shirtDark=mat(cfg.shade,.84),shirtLite=mat(new T.Color(cfg.shirt).lerp(new T.Color(0xf4e8d0),.20).getHex(),.82),pants=mat(cfg.pants,.89,0,texture(cfg.pants,"fabric",8)),belt=mat(0x292a30,.63),metal=mat(0xa9a9a3,.38,.65),shoe=mat(cfg.shoes,.53),sole=mat(0x22252b,.8);
 let heavy=r.build==="heavy",athletic=r.build==="athletic",runner=r.build==="runner",fit=r.build==="fit",width=r.body||1,shoulder=.236*width*(athletic?1.18:fit?1.12:heavy?1.02:1),waist=.175*width*(heavy?1.28:runner?.82:athletic?.86:fit?.87:1),hip=.175*width*(heavy?1.15:runner?.92:1),depth=.110*(heavy?1.45:athletic?1.18:runner?.90:1);
 const torso=new T.Group();rig.add(torso);
 let tr=[[-.04,hip*.97,depth*.94,0,0],[.01,hip,depth,0,0],[.12,waist,depth*1.03,.010,0],[.26,waist*(heavy?1.04:1.06),depth*(heavy?1.17:1.04),.007,0],[.40,shoulder*.92,depth*1.05,0,0],[.51,shoulder,depth*.91,-.012,0],[.57,shoulder*.78,depth*.70,-.011,0],[.61,.071,depth*.52,-.006,0],[.63,.050,.042,-.004,0]];
 add(torso,loft(tr,48),shirt);
 // Waistband and clothing tailoring.
 add(torso,loft([[-.044,hip*.99,depth*.96,0,0],[-.010,hip*1.01,depth*.99,0,0],[.012,hip,depth*.98,0,0]],40),pants);
 if(cfg.fit!=="knit"){add(torso,loft([[-.008,hip*1.005,depth*1.01,0,0],[.016,hip*1.006,depth*1.005,0,0]],40),belt);let buckle=ball(torso,metal,0,.004,depth*1.02,.029,.017,.009);}
 const front=(y)=>{if(y<.15)return depth*1.04;if(y<.34)return depth*(heavy?1.19:1.07);if(y<.47)return depth*1.07;return depth*.92};
 // Real collar/lapels made as front-surface geometry and curved seams.
 if(cfg.fit==="blazer"){let under=mat(0xe4e6df,.88);facePoly(torso,under,[[-.059,.60,.055],[0,.52,front(.52)+.018],[.060,.60,.055],[.067,.20,front(.20)+.014],[-.065,.20,front(.20)+.014]]);
   for(let k of [-1,1])facePoly(torso,shirtLite,[[k*.063,.60,.06],[k*shoulder*.63,.52,front(.52)+.013],[k*.079,.43,front(.43)+.025],[k*.115,.38,front(.38)+.017],[k*.033,.20,front(.20)+.025],[k*.042,.52,front(.52)+.023]]);
   for(let y of [.21,.12])ball(torso,belt,.025,y,front(y)+.007,.009,.009,.005);
 }else if(cfg.fit==="knit"){let light=mat(0xd7e1e5,.9);tube(torso,light,[[-.076,.56,.069],[0,.48,front(.48)+.010],[.076,.56,.069]],.013,8);}
 else{let collar=cfg.fit==="polo"?shirtLite:mat(0xe3e4da,.86);for(let k of [-1,1])facePoly(torso,collar,[[k*.052,.615,.040],[k*.104,.552,front(.552)+.008],[k*.054,.500,front(.50)+.018],[0,.545,front(.545)+.012]]);tube(torso,shirtDark,[[0,.544,front(.544)+.007],[0,.40,front(.4)+.006],[0,.09,front(.09)+.007]],.0026);
   if(cfg.fit==="shirt"){let tm=mat(cfg.tie,.72);facePoly(torso,tm,[[-.022,.535,front(.535)+.018],[.022,.535,front(.535)+.018],[.011,.49,front(.49)+.020],[-.011,.49,front(.49)+.020]]);facePoly(torso,tm,[[-.012,.49,front(.49)+.018],[.013,.49,front(.49)+.018],[.029,.18,front(.18)+.015],[0,.135,front(.135)+.016],[-.029,.18,front(.18)+.016]]);
   }else for(let y of [.49,.455])ball(torso,shirtDark,0,y,front(y)+.011,.005,.005,.003);
 }
 if(index===6){let strap=mat(0xd9bf72,.88);tube(torso,strap,[[-.07,.58,.068],[0,.29,front(.29)+.014],[.07,.58,.068]],.0055);facePoly(torso,mat(0xe5e6df),[[-.031,.29,front(.29)+.022],[.031,.29,front(.29)+.022],[.031,.20,front(.20)+.023],[-.031,.20,front(.20)+.023]]);facePoly(torso,mat(0x577e9a),[[-.025,.28,front(.28)+.025],[.025,.28,front(.28)+.025],[.025,.265,front(.265)+.025],[-.025,.265,front(.265)+.025]]);}
 // Fabric folds, side seams and pocket.
 for(let k of [-1,1]){tube(torso,shirtDark,[[k*waist*.93,.15,front(.15)*.42],[k*waist*.77,.18,front(.18)*.72],[k*waist*.5,.16,front(.16)*.93]],.0030);tube(torso,shirtLite,[[k*shoulder*.72,.48,front(.48)*.65],[k*shoulder*.51,.42,front(.42)*.92],[k*waist*.47,.36,front(.36)]],.0022);}
 // Neck + head with proportioned facial geometry.
 ball(torso,skin,0,.638,-.002,.073,.074,.071);let hd=headMesh(r,torso,skin,skinDark,skinLight,hair,hairLight,{iris:index===2||index===4?0x637d86:0x665344});hd.head.position.set(0,.70,-.003);
 const limbs=[];for(let side of [-1,1]){
   let thigh=segment(rig,pants,[[0,.096*width,.098*width],[.24,.104*width,.104*width],[.75,.080*width,.082*width],[1,.068*width,.067*width]]);
   let shin=segment(rig,pants,[[0,.070*width,.070*width],[.25,.076*width,.076*width],[.75,.057*width,.059*width],[1,.049*width,.052*width]]);
   let foot=new T.Group();rig.add(foot);ball(foot,shoe,0,.036,.045,.079*width,.055,.153);ball(foot,shoe,0,.071,-.029,.070*width,.082,.079);ball(foot,sole,0,.009,.045,.084*width,.019,.158);for(let i=0;i<3;i++)tube(foot,shoe,[[ -.040*width,.075,.03+i*.024],[0,.089,.03+i*.024],[.040*width,.075,.03+i*.024]],.0038); 
   let armR=.050*(athletic?1.36:heavy?1.22:fit?1.12:runner?.87:1);
   let long=cfg.fit==="blazer"||cfg.fit==="knit";
   let upper=segment(rig,shirt,[[0,armR*.83,armR*.85],[.19,armR*1.23,armR*1.20],[.65,armR*1.16,armR*1.10],[1,armR*.83,armR*.85]]);
   let fore=segment(rig,long?shirt:skin,[[0,armR*.81,armR*.84],[.22,armR*.95,armR*.92],[.70,armR*.65,armR*.66],[1,armR*.51,armR*.55]]);
   let sleeve=segment(rig,shirtLite,[[0,armR*.83,armR*.85],[1,armR*.85,armR*.86]]);
   let hand=new T.Group();rig.add(hand);ball(hand,skin,0,.037,0,.046*width,.053,.027);ball(hand,skin,side*.038,.017,.009,.016,.034,.020);for(let j=0;j<4;j++)ball(hand,skin,(j-1.5)*.020*width,.072+(j===1?.005:0),.007,.013,.037-(Math.abs(j-1.5)*.005),.015);
   let kneeJoint=ball(rig,pants,0,0,0,.067*width,.070*width,.067*width),shoulderJoint=ball(rig,shirt,0,0,0,armR*.99,armR*1.13,armR*.99),elbowJoint=ball(rig,long?shirt:skin,0,0,0,armR*.79,armR*.79,armR*.79);limbs.push({side,thigh,shin,foot,upper,fore,sleeve,hand,long,armR,kneeJoint,shoulderJoint,elbowJoint});}
 return {root,rig,torso,hd,limbs,shoulder,waist,hip,width,depth};}
function pose(a,kind,t){let {rig,torso,hd,limbs,shoulder,hip,width}=a;let theta=t*Math.PI*2,walking=kind==="walk",attack=["quick","heavy","special"].includes(kind),guard=kind==="guard",dash=kind==="dash",stun=kind==="stun",victory=kind==="victory";
 let wind=attack?Math.sin(Math.PI*Math.min(1,t)):0,peak=attack?Math.sin(Math.PI*Math.min(1,t*1.15)):0;
 // Independent joint placements keep the feet planted and limbs articulated.
 let bob=walking?.027*Math.abs(Math.sin(theta)):guard?-.048:dash?-.060:stun?-.018:.010*Math.sin(theta);
 let lean=attack?(kind==="heavy"?.14:kind==="special"?.09:.08)*peak:dash?.19:stun?-.13:guard?-.04:0;
 let y=.93+bob,z=lean*.35;rig.rotation.y=.87+(kind==="special"?.13*peak:kind==="heavy"?-.10*peak:0);rig.rotation.x=0;
 torso.position.set(0,y,z);torso.rotation.x=lean;torso.rotation.z=stun?-.07:attack?.025*peak:0;hd.head.rotation.y=kind==="special"?-.10*peak:0;hd.head.rotation.x=guard?.08:stun?-.13:attack?-.05*peak:0;hd.mouth.scale.y=attack?Math.max(.004,.015*peak):.003;hd.teeth.visible=attack&&peak>.45;hd.teeth.scale.y=attack?.004:.002;
 for(let L of limbs){let k=L.side,phase=theta+(k<0?Math.PI:0),stride=walking?Math.sin(phase)*.235:0,lift=walking?Math.max(0,Math.cos(phase))*.105:0;let zfoot=k===1?.105:-.120;if(walking)zfoot=stride;if(dash)zfoot=k===1?.30:-.33;if(guard)zfoot=k===1?.13:-.18;if(attack)zfoot+=(k===1?.12:-.03)*peak;let hipP=V(k*hip*.62,y+.005,z),foot=V(k*(hip*.70+(guard?.035:0)),.075+lift,zfoot),knee=V(k*hip*.71,(hipP.y+foot.y)*.51, (hipP.z+foot.z)*.54+.10+(guard?.06:0)+(dash?.04:0));
   placeSeg(L.thigh,hipP,knee);placeSeg(L.shin,knee,foot);L.kneeJoint.position.copy(knee);L.foot.position.copy(foot);L.foot.position.y=.009+lift;L.foot.rotation.x=walking?Math.sin(phase)*.14:dash?k*.08:0;L.foot.rotation.y=k*.05;
   let shoulderP=V(k*shoulder,y+.49,z-.005),elbow=V(k*(shoulder+.045),y+.245,z+.035),hand=V(k*(shoulder-.045),y+.35,z+.22);
   if(walking){elbow.z+=Math.sin(phase)*.12;hand.z+=Math.sin(phase)*.17;hand.y-=.045;}
   if(guard){elbow.set(k*(shoulder+.005),y+.29,z+.12);hand.set(k*.095,y+.52,z+.28);}
   if(dash){elbow.set(k*(shoulder+.02),y+.22,z-.14);hand.set(k*(shoulder-.03),y+.26,z-.03);}
   if(stun){elbow.set(k*(shoulder+.10),y+.32,z-.04);hand.set(k*(shoulder+.10),y+.38,z+.03);}
   if(attack){if(k===1){let reach=kind==="quick"?.35:kind==="heavy"?.39:.43;elbow.set(k*(shoulder+.04+peak*.07),y+.34+peak*(kind==="special"?.08:.025),z+.04+peak*.20);hand.set(k*(shoulder-.03+peak*.10),y+.39+peak*(kind==="special"?.12:.02),z+.19+reach*peak);}else{elbow.set(k*(shoulder+.05+peak*.03),y+.30,z+.05);hand.set(k*(shoulder-.01+peak*.03),y+.37+(kind==="special"?.16*peak:0),z+.20+peak*.14);}}
   if(victory){elbow.set(k*(shoulder+.11),y+.40,z+.04);hand.set(k*(shoulder+.09),y+.65+.05*Math.sin(theta),z+.07);}
   placeSeg(L.upper,shoulderP,elbow);placeSeg(L.fore,elbow,hand);L.shoulderJoint.position.copy(shoulderP);L.elbowJoint.position.copy(elbow);let cuffStart=elbow.clone().lerp(hand,.78),cuffEnd=elbow.clone().lerp(hand,.91);if(!L.long){cuffStart=shoulderP.clone().lerp(elbow,.71);cuffEnd=shoulderP.clone().lerp(elbow,.84);}placeSeg(L.sleeve,cuffStart,cuffEnd);
   L.hand.position.copy(hand);let d=hand.clone().sub(elbow).normalize();L.hand.quaternion.setFromUnitVectors(up,d);L.hand.rotateY(k*.25);
 }}
const scene=new T.Scene();scene.add(new T.HemisphereLight(0xe4efff,0x6f5044,1.45));let key=new T.DirectionalLight(0xffe3c4,3.5);key.position.set(-3,5,5);scene.add(key);let fill=new T.DirectionalLight(0xa2c8ff,1.05);fill.position.set(4,2,3);scene.add(fill);let rim=new T.DirectionalLight(0xffc48c,2.25);rim.position.set(-2,3,-5);scene.add(rim);
const cam=new T.OrthographicCamera(-.80,.80,1.20,-1.20,.1,30);cam.position.set(0,1.10,6);cam.lookAt(0,1.10,0);
function dispose(root){root.traverse(o=>{if(o.isMesh&&o.geometry!==sphereGeo)o.geometry.dispose();if(o.isMesh&&o.material){if(o.material.map)o.material.map.dispose();o.material.dispose();}})}
function renderActor(index){let r=E.roster[index],a=actor(r,index);scene.add(a.root);renderer.setSize(W,H,false);cam.left=-.80;cam.right=.80;cam.top=1.20;cam.bottom=-1.20;cam.position.set(0,1.10,6);cam.lookAt(0,1.10,0);cam.updateProjectionMatrix();let atlas=document.createElement("canvas");atlas.width=W*COLS;atlas.height=H*ROWS;let ctx=atlas.getContext("2d");for(const [kind,[first,n]] of Object.entries(frames)){for(let j=0;j<n;j++){let t=(kind==="idle"||kind==="walk"||kind==="victory")?j/n:kind==="guard"||kind==="stun"||kind==="dash"?j/(n-1):j/(n-1);pose(a,kind,t);renderer.render(scene,cam);let k=first+j;ctx.drawImage(renderer.domElement,k%COLS*W,Math.floor(k/COLS)*H);}}
 // Portrait is the actual actor mesh with its own close-up camera and studio lighting.
 renderer.setSize(384,384,false);pose(a,"idle",.20);a.rig.rotation.y=.35;const ph=r.height||1,target=(.93+.55)*ph;cam.left=-.48;cam.right=.48;cam.top=.48;cam.bottom=-.48;cam.position.set(0,target,6);cam.lookAt(0,target,0);cam.updateProjectionMatrix();renderer.render(scene,cam);let portrait=renderer.domElement.toDataURL("image/webp",.94);scene.remove(a.root);dispose(a.root);return {atlas:atlas.toDataURL("image/webp",.94),portrait};}
window.renderActor=renderActor;window.actorRenderReady=true;window.actorCount=E.roster.length;