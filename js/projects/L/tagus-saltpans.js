/* Debnath Studio · Tagus Saltpans (tagus-saltpans) · project model.
   Edit this file to change this project's 3D model. Kit functions come from js/core/studio.js (see docs/SITE_PLAN.md). */
Studio.register('tagus-saltpans',function(K){'use strict';
const {P_,ZQ,animals,box,cars,ground,road,site,volume}=K;
let M; /* live model state, refreshed on every build */
const gen=(p,R)=>{ground({water:120});site(10,10);const F=[0xc9d7dc,0xd8c9c0,0xbfd0d4,0xe2d8cf];
 for(let i=0;i<10;i++)for(let j=0;j<6;j++){const x=-225+i*50,z=-120+j*40;box(M.L.water,'water',x,.15,z,44,.1,34,{edge:false});box(M.L.ground,'field',x,.1,z,46,.16,36,{edge:false,use:String(F[(i+j)%4])})}
 for(let i=0;i<=10;i++)box(M.L.ground,'path',-250+i*50,.5,-20,4,.8,240,{edge:false});for(let j=0;j<=6;j++)box(M.L.ground,'path',0,.5,-140+j*40,500,.8,4,{edge:false});
 for(let i=0;i<10;i++)box(P_(),'concrete',-250+i*50,1,100,3,1.6,4);animals(160,-50,-60,400,160,0xf2a0b0,.5);
 volume({name:'Visitor hide',x:0,z:-150,w:12,d:6,floors:1,fh:3,skin:'timber',tilt:.06,rover:2});for(let k=0;k<4;k++)box(M.L.ground,'sand',180+k*10,1.5,-150,8,3,8,{edge:false});
 ZQ('Restored salt pans',0,-20,500,240,'210 ha');ZQ('Sluices to the estuary',0,100,500,4,'16 rebuilt');M.R1=240;M.cy=2};
const pass1=()=>{road(0,-176,520,8);box(M.L.ground,'road',60,.1,-160,40,.16,18,{edge:false});cars(8,44,76,-160,0,{lane:5})};
return function(p,R){M=K.M;gen(p,R);pass1(p,R);};
});
