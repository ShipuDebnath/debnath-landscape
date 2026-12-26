/* Debnath Studio · Quarry Garden (quarry-garden) · project model.
   Edit this file to change this project's 3D model. Kit functions come from js/core/studio.js (see docs/SITE_PLAN.md). */
Studio.register('quarry-garden',function(K){'use strict';
const {T,ZQ,carpark,curve,lines,meadow,people,ribbon,terrain,tree,troad}=K;
let M; /* live model state, refreshed on every build */
const gen=(p,R)=>{const W=260,D=220;M.hf=(x,z)=>{const d=Math.hypot(x/1.2,z);return d<80?-24+Math.floor(Math.max(0,d-20)/10)*4:0+Math.sin(x/30)*1.2};terrain(W,D,130,110,M.hf,(x,y)=>y<-20?0x5d6a3c:y<-1?0x9a9283:0x6a7a44);
 for(let k=0;k<6;k++){const r=20+k*10;for(let a=0;a<6.28;a+=.4){const x=Math.cos(a)*r*1.2+6,z=Math.sin(a)*r;meadow(x,z,6,4,10);if(M.R()<.4)tree(x,z,.6)}}
 const rail=[];for(let a=0;a<=6.3;a+=.1){rail.push(Math.cos(a)*96,1.1,Math.sin(a)*80,Math.cos(a+.1)*96,1.1,Math.sin(a+.1)*80)}lines(M.L.building,rail,new T.LineBasicMaterial({color:0x8d97a1}));
 const pth=[];for(let k=0;k<7;k++)pth.push([(k%2?50:-50)*1.2*(1-k*.12),-60+k*18]);ribbon(M.L.ground,curve(pth,100),3,(x,z)=>M.hf(x,z)+.3,'stone');people(60,0,0,160,140);
 ZQ('Granite pit · salvaged stone terraces',0,0,190,160);ZQ('Safe edge',96,0,2,2,'railing 1.1 m');M.R1=130;M.cy=-8};
const pass1=()=>{troad(curve([[-130,100],[0,104],[130,100]],40));carpark(80,88,40,16,10)};
return function(p,R){M=K.M;gen(p,R);pass1(p,R);};
});
