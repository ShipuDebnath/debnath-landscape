/* Debnath Studio · Zealand Wetlands (zealand-wetlands) · project model.
   Edit this file to change this project's 3D model. Kit functions come from js/core/studio.js (see docs/SITE_PLAN.md). */
Studio.register('zealand-wetlands',function(K){'use strict';
const {GEN,ZQ,animals,carpark,curve,hAt,ribbon,troad}=K;
let M; /* live model state, refreshed on every build */
const gen=(p,R)=>{GEN.wetland(p,R);animals(24,120,80,80,40,0x5a3a28,1.1);animals(12,-120,-80,60,30,0xf2efe8,1);ZQ('Grazing meadow',120,80,80,40)};
const pass1=()=>{troad(curve([[-180,-122],[0,-120],[180,-124]],50));carpark(-150,-108,36,16,8);ribbon(M.L.ground,curve([[-150,-100],[-158,-60],[-160,-10]],30),3,(x,z)=>hAt(x,z)+.2,'path')};
return function(p,R){M=K.M;gen(p,R);pass1(p,R);};
});
