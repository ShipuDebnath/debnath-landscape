/* Debnath Studio · Hillside Terraces Park (hillside-terraces) · project model.
   Edit this file to change this project's 3D model. Kit functions come from js/core/studio.js (see docs/SITE_PLAN.md). */
Studio.register('hillside-terraces',function(K){'use strict';
const {P_,ZQ,box,canal,curve,house,meadow,ribbon,terrain,tree,troad}=K;
let M; /* live model state, refreshed on every build */
const gen=(p,R)=>{const W=220,D=200;M.hf=(x,z)=>{const h=Math.max(0,(-z+70)*.3)+Math.sin(x/30)*1.5;return Math.floor(h/3.2)*3.2+.2};terrain(W,D,110,100,M.hf,(x,y)=>y<1?0x5d6a3c:[0x4e7040,0x5f7d45,0x6b8a50][Math.floor(y/3.2)%3]);
 canal(0,86,W,24);const zz=[];for(let k=0;k<11;k++){zz.push([k%2?70:-70,70-k*12])}
 const pts=curve(zz,160);ribbon(M.L.ground,pts,2.8,(x,z)=>M.hf(x,z)+.25,'stone');
 for(let i=0;i<11;i++){const z=64-i*12;meadow(0,z,200,4,120);for(let k=0;k<5;k++)tree(-90+R()*180,z-2,.7)}
 box(P_(),'glass',90,M.hf(90,-60)/2+8,-60,4,M.hf(90,-60)+16,4);ZQ('Lift · step-free',90,-60,4,4,'40 m rise');
 for(let x=-100;x<=100;x+=8)house(x,-90,8,10,4,0,'lisbon',{y:M.hf(x,-90),pitch:2});ZQ('11 garden terraces',0,10,200,130);M.R1=110;M.cy=18};
const pass1=()=>{troad(curve([[-110,-80],[0,-80],[110,-80]],40),6)};
return function(p,R){M=K.M;gen(p,R);pass1(p,R);};
});
