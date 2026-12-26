/* Debnath Studio · Saltmarsh Coastal Park (saltmarsh-coastal-park) · project model.
   Edit this file to change this project's 3D model. Kit functions come from js/core/studio.js (see docs/SITE_PLAN.md). */
Studio.register('saltmarsh-coastal-park',function(K){'use strict';
const {ZQ,animals,boardwalk,carpark,curve,hAt,house,meadow,people,pond,ribbon,sea,terrain,troad,volume}=K;
let M; /* live model state, refreshed on every build */
const gen=(p,R)=>{const W=360,D=260;M.hf=(x,z)=>{const dune=6*Math.exp(-((z-40)**2)/260)*(1+.3*Math.sin(x/23));return 1.2+dune-(z>60?(z-60)*.06:0)+.4*Math.sin(x/40+z/30)};
 terrain(W,D,120,90,M.hf,(x,y,z)=>y>4?0xc8b88a:z>45?0xd8c79c:0x6a7a44);sea(100);
 for(let i=0;i<5;i++)pond(-140+i*70,-10+(i%2)*20,18+R()*10,9+R()*5,1.3);
 const bw=curve([[-170,-60],[-100,-20],[-40,-40],[20,0],[80,-30],[160,-10]],90);boardwalk(bw,3,3.2);
 for(const [x,z] of[[-40,-40],[80,-30]])volume({name:'Bird hide',x,z:z-6,y0:3.2,w:7,d:4,floors:1,fh:2.6,skin:'timber',wstep:2,ww:2.4,wh:.5,tilt:.08,rover:1.5});
 meadow(0,-10,340,90,900);for(let i=0;i<40;i++)house(-160+i*8.2,-112,7,9,2,0,'nordic');animals(30,0,-20,300,60,0xffffff,.6);people(30,0,-20,300,40,{y:3.3});
 ZQ('Tidal lagoons ×5',0,0,300,40);ZQ('Raised path on posts',20,0,3,3,'3.2 m above marsh');ZQ('Dunes · surge buffer',0,40,340,30);M.R1=170;M.cy=3};
const pass1=()=>{troad(curve([[-180,-96],[-60,-98],[60,-96],[180,-98]],60));carpark(-60,-84,40,18,10);ribbon(M.L.ground,curve([[-60,-76],[-80,-50],[-100,-24]],20),3,(x,z)=>hAt(x,z)+.2,'path')};
return function(p,R){M=K.M;gen(p,R);pass1(p,R);};
});
