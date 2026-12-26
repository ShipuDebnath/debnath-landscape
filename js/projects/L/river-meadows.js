/* Debnath Studio · River Meadows (river-meadows) · project model.
   Edit this file to change this project's 3D model. Kit functions come from js/core/studio.js (see docs/SITE_PLAN.md). */
Studio.register('river-meadows',function(K){'use strict';
const {T,ZQ,animals,curve,house,meadow,pond,ribbon,terrain,tree,troad}=K;
let M; /* live model state, refreshed on every build */
const gen=(p,R)=>{const W=420,D=280;const rz=x=>30*Math.sin(x/70);M.hf=(x,z)=>{const d=Math.abs(z-rz(x));return d<20?-.4:d<90?.6+Math.floor((d-20)/25)*.9:3.6+(d-90)*.02};
 terrain(W,D,140,90,M.hf,(x,y)=>y<0?0x6d6b48:y<1.5?0x7a8a4c:y<3?0x6a7a44:0x5a6a3a);const rv=curve(Array.from({length:12},(_,i)=>{const x=-210+i*38;return[x,rz(x)]}),160);ribbon(M.L.water,rv,26,()=>.1,'water');
 for(let i=0;i<3;i++){const x=-120+i*120;pond(x,rz(x)+(i%2?48:-48),16,7,.7)}for(const s of[-1,1])ribbon(M.L.ground,rv.map(v=>new T.Vector3(v.x,0,v.z+s*95)),5,(x,z)=>M.hf(x,z)+.6,'path');
 for(let i=0;i<40;i++)house(-200+i*10,-130,8,10,2,0,'nordic',{y:M.hf(-200+i*10,-130)});meadow(0,0,400,140,900);animals(30,0,60,300,40,0x5a3a28,1.1);
 for(let i=0;i<80;i++)tree(-200+R()*400,(R()<.5?-1:1)*(100+R()*30),1);ZQ('Flood storage · 400,000 m³',0,0,400,180);M.R1=200;M.cy=2};
const pass1=()=>{troad(curve([[-210,-118],[0,-116],[210,-118]],70))};
return function(p,R){M=K.M;gen(p,R);pass1(p,R);};
});
