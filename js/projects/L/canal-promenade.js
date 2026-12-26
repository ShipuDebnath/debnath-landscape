/* Debnath Studio · Canal Promenade (canal-promenade) · project model.
   Edit this file to change this project's 3D model. Kit functions come from js/core/studio.js (see docs/SITE_PLAN.md). */
Studio.register('canal-promenade',function(K){'use strict';
const {ZQ,bikes,boat,box,canal,ground,house,meadow,people,road,tree}=K;
let M; /* live model state, refreshed on every build */
const gen=(p,R)=>{ground();canal(0,0,500,26);for(const s of[-1,1]){box(M.L.ground,'stone',0,.2,s*18,500,.2,8,{edge:false});box(M.L.ground,'path',0,.25,s*25,500,.15,4,{edge:false});for(let x=-240;x<=240;x+=8)house(x,s*36,8,12,4,0,'dutch',{pitch:5})}
 for(let i=0;i<14;i++){const x=-220+i*34;box(M.L.ground,'lawn',x,.3,(i%2?6:-6),12,.4,5,{edge:false});meadow(x,(i%2?6:-6),10,4,30)}
 for(let k=0;k<6;k++)box(M.L.ground,'stone',-120+k*50,-.2,-13,12,.4,2);people(120,0,0,480,40);bikes(40,0,25,400);for(let x=-240;x<=240;x+=12)tree(x,(x/12)%2?-21:21,.75);for(let i=0;i<4;i++)boat(-150+i*100,0,Math.PI/2,9);
 ZQ('14 floating planted islands',0,0,480,20);ZQ('Swimming steps',-120,-13,200,3,'permitted in summer');M.R1=170;M.cy=4};
const pass1=()=>{for(const s of[-1,1])road(0,s*49,500,6.4,{park:true})};
return function(p,R){M=K.M;gen(p,R);pass1(p,R);};
});
