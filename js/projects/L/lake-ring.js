/* Debnath Studio · Lake Ring (lake-ring) · project model.
   Edit this file to change this project's 3D model. Kit functions come from js/core/studio.js (see docs/SITE_PLAN.md). */
Studio.register('lake-ring',function(K){'use strict';
const {P_,T,ZQ,boardwalk,box,cars,ground,inst,mass,mat,people,reg,road,tree}=K;
let M; /* live model state, refreshed on every build */
const gen=(p,R)=>{ground();const L=[0,0,110,70];const m=new T.Mesh(new T.CircleGeometry(1,64),mat('water'));m.rotation.x=-Math.PI/2;m.scale.set(L[2],L[3],1);m.position.set(0,.12,0);M.L.water.add(m);reg(0,0,220,140);
 for(let i=0;i<900;i++){const a=R()*Math.PI*2,r=.86+R()*.12;inst(M.L.land,'reed',Math.cos(a)*L[2]*r,.7,Math.sin(a)*L[3]*r,.25,1.4,.25)}
 const ring=[];for(let a=0;a<=Math.PI*2+.01;a+=.06)ring.push(new T.Vector3(Math.cos(a)*(L[2]+10),0,Math.sin(a)*(L[3]+10)));boardwalk(ring,3,1.2);
 for(const a of[.4,2.2,4.1]){box(P_(),'timber',Math.cos(a)*(L[2]-10),.6,Math.sin(a)*(L[3]-10),10,.3,6,{ry:-a});people(8,Math.cos(a)*(L[2]-10),Math.sin(a)*(L[3]-10),8,4,{y:.8})}
 for(let i=0;i<160;i++){const a=R()*Math.PI*2,r=1.25+R()*.4;tree(Math.cos(a)*L[2]*r,Math.sin(a)*L[3]*r,1)}for(let i=0;i<8;i++){const a=i/8*Math.PI*2;mass({name:'Lakeside block',x:Math.cos(a)*200,z:Math.sin(a)*150,w:40,d:24,floors:5,use:'res'})}
 people(40,0,0,240,170,{y:1.3});ZQ('Ring boardwalk · 4.2 km',0,0,240,160);ZQ('Swimming platforms ×3',L[2]-10,0,10,6,'bathing quality');M.R1=160;M.cy=3};
const pass1=()=>{road(0,-125,520,10);road(0,125,520,10);road(-235,0,10,240);road(235,0,10,240);cars(20,-240,240,-125);cars(20,-240,240,125)};
return function(p,R){M=K.M;gen(p,R);pass1(p,R);};
});
