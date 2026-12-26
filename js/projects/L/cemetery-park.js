/* Debnath Studio · Cemetery Park (cemetery-park) · project model, redesigned.
   A gridded 1920s cemetery in Aarhus opened up as a quiet park: grave fields kept and framed by clipped hedges,
   every other field softened with meadow and birch groves, a lime avenue to the chapel and memorial garden,
   a new pond with a deck, benches everywhere, and five new gates in the brick wall. */
Studio.register('cemetery-park',function(K){'use strict';
const {P_,ZQ,box,bldg,cars,ground,inst,meadow,people,pond,road,tree,lampAt,asset,context,pickA,AGEO}=K;
let M;
const X0=-150,X1=150,Z0=-115,Z1=115,XS=[-150,-78,-6,6,78,150],ZS=[-115,-62,-4,4,58,115];
const gen=(p,R)=>{ground();M.tc=[0x3f6a35,0x4c7a3e,0x5a8546];
 box(M.L.ground,'lawn',0,.06,0,X1-X0,.1,Z1-Z0,{edge:false,use:'green'});
 /* brick wall with five new gates */
 const GATES={s:[-100,0,100],w:[0],e:[0]};
 const wall=(side,a0,a1,fix,isX)=>{const g=(GATES[side]||[]).filter(v=>v>a0&&v<a1).sort((a,b)=>a-b);let a=a0;for(const v of[...g,a1+6]){const b=Math.min(v-3,a1);if(b>a){const L=b-a,c=(a+b)/2;box(P_(),'brick',isX?c:fix,1.1,isX?fix:c,isX?L:.6,2.2,isX?.6:L)}a=v+3}
  for(const v of g){for(const s of[-1,1])box(P_(),'brick',isX?v+s*3.3:fix,1.5,isX?fix:v+s*3.3,isX?.9:.9,3,isX?.9:.9);ZQ('New gate',isX?v:fix,isX?fix:v,6,2)}};
 wall('s',X0,X1,Z1,true);wall('n',X0,X1,Z0,true);wall('w',Z0,Z1,X0,false);wall('e',Z0,Z1,X1,false);
 /* path grid: lime avenue to the chapel, cross axis, gravel paths */
 box(M.L.ground,'path',0,.14,0,10,.08,Z1-Z0,{edge:false});box(M.L.ground,'path',0,.14,0,X1-X0,.08,8,{edge:false});
 for(const x of[-78,78])box(M.L.ground,'path',x,.14,0,4,.08,Z1-Z0,{edge:false});for(const z of[-62,58])box(M.L.ground,'path',0,.14,z,X1-X0,.08,4,{edge:false});
 for(const g of GATES.s)if(g)box(M.L.ground,'path',g,.14,(Z1+58)/2,4,.08,Z1-58,{edge:false});
 for(let z=Z0+14;z<Z1;z+=9)for(const s of[-1,1])tree(s*6.5,z,1,'tree_lime',.1);
 for(let x=X0+8;x<X1;x+=20)for(const z of[-4,4])lampAt(x,.1,z>0?6:-6,0,'lamp_park');
 /* fields: grave fields alternate with meadow and birch groves */
 let k=0;for(let i=0;i<XS.length-1;i++){if(i===2)continue;for(let j=0;j<ZS.length-1;j++){if(j===2)continue;const a=XS[i]+(i===3?0:3),b=XS[i+1]-(i===1?0:3),c=ZS[j]+(j===3?0:3),d=ZS[j+1]-(j===1?0:3);
   const cx=(a+b)/2,cz=(c+d)/2,w=b-a-6,dd=d-c-6,kind=(i===1&&j===0)?'chapel':(i===3&&j===3)?'pond':((i+j)%2===0?'graves':'meadow');k++;
   if(kind==='graves'){for(const [x,z,ww,dz] of[[cx,cz-dd/2,w,.9],[cx,cz+dd/2,w,.9],[cx-w/2,cz,.9,dd],[cx+w/2,cz,.9,dd]])box(M.L.land,'hedge',x,.55,z,ww,1.1,dz,{edge:false});
    for(let z=cz-dd/2+3;z<cz+dd/2-2;z+=2.6)for(let x=cx-w/2+2.5;x<cx+w/2-2;x+=1.7){if(R()<.12)continue;inst(P_(),'stone',x,.45+R()*.15,z,.62,.8+R()*.4,.18,(R()-.5)*.08,pickA(R,[0xb8b4ac,0x9a968e,0x6c6a66,0xcac4b8,0x4a4a48]))}
    for(let t=0;t<4;t++)tree(cx+(R()-.5)*w*.8,cz+(R()-.5)*dd*.8,.8,'tree_cypress',.1);ZQ('Grave field · kept',cx,cz,w,dd)}
   else if(kind==='meadow'){meadow(cx,cz,w,dd,240);for(let t=0;t<26;t++)tree(cx+(R()-.5)*w*.9,cz+(R()-.5)*dd*.9,.95,'birch',.1);if(AGEO.wildflowers)for(let t=0;t<40;t++)asset('wildflowers',cx+(R()-.5)*w,.1,cz+(R()-.5)*dd,R()*6,1,0x7a9a50);
    box(M.L.ground,'path',cx,.13,cz,w*.9,.06,1.6,{edge:false,ry:.35});ZQ('Meadow and birch grove',cx,cz,w,dd)}
   else if(kind==='pond'){pond(cx,cz,w*.38,dd*.32,.13);box(P_(),'timber',cx-w*.18,.5,cz+dd*.24,16,.2,4);for(let t=0;t<12;t++)tree(cx+Math.cos(t*.52)*w*.46,cz+Math.sin(t*.52)*dd*.42,.9,'tree_willow',.1);
    if(AGEO.reeds_clump)for(let t=0;t<30;t++){const a=R()*6.28;asset('reeds_clump',cx+Math.cos(a)*w*.37,.1,cz+Math.sin(a)*dd*.31,R()*6,1,0x8a9a5a)}ZQ('Pond · 0.4 ha',cx,cz,w,dd)}
   else{/* chapel and memorial garden */bldg({x:cx,z:cz-dd*.15,w:16,d:26,fl:1,fh:8,cat:'church',mat:'brick',col:0x8c3f2f,win:'tall',balc:'none',roof:'gable',name:'Chapel · 1926, restored',label:true});
    box(M.L.ground,'stone',cx,.15,cz+dd*.32,w*.8,.08,dd*.3,{edge:false});for(let t=0;t<6;t++)asset('planter_box',cx-w*.3+t*w*.12,.2,cz+dd*.32,0,1,0x5d8a4c);ZQ('Memorial garden',cx,cz+dd*.32,w*.8,dd*.3)}
   if(AGEO.bench_timber)for(let t=0;t<3;t++)asset(R()<.5?'bench_timber':'bench_backless',cx-w/2+6+t*(w-12)/2,.1,cz+(j<2?dd/2+2.2:-dd/2-2.2),0)}}
 people(70,0,0,280,220);
 /* streets around and the neighbourhood */
 road(0,Z1+12,420,9,{walk:true});road(0,Z0-12,420,9,{walk:true});road(X0-12,0,9,280,{walk:true});road(X1+12,0,9,280,{walk:true});cars(10,-200,200,Z1+12,0,{lane:2.2});cars(8,-200,200,Z0-12,0,{lane:2.2});
 for(let x=-200;x<=200;x+=12)for(const z of[Z1+19,Z0-19])tree(x,z,.85,'tree_lime');
 context(230,420,40,8,18);M.R1=170;M.cy=3};
return function(p,R){M=K.M;gen(p,R);};
});
