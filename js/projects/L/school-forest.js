/* Debnath Studio · School Forest (school-forest) · project model.
   Edit this file to change this project's 3D model. Kit functions come from js/core/studio.js (see docs/SITE_PLAN.md). */
Studio.register('school-forest',function(K){'use strict';
const {P_,ZQ,carpark,curve,ground,inst,people,ribbon,road,site,tree,volume}=K;
let M; /* live model state, refreshed on every build */
const gen=(p,R)=>{ground();site(140,110,0,0,'lawn');volume({name:'School',x:0,z:-46,w:80,d:16,floors:2,fh:3.8,skin:'brick',wstep:3.2,ww:2});
 for(let i=0;i<260;i++)tree(-64+R()*128,-30+R()*86,.85);for(let i=0;i<20;i++)inst(P_(),'trunk',-50+R()*100,.4,-20+R()*70,.8,.8,6,R()*3,null,Math.PI/2);for(let i=0;i<24;i++)inst(P_(),'rock',-50+R()*100,.6,-20+R()*70,1.6,1.2,1.4,R()*3);
 ribbon(M.L.ground,curve([[-60,-30],[-20,0],[10,20],[50,40]],40),3,()=>.12,'path');people(70,0,10,110,70);road(0,-66,300,9);ZQ('Rewilded yard · −6 °C',0,12,128,86);M.R1=70;M.cy=4};
const pass1=()=>{};
const pass2=()=>{carpark(80,-48,30,18,8)};
return function(p,R){M=K.M;gen(p,R);pass1(p,R);pass2(p,R);};
});
