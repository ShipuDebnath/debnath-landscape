/* Debnath Studio · Ribbon Park (ribbon-park) · project model.
   Edit this file to change this project's 3D model. Kit functions come from js/core/studio.js (see docs/SITE_PLAN.md). */
Studio.register('ribbon-park',function(K){'use strict';
const {ZQ,box,cars,context,curve,ground,inst,lamps,people,ribbon,rowhouses,tree}=K;
let M; /* live model state, refreshed on every build */
const gen=(p,R)=>{ground();const L2=340,PW=44;M.birch=.15;
 box(M.L.ground,'lawn',0,.08,0,L2*2,.12,PW,{edge:false});
 for(const zc of[-8,8]){box(M.L.ground,'path',0,.16,zc,L2*2,.1,4.2,{edge:false});for(const s of[-.72,.72])box(M.L.ground,'rail',0,.3,zc+s,L2*2,.16,.14,{edge:false})}
 for(let i=0;i<1400;i++){const x=-L2+R()*L2*2,z=(R()<.5?-8:8)+(R()-.5)*3.6;inst(M.L.land,'reed',x,.55,z,.3,1,.3)}
 const ch=curve(Array.from({length:18},(_,k)=>{const x=-L2+k*L2*2/17;return[x,3*Math.sin(x/38)]}),220);ribbon(M.L.water,ch,3.4,()=>.2,'water');
 for(const zc of[-17,17])box(M.L.ground,'site',0,.14,zc,L2*2,.1,5,{edge:false});
 for(let x=-L2+20;x<L2;x+=60)box(M.L.building,'timber',x,.6,3*Math.sin(x/38),2.4,.25,6);
 for(let x=-L2;x<=L2;x+=7){tree(x,-13+(R()-.5)*2,.85);tree(x,13+(R()-.5)*2,.85);if(R()<.4)tree(x,(R()<.5?-3:3),.7)}
 const ops=[-200,0,200];ops.forEach((x,i)=>{box(M.L.ground,'road',x,.11,0,12,.12,200,{edge:false});ZQ('Opening '+(i+1),x,0,12,PW,'every 200 m')});
 box(M.L.ground,'road',0,.07,-28,L2*2,.12,10,{edge:false});box(M.L.ground,'road',0,.07,28,L2*2,.12,10,{edge:false});cars(16,-L2,L2,-28);cars(16,-L2,L2,28);
 for(const [a,b] of[[-L2,-208],[-192,-8],[8,192],[208,L2]]){rowhouses(a,b,-33,-1,'dutch',{d:10,fmin:3,fvar:2});rowhouses(a,b,33,1,'dutch',{d:10,fmin:3,fvar:2})}
 for(const [a,b] of[[-L2,-208],[-192,-8],[8,192],[208,L2]]){rowhouses(a,b,-58,1,'dutch',{d:10,fmin:2,fvar:2});rowhouses(a,b,58,-1,'dutch',{d:10,fmin:2,fvar:2})}
 people(140,0,0,L2*2,30);for(let k=0;k<30;k++){const x=-L2+R()*L2*2;inst(M.L.land,'bike',x,.55,R()<.5?-8:8,1.75,1.1,.06)}lamps(-L2,L2,-17,30);lamps(-L2,L2,17,30);
 ZQ('Linear park · 700 m of 2.4 km',0,0,L2*2,PW,null,4);ZQ('Stormwater channel',-120,3*Math.sin(-120/38),40,4,'3.4 m wide');
 context(380,600,30,8,20);M.R1=L2*.55;M.cy=3};

return function(p,R){M=K.M;gen(p,R);};
});
