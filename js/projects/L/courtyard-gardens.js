/* Debnath Studio · Courtyard Gardens (courtyard-gardens) · project model.
   Edit this file to change this project's 3D model. Kit functions come from js/core/studio.js (see docs/SITE_PLAN.md). */
Studio.register('courtyard-gardens',function(K){'use strict';
const {ZQ,box,curve,ground,meadow,people,perim,play,ribbon,site,streets,tree}=K;
let M; /* live model state, refreshed on every build */
const gen=(p,R)=>{ground();site(320,140,0,0,'site');for(let i=0;i<3;i++){const cx=-100+i*100;perim(cx,0,80,90,5,'res','C'+(i+1),{dp:13});
  ribbon(M.L.water,curve([[cx-24,-24],[cx,0],[cx+20,24]],20),2,()=>.25,'water');for(let k=0;k<3;k++)box(M.L.ground,'lawn',cx-18+k*14,.5,-22,10,.6,6,{edge:false});play(cx+14,-20,12,10,5);
  meadow(cx,8,40,40,160);for(let k=0;k<6;k++)tree(cx+(R()-.5)*40,(R()-.5)*44,.7);people(14,cx,0,40,50);ZQ('Courtyard C'+(i+1)+' · swales and beds',cx,0,54,64)}
 M.R1=150;M.cy=5};
const pass1=()=>{streets([-150,-50,50,150],[-52,52],-150,150,-52,52,6.4)};
return function(p,R){M=K.M;gen(p,R);pass1(p,R);};
});
