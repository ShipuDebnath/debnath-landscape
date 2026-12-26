/* Debnath Studio · Pine Coast Trail (pine-coast-trail) · project model.
   Edit this file to change this project's 3D model. Kit functions come from js/core/studio.js (see docs/SITE_PLAN.md). */
Studio.register('pine-coast-trail',function(K){'use strict';
const {ZQ,boardwalk,carpark,curve,hAt,people,ribbon,sea,terrain,tree,troad}=K;
let M; /* live model state, refreshed on every build */
const gen=(p,R)=>{const W=420,D=240;M.hf=(x,z)=>z>40?Math.max(0,4-(z-40)*.06)+2*Math.sin(x/17)*Math.exp(-((z-55)**2)/300):3+Math.sin(x/50)*1.5+Math.cos(z/30);
 terrain(W,D,140,80,M.hf,(x,y,z)=>z>38?0xd8c79c:0x5d6a3c);sea(110);M.tc=[0x2d5537];for(let i=0;i<420;i++){const x=-200+R()*400,z=-110+R()*140;tree(x,z,1.1,'pine')}
 const tr=curve([[-200,20],[-120,40],[-40,24],[40,46],[120,30],[200,44]],120);boardwalk(tr,2.4,M.hf(0,40)+1.6);people(30,0,36,380,10,{y:M.hf(0,40)+1.7});
 ZQ('Raised boardwalk over fragile dunes',0,38,380,10,'48 km trail');M.R1=200;M.cy=4};
const pass1=()=>{troad(curve([[-210,-104],[0,-100],[210,-106]],60));carpark(-120,-88,40,16,12);ribbon(M.L.ground,curve([[-120,-80],[-118,-30],[-120,20]],30),2.6,(x,z)=>hAt(x,z)+.2,'path')};
return function(p,R){M=K.M;gen(p,R);pass1(p,R);};
});
