/* Debnath Studio · Urban Orchard (urban-orchard) · project model.
   Edit this file to change this project's 3D model. Kit functions come from js/core/studio.js (see docs/SITE_PLAN.md). */
Studio.register('urban-orchard',function(K){'use strict';
const {P_,ZQ,box,carpark,ground,people,perim,road,site,tree,volume}=K;
let M; /* live model state, refreshed on every build */
const gen=(p,R)=>{ground();site(120,100,0,0,'lawn');M.tc=[0x6b9450,0x7aa05a,0x8fb062];
 for(let i=0;i<20;i++)for(let j=0;j<15;j++)tree(-55+i*5.8,-40+j*5.8,.55);volume({name:'Kitchen pavilion',x:0,z:46,w:24,d:10,floors:1,fh:4,skin:'timber',tilt:.05,rover:3,wstep:2.4,ww:2});
 for(let k=0;k<8;k++)box(P_(),'timber',-28+k*8,.75,58,3,.08,1.2);people(60,0,52,60,10);for(const z of[-70,70])road(0,z,300,9);for(const x of[-90,90])road(x,0,9,130);
 for(const [x,z] of[[-150,0],[150,0],[0,-130],[0,130]])perim(x,z,100,70,6,'res','U');ZQ('300 fruit trees on a former car park',0,0,120,90);M.R1=110;M.cy=4};
const pass1=()=>{};
const pass2=()=>{carpark(0,-86,60,16,14)};
return function(p,R){M=K.M;gen(p,R);pass1(p,R);pass2(p,R);};
});
