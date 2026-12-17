const E = (function officeEngine(){
 const roster=[
 {name:"Graham",role:"The Definition Detective",body:1.23,skin:"#e7b49b",hair:"#513329",shirt:"#7e9cb0",style:"bald",special:"Dictionary Drop",topic:"PROCRASTINATION",lines:["That's not the definition!","Technically, you're wrong.","I looked it up!","Let me quote the dictionary."]},
 {name:"Darren",role:"The Contrarian",body:1.19,skin:"#d9a68e",hair:"#564536",shirt:"#66766b",style:"scruff",special:"Semantic Spiral",topic:"PROCRASTINATION",lines:["That's literally what I said!","You're missing the point.","Define 'definition'.","We'll discuss it tomorrow."]},
 {name:"Priya",role:"The Spreadsheet Sage",body:.92,skin:"#ad7356",hair:"#252329",shirt:"#ad6e74",style:"long",special:"Pivot Table Trap",topic:"EXCEL VS SHEETS",lines:["The data says otherwise.","Did you check column B?","That's a circular reference.","I've got a spreadsheet for that."]},
 {name:"Marcus",role:"The Motorsport Oracle",body:1.02,skin:"#835440",hair:"#252322",shirt:"#aa5650",style:"short",special:"Team Radio Rant",topic:"F1 TEAM LOYALTY",lines:["It's all about the strategy!","Check the lap times!","That was a racing incident!","Don't talk to me about tyres."]},
 {name:"Chloe",role:"The Meeting Maestro",body:.88,skin:"#f2c4a6",hair:"#a66d39",shirt:"#786b9b",style:"long",special:"Calendar Avalanche",topic:"MEETING ETIQUETTE",lines:["Let's circle back.","Could've been an email.","Is there an agenda?","I'll book a follow-up."]},
 {name:"Kenji",role:"The IT Gatekeeper",body:.95,skin:"#c99673",hair:"#292a2c",shirt:"#466e83",style:"short",special:"Ticket Rejected",topic:"RESTART OR REINSTALL",lines:["Have you restarted it?","That's not a priority one.","Raise a ticket.","Works on my machine."]}];
 const moves={quick:{wind:.12,recover:.27,range:154,damage:7,cost:0,gain:12},heavy:{wind:.33,recover:.43,range:200,damage:15,cost:0,gain:20},special:{wind:.48,recover:.65,range:320,damage:27,cost:60,gain:0}};
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 function fighter(id,x){return {id,x,hp:100,meter:20,action:null,stun:0,block:false,walk:0,wins:0,line:"",lineTime:0};}
 function create(a,b){return {p:fighter(a,235),e:fighter(b,725),time:60,round:1,phase:"fight",wait:0,ai:0,events:[],winner:null,over:false,elapsed:0};}
 function attempt(f,move){let m=moves[move];if(!m||f.action||f.stun>0||f.block||f.meter<m.cost||f.hp<=0)return false;f.meter-=m.cost;f.action={move,t:0,hit:false};f.line=move==="special"?roster[f.id].special+"!":roster[f.id].lines[(Math.floor(f.meter/10)+(move==="heavy"?1:0))%4];f.lineTime=1.5;return true;}
 function reset(s){let p=s.p,e=s.e;s.p=fighter(p.id,235);s.e=fighter(e.id,725);s.p.wins=p.wins;s.e.wins=e.wins;s.round++;s.time=60;s.phase="fight";s.wait=0;s.ai=0;s.winner=null;s.events=[];}
 function tick(s,dt,input={},random=Math.random,ai=true){dt=clamp(dt,0,.05);s.events=[];s.elapsed+=dt;if(s.phase!=="fight"){s.wait=Math.max(0,s.wait-dt);if(s.wait===0&&!s.over)reset(s);return s;}
 s.time=Math.max(0,s.time-dt);const p=s.p,e=s.e;
 let enemy={};if(ai){s.ai-=dt;let gap=Math.abs(p.x-e.x);enemy.dir=gap>165?Math.sign(p.x-e.x):0;if(s.ai<=0){s.ai=.28+random()*.45;let r=random();if(p.action&&gap<240&&r<.34)e.guard=.32;else if(gap<310&&e.meter>=60&&r>.8)enemy.move="special";else if(gap<190&&r>.25)enemy.move=r>.65?"heavy":"quick";}e.guard=Math.max(0,(e.guard||0)-dt);enemy.block=e.guard>0;}
 const pairs=[[p,e,input],[e,p,enemy]];for(const [f,o,k] of pairs){f.stun=Math.max(0,f.stun-dt);f.lineTime=Math.max(0,f.lineTime-dt);f.block=!!k.block&&!f.action&&f.stun===0;f.walk=0;if(!f.action&&f.stun===0&&!f.block){f.walk=clamp(k.dir||0,-1,1);f.x=clamp(f.x+f.walk*dt*225,74,886);if(k.move)attempt(f,k.move);}}
 // Prevent crossing and separate both fighters without pushing either through a wall.
 if(e.x-p.x<90){const mid=clamp((p.x+e.x)/2,119,841);p.x=mid-45;e.x=mid+45;}
 const hits=[];for(const [f,o] of pairs){if(!f.action)continue;let a=f.action,m=moves[a.move];a.t+=dt;if(!a.hit&&a.t>=m.wind){a.hit=true;if(Math.abs(o.x-f.x)<=m.range)hits.push([f,o,a.move,m]);else s.events.push({type:"miss",x:f.x,who:f===p?"p":"e"});}if(a.t>=m.wind+m.recover)f.action=null;}
 for(const [f,o,move,m] of hits){let blocked=o.block;let damage=blocked?Math.ceil(m.damage*.22):m.damage;o.hp=clamp(o.hp-damage,0,100);f.meter=clamp(f.meter+m.gain,0,100);o.meter=clamp(o.meter+(blocked?12:5),0,100);if(!blocked){o.stun=Math.max(o.stun,move==="special"?.35:.16);o.action=null;}s.events.push({type:blocked?"block":move,x:o.x,who:f===p?"p":"e",damage});}
 if(p.hp===0||e.hp===0||s.time===0){s.phase="result";s.wait=2.6;s.winner=p.hp===e.hp?"draw":p.hp>e.hp?"p":"e";if(s.winner!=="draw")s[s.winner].wins++;s.over=p.wins===2||e.wins===2||s.round===5;if(s.over&&s.winner==="draw"&&p.wins!==e.wins)s.winner=p.wins>e.wins?"p":"e";s.events.push({type:"round",x:480});}return s;}
 return {roster,moves,create,tick,attempt,reset};
})();
if(typeof module!=='undefined')module.exports=E;
