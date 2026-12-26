/* Debnath Studio · Birchwood Campus Landscape (birchwood-campus) · project model.
   Edit this file to change this project's 3D model. Kit functions come from js/core/studio.js (see docs/SITE_PLAN.md). */
Studio.register('birchwood-campus',function(K){'use strict';
const {ZQ,box,cars,curve,ground,meadow,people,pond,ribbon,road,site,streets,tree,volume}=K;
let M; /* live model state, refreshed on every build */
const gen=(p,R)=>{ground();site(300,220,0,0,'lawn');M.birch=.9;
 [[-80,-50],[60,-60],[-70,60],[80,50]].forEach(([x,z],i)=>volume({name:['Science building','Lecture hall','Library','Student housing'][i],x,z,w:50,d:22,floors:3+i%2,fh:4,skin:i%2?'brick':'concrete',wstep:3.4,ww:2}));
 const pts=curve([[-150,0],[-60,10],[0,-10],[70,5],[150,-5]],80);ribbon(M.L.ground,pts,5,()=>.15,'path');ribbon(M.L.ground,curve([[0,-110],[-10,-40],[0,0],[10,60],[0,110]],50),4,()=>.15,'path');
 for(let i=0;i<6;i++)pond(-120+i*48,24+Math.sin(i)*6,9,4,.18);meadow(0,24,300,14,500);
 for(let i=0;i<260;i++){const t=pts[(R()*pts.length)|0];tree(t.x+(R()-.5)*30,t.z+(R()<.5?-1:1)*(6+R()*14),.9,'birch')}
 box(M.L.ground,'road',-180,.07,0,40,.12,120,{edge:false});cars(30,-50,50,-180,Math.PI/2,{lane:9});people(120,0,0,280,200);
 ZQ('Rain-garden chain · 1-in-50 storm',0,24,290,14);ZQ('Parking moved to the edge',-180,0,40,120,'−90% surface parking');M.R1=150;M.cy=4};
const pass1=()=>{road(0,-118,320,9)};
const pass2=()=>{streets([140],[-85,85],-160,140,-85,85,6.4)};
return function(p,R){M=K.M;gen(p,R);pass1(p,R);pass2(p,R);};
});
