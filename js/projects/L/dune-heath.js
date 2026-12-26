/* Debnath Studio · Dune Heath (dune-heath) · project model, redesigned.
   Coastal dunes near Esbjerg: 85% of the 1950s pine plantation felled, sand re-exposed, heath and grey dunes
   returning, the native oak and birch kept, sheep and cattle grazing to keep it open. A raised boardwalk crosses
   from the entrance and car park over the heath to a viewing deck on the highest dune and down to the beach. */
Studio.register('dune-heath',function(K){'use strict';
const {ZQ,animals,carpark,curve,inst,meadow,ribbon,sea,terrain,tree,troad,boardwalk,bldg,box,people,asset,pickA,AGEO,T}=K;
let M;
const gen=(p,R)=>{const W=520,D=340,SZ=120;
 M.hf=(x,z)=>{const dune=Math.max(0,1-Math.abs(z-60)/55)*(5+4*Math.sin(x/23)*Math.cos(x/57+z/31))+Math.max(0,1-Math.abs(z-95)/18)*3*Math.abs(Math.sin(x/19));
  return 2+dune+1.4*Math.sin(x/37+z/29)*Math.cos(z/41)-(z>100?(z-100)*.13:0)};
 const SP=[[-80,-20,26,12],[60,10,20,10],[150,-40,24,11],[-10,-80,18,9]],scr=(x,z)=>SP.some(([a,b,c,d])=>((x-a)/c)**2+((z-b)/d)**2<1);
 const heath=(x,z)=>{const n=Math.sin(x/9.3)*Math.cos(z/11.7)+Math.sin(x/23+z/17)*.6;return n};
 terrain(W,D,170,110,M.hf,(x,y,z)=>{if(z>100)return 0xe6d8b0;if(z>40){const n=heath(x,z);return n>.6?0xc8bb92:n>-.2?0xa8a67a:0x8f8c62}
  if(scr(x,z))return 0xe2d4a8;const n=heath(x,z);return n>.9?0x9c8c66:n>.25?0x7d6872:n>-.4?0x5f6242:0x857256});
 sea(SZ+2);
 /* grey and white dunes: marram tufts */
 if(AGEO.grass_tuft)for(let i=0;i<520;i++){const x=-W/2+R()*W,z=40+R()*70;asset('grass_tuft',x,M.hf(x,z),z,R()*6,1+R()*.6,0xa8a670)}
 /* heath: heather, crowberry, wildflowers */
 meadow(0,-40,W-40,140,520);if(AGEO.shrub_round)for(let i=0;i<160;i++){const x=-W/2+20+R()*(W-40),z=-120+R()*150;asset('shrub_round',x,M.hf(x,z),z,R()*6,.5+R()*.4,pickA(R,[0x6e5266,0x4f5a3a,0x7a6a4a]))}
 /* remaining native woodland and the felled plantation */
 M.tc=[0x3f6a35,0x4c7a3e,0x2f5a2c];for(let i=0;i<90;i++){const x=-250+R()*130,z=-160+R()*70;tree(x,z,1+R()*.3,pickA(R,['tree_oak','tree_birch','tree_oak']))}
 ZQ('Native oak and birch · kept',-190,-125,130,70,'12 ha',10);
 for(let i=0;i<140;i++){const x=-60+R()*300,z=-150+R()*120,y=M.hf(x,z);inst(M.L.land,'trunk',x,y+.25,z,.55,.5,.55,0,0x8a6a4a)}
 for(let i=0;i<16;i++){const x=180+R()*70,z=-150+R()*40;tree(x,z,1.1,'pine')}ZQ('Felled pine plantation · stumps left',120,-90,300,120,'85% removed',10);
 /* bare sand scraped open for dune plants and insects */
 ZQ('Sand scraped open',60,10,40,20,null,10);
 /* grazing */
 animals(46,20,-40,360,120,0xf2efe8,.75);animals(14,-40,-110,140,40,0x5a3a28,1.15);ZQ('Grazed by sheep and cattle',20,-40,360,120,null,12);
 /* raised boardwalk: entrance → heath → dune deck → beach */
 const path=curve([[-160,-150],[-120,-90],[-60,-50],[0,-10],[40,30],[70,58],[90,104]],80);
 ribbon(M.L.building,path,2.6,(x,z)=>M.hf(x,z)+.9,'timber');for(let i=0;i<path.length;i+=2){const v=path[i],y=M.hf(v.x,v.z);inst(M.L.building,'post',v.x,y+.45,v.z,.2,.9,.2)}
 const top=[70,58],ty=M.hf(top[0],top[1])+1.2;box(M.L.building,'timber',top[0],ty,top[1],14,.3,10).userData.unit={t:'Viewing deck',s:'On the highest dune · 360° over heath and sea'};
 for(const [a,b] of[[-7,-5],[7,-5],[-7,5],[7,5]])box(M.L.building,'timber',top[0]+a,ty/2,top[1]+b,.3,ty,.3,{edge:false});people(12,top[0],top[1],12,8,{y:ty+.2});
 ZQ('Boardwalk · 2.2 km',-40,-40,10,10,null,8);
 people(30,0,-10,200,160);people(60,0,112,W-60,10,{y:.6});
 /* entrance, visitor shelter and car park */
 bldg({x:-185,z:-160,w:18,d:9,fl:1,fh:4,cat:'cafe',mat:'timber',win:'tall',balc:'none',roof:'green',name:'Visitor shelter · toilets and map',label:true,y0:M.hf(-185,-160)});
 M.R1=260;M.cy=4};
const pass1=()=>{troad(curve([[-260,-176],[0,-174],[260,-178]],60));carpark(-130,-166,44,14,12)};
return function(p,R){M=K.M;gen(p,R);pass1(p,R);};
});
