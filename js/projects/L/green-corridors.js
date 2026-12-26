/* Debnath Studio · Skåne Green Network (green-corridors) · project model.
   Edit this file to change this project's 3D model. Kit functions come from js/core/studio.js (see docs/SITE_PLAN.md). */
Studio.register('green-corridors',function(K){'use strict';
const {T,ZQ,box,curve,ground,house,road,sea,tree,troad}=K;
let M; /* live model state, refreshed on every build */
const gen=(p,R)=>{ground();sea(380);const F=[0xa8a35a,0x8a9a5c,0xc2b26a,0x6f8a4f,0x9aa86a];for(let i=0;i<20;i++)for(let j=0;j<12;j++){const x=-570+i*60,z=-330+j*60;box(M.L.ground,'field',x,.04,z,57,.06,57,{edge:false,use:String(F[(i*7+j*3)%5])})}
 for(const [x,z,r] of[[-450,-250,70],[300,-200,90],[-100,150,60],[450,100,70]])for(let k=0;k<160;k++){const a=R()*6.28,d=R()*r;tree(x+Math.cos(a)*d,z+Math.sin(a)*d,1.6)}
 const cor=[[[-450,-250],[-100,150]],[[-100,150],[450,100]],[[300,-200],[450,100]],[[-100,150],[0,360]],[[-450,-250],[300,-200]]];
 cor.forEach(([a,b],i)=>{const pts=curve([a,[(a[0]+b[0])/2+40,(a[1]+b[1])/2-30],b],60);for(const v of pts)tree(v.x+(R()-.5)*8,v.z+(R()-.5)*8,1.2);ZQ('Corridor '+(i+1),(a[0]+b[0])/2,(a[1]+b[1])/2,20,20,'funded')});
 for(const [x,z] of[[-300,0],[150,-60],[200,250]])for(let k=0;k<16;k++)house(x+(R()-.5)*60,z+(R()-.5)*60,9,11,2,R(),'nordic');ZQ('Regional green network',0,0,1200,700,'26 corridors');M.R1=520;M.cy=4};
const pass1=()=>{road(0,-20,1200,8);road(60,0,8,700)};
const pass2=()=>{[[-300,0],[150,-60],[200,250]].forEach(([x,z])=>{const ring=[];for(let a=0;a<=Math.PI*2+.01;a+=.15)ring.push(new T.Vector3(x+Math.cos(a)*42,0,z+Math.sin(a)*42));troad(ring,6);road(x>60?(x+60)/2:(x+60)/2,z,Math.abs(x-60)-42,6,{street:true})})};
return function(p,R){M=K.M;gen(p,R);pass1(p,R);pass2(p,R);};
});
