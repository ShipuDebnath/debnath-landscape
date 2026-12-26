/* Debnath Studio · Tagus Promenade (tagus-promenade) · project model.
   Edit this file to change this project's 3D model. Kit functions come from js/core/studio.js (see docs/SITE_PLAN.md). */
Studio.register('tagus-promenade',function(K){'use strict';
const {GEN,boat,inst,lamps,people,road,rowhouses}=K;
let M; /* live model state, refreshed on every build */
const gen=(p,R)=>{GEN.promenade(p,R);M.noCtx=true;for(let i=0;i<8;i++)rowhouses(-180+i*45,-140+i*45,-52,-1,'lisbon',{fmin:3,fvar:3});road(0,-38,400,8,{walk:false});
 inst(M.L.land,'container',-60,1.7,-38,11,2.6,2.4,0,0xf2c230);people(80,0,-12,360,10);people(20,0,-1,360,4,{y:-.6});lamps(-180,180,-6,14);for(let i=0;i<4;i++)boat(-140+i*70,40+i*10,.3,12)};

return function(p,R){M=K.M;gen(p,R);};
});
