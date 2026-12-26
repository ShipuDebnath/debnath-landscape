/* Debnath Studio · Cloister Garden (cloister-garden) · project model.
   Edit this file to change this project's 3D model. Kit functions come from js/core/studio.js (see docs/SITE_PLAN.md). */
Studio.register('cloister-garden',function(K){'use strict';
const {G,P_,ZQ,box,ground,meadow,mesh,people,pond,prism,site,volume}=K;
let M; /* live model state, refreshed on every build */
const gen=(p,R)=>{ground();site(80,80,0,0,'stone');const S2=46,P0=P_();
 for(const s of[-1,1]){box(P0,'roof',0,4.8,s*S2/2,S2+8,.4,6);box(P0,'roof',s*S2/2,4.8,0,6,.4,S2-4);for(let t=-S2/2;t<=S2/2;t+=3.4){const c1=mesh(P0,G.cyl,'stone');c1.scale.set(.35,4.4,.35);c1.position.set(t,2.2,s*(S2/2-3));const c2=mesh(P0,G.cyl,'stone');c2.scale.set(.35,4.4,.35);c2.position.set(s*(S2/2-3),2.2,t)}}
 volume({name:'Convent church',x:0,z:-46,w:60,d:20,floors:1,fh:14,skin:'stone',wstep:6,ww:1.6,wh:5,roof:false});prism(P0,'tile',0,14,-46,21,7,61,{gable:true,ry:Math.PI/2});
 box(M.L.water,'water',0,.25,0,1.2,.1,S2-12,{edge:false});box(M.L.water,'water',0,.25,0,S2-12,.1,1.2,{edge:false});pond(0,0,2.2,2.2,.35);
 for(const [a,b] of[[-1,-1],[1,-1],[-1,1],[1,1]]){for(let k=0;k<4;k++)box(M.L.ground,'hedge',a*11,.3,b*(5+k*4),14,.5,1.6,{edge:false});meadow(a*11,b*11,14,14,80)}
 people(16,0,0,40,40);ZQ('Cloister · 64 medicinal species',0,0,S2,S2);M.R1=46;M.cy=3};

return function(p,R){M=K.M;gen(p,R);};
});
