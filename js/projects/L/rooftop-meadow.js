/* Debnath Studio · Rooftop Meadow (rooftop-meadow) · project model.
   Edit this file to change this project's 3D model. Kit functions come from js/core/studio.js (see docs/SITE_PLAN.md). */
Studio.register('rooftop-meadow',function(K){'use strict';
const {P_,ZQ,box,bridge,ground,inst,mass,meadow,people,site,streets}=K;
let M; /* live model state, refreshed on every build */
const gen=(p,R)=>{ground();site(300,200,0,0,'site');const B=[];for(let i=0;i<4;i++)for(let j=0;j<2;j++){const x=-108+i*72,z=-40+j*80,h=(5+((R()*3)|0))*3.2;mass({name:'Block',x,z,w:56,d:56,floors:h/3.2,use:'res'});box(P_(),'lawn',x,h+.7,z,54,.4,54,{edge:false});meadow(x,z,50,50,140);M.hf=null;B.push([x,z,h])
  for(let k=0;k<4;k++)inst(P_(),'container',x-20+k*3,h+1.4,z+22,1,.9,1,0,0xe8b24a)}
 for(let i=0;i<3;i++)for(let j=0;j<2;j++){const a=B[i*2+j],b=B[(i+1)*2+j];bridge(a[0]+28,a[1],b[0]-28,b[1],3,Math.min(a[2],b[2])+.9,{span:30,base:Math.min(a[2],b[2])-2,abase:Math.min(a[2],b[2])-.5})}
 people(60,0,0,280,180);people(40,0,-40,260,40,{y:B[0][2]+1});ZQ('Meadow roofs · 60% rainfall held',0,0,280,160,'40 pollinator species');M.R1=150;M.cy=12};
const pass1=()=>{streets([-144,-72,0,72,144],[-76,0,76],-144,144,-76,76,9.4)};
return function(p,R){M=K.M;gen(p,R);pass1(p,R);};
});
