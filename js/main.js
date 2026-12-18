import * as THREE from '../vendor/three.module.js';
import {OrbitControls} from '../vendor/jsm/OrbitControls.js';
import {GLTFLoader} from '../vendor/jsm/GLTFLoader.js';
import {MODELS} from './models.js';
import {A} from './audio.js';
import {build} from './placeholders.js';

/* ============ البيانات (مرتبطة بمعرّف الحيوان) ============ */
const $=s=>document.querySelector(s),P=$('#panel'),BUB=$('#bubble'),OV=$('#ov');
const GR={mammal:{n:'الثَّدْيِيَّاتُ',t:'تَتَنَفَّسُ بِالرِّئَتَيْنِ وَتَلِدُ صِغَارًا وَتُرْضِعُهَا'},fish:{n:'الأَسْمَاكُ',t:'تَتَنَفَّسُ بِالخَيَاشِيمِ وَلَهَا قُشُورٌ'},amph:{n:'البَرْمَائِيَّاتُ',t:'جِلْدُهَا رَطْبٌ بِلَا قُشُورٍ وَتَبِيضُ فِي المَاءِ'},rept:{n:'الزَّوَاحِفُ',t:'جِلْدُهَا جَافٌّ بِقُشُورٍ وَتَبِيضُ عَلَى اليَابِسَةِ'}};
const TOOLS={cover:['🧥','غِطَاءُ الجِسْمِ','#ffc83d'],breath:['🫁','طَرِيقَةُ التَّنَفُّسِ','#19e3c3'],repro:['🥚','طَرِيقَةُ التَّكَاثُرِ','#ff9ad5'],spine:['🦴','العَمُودُ الفَقَرِيُّ','#9dff7a']};
const DEC={color:['🎨','اللَّوْنُ','#9fb'],habitat:['🌍','مَكَانُ العَيْشِ','#9fb']};
const SP='لَهُ عَمُودٌ فَقَرِيٌّ.';
const AN=[
 {id:'dolphin',n:'الدُّلْفِينَ',g:'mammal',key:['breath','repro'],claimG:'fish',claim:'الدُّلْفِينُ سَمَكَةٌ لِأَنَّهُ يَعِيشُ فِي المَاءِ!',why:'العَيْشُ فِي المَاءِ لَا يَكْفِي لِلتَّصْنِيفِ! الدُّلْفِينُ يَتَنَفَّسُ بِالرِّئَتَيْنِ وَيُرْضِعُ صَغِيرَهُ.',
  ev:{cover:'جِلْدُهُ أَمْلَسُ وَنَاعِمٌ.',breath:'يَتَنَفَّسُ الهَوَاءَ بِرِئَتَيْنِ مِنْ فَتْحَةٍ فَوْقَ رَأْسِهِ.',repro:'تَلِدُ الأُمُّ صَغِيرًا حَيًّا وَتُرْضِعُهُ حَلِيبًا.',spine:SP,color:'لَوْنُهُ رَمَادِيٌّ.',habitat:'يَعِيشُ فِي البَحْرِ.'}},
 {id:'shark',n:'القِرْشَ',g:'fish',key:['breath','cover'],claimG:'mammal',claim:'القِرْشُ مِنَ الثَّدْيِيَّاتِ لِأَنَّهُ يُشْبِهُ الدُّلْفِينَ!',why:'التَّشَابُهُ فِي الشَّكْلِ لَا يَكْفِي! لِلْقِرْشِ خَيَاشِيمُ وَقُشُورٌ.',
  ev:{cover:'جِلْدُهُ مُغَطًّى بِقُشُورٍ صَغِيرَةٍ.',breath:'يَتَنَفَّسُ بِالخَيَاشِيمِ تَحْتَ المَاءِ.',repro:'كَثِيرٌ مِنْ أَنْوَاعِهِ يَخْرُجُ مِنْ بَيْضٍ.',spine:SP,color:'لَوْنُهُ رَمَادِيٌّ مَائِلٌ لِلأَزْرَقِ.',habitat:'يَعِيشُ فِي البَحْرِ.'}},
 {id:'salamander',n:'السَّمَنْدَلَ',g:'amph',key:['cover','repro'],claimG:'rept',claim:'السَّمَنْدَلُ مِنَ الزَّوَاحِفِ لِأَنَّ شَكْلَهُ مِثْلُ السَّحْلِيَّةِ!',why:'الشَّكْلُ المُتَشَابِهُ لَا يَكْفِي! جِلْدُ السَّمَنْدَلِ رَطْبٌ بِلَا قُشُورٍ.',
  ev:{cover:'جِلْدُهُ رَطْبٌ أَمْلَسُ بِلَا قُشُورٍ.',breath:'صَغِيرُهُ يَتَنَفَّسُ بِالخَيَاشِيمِ، وَالكَبِيرُ بِالرِّئَتَيْنِ وَجِلْدِهِ.',repro:'تَضَعُ الأُمُّ بَيْضًا فِي المَاءِ.',spine:SP,color:'لَوْنُهُ أَسْوَدُ بِبُقَعٍ صَفْرَاءَ.',habitat:'يَعِيشُ قُرْبَ المَاءِ.'}},
 {id:'lizard',n:'السَّحْلِيَّةَ',g:'rept',key:['cover','repro'],claimG:'amph',cmp:2,claim:'السَّحْلِيَّةُ وَالسَّمَنْدَلُ مِنَ المَجْمُوعَةِ نَفْسِهَا لِأَنَّ شَكْلَهُمَا مُتَشَابِهٌ!',why:'جِلْدُ السَّحْلِيَّةِ جَافٌّ بِقُشُورٍ، وَجِلْدُ السَّمَنْدَلِ رَطْبٌ: مَجْمُوعَتَانِ مُخْتَلِفَتَانِ!',
  ev:{cover:'جِلْدُهَا جَافٌّ مُغَطًّى بِقُشُورٍ.',breath:'تَتَنَفَّسُ بِالرِّئَتَيْنِ.',repro:'تَضَعُ الأُمُّ بَيْضًا عَلَى اليَابِسَةِ.',spine:SP,color:'لَوْنُهَا أَخْضَرُ.',habitat:'تَعِيشُ عَلَى اليَابِسَةِ.'}}];
const VIS=[
 {e:'🐦',n:'طَائِرٌ',t:'لَهُ رِيشٌ وَجَنَاحَانِ وَعَمُودٌ فَقَرِيٌّ.',a:'bird',w:'الطَّائِرُ لَهُ رِيشٌ وَعَمُودٌ فَقَرِيٌّ، فَهُوَ مِنَ الطُّيُورِ.'},
 {e:'🐞',n:'حَشَرَةٌ',t:'لَهَا سِتُّ أَرْجُلٍ وَلَيْسَ لَهَا عَمُودٌ فَقَرِيٌّ.',a:'insect',w:'سِتُّ أَرْجُلٍ بِلَا عَمُودٍ فَقَرِيٍّ: هَذِهِ حَشَرَةٌ.'},
 {e:'🪼',n:'قِنْدِيلُ البَحْرِ',t:'جِسْمُهُ رَخْوٌ، بِلَا عَمُودٍ فَقَرِيٍّ وَبِلَا أَرْجُلٍ.',a:'other',w:'بِلَا عَمُودٍ فَقَرِيٍّ وَلَيْسَ حَشَرَةً: هُوَ مِنَ اللَّافَقَارِيَّاتِ الأُخْرَى.'},
 {e:'🪱',n:'دُودَةُ الأَرْضِ',t:'جِسْمُهَا رَخْوٌ طَوِيلٌ، بِلَا عَمُودٍ فَقَرِيٍّ وَبِلَا أَرْجُلٍ.',a:'other',w:'لَيْسَ لَهَا عَمُودٌ فَقَرِيٌّ وَلَا سِتُّ أَرْجُلٍ: هِيَ مِنَ اللَّافَقَارِيَّاتِ الأُخْرَى.'}];
const VO={bird:'🐦 طُيُورٌ',insect:'🐞 حَشَرَاتٌ',other:'🪱 لَافَقَارِيَّاتٌ أُخْرَى'};
const LET=['ح','ي','و','ا','ن'];

/* ============ المشهد ============ */
const cv=$('#c'),R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,2));
const S=new THREE.Scene(),BG=new THREE.Color(0x06403c);S.background=BG;S.fog=new THREE.Fog(0x06403c,14,40);
const cam=new THREE.PerspectiveCamera(50,1,.1,100);cam.position.set(0,2.8,6.4);
const ctl=new OrbitControls(cam,cv);Object.assign(ctl,{enablePan:false,minDistance:5.5,maxDistance:9.5,minPolarAngle:1.05,maxPolarAngle:1.52,minAzimuthAngle:-0.65,maxAzimuthAngle:0.65,enableDamping:true,autoRotateSpeed:.9});ctl.target.set(0,2.6,0);
const hemi=new THREE.HemisphereLight(0xcffff0,0x0b4a40,1.25),sun=new THREE.DirectionalLight(0xffffff,1.6);sun.position.set(4,8,5);
const pT=new THREE.PointLight(0x19e3c3,40,16),pG=new THREE.PointLight(0xffc83d,30,14);pT.position.set(-4,4,2);pG.position.set(4,3,3);S.add(hemi,sun,pT,pG);
const M=(c,e=0,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.45,metalness:.2,emissive:e,emissiveIntensity:e?1:0,...o});
const lab=new THREE.Group();S.add(lab);
const add=(g,m,x=0,y=0,z=0)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);lab.add(o);return o};
add(new THREE.CircleGeometry(16,64),M(0x0a5249,0,{metalness:.5,roughness:.3})).rotation.x=-Math.PI/2;
[3,5.5,8].forEach((r,i)=>{const o=add(new THREE.RingGeometry(r,r+.07,96),M(0x19e3c3,0x19e3c3),0,.02,0);o.rotation.x=-Math.PI/2});
add(new THREE.SphereGeometry(24,32,16),new THREE.MeshBasicMaterial({color:0x0a5a52,side:THREE.BackSide}));
for(let i=0;i<8;i++){const a=i/8*6.283,x=Math.sin(a)*11,z=-Math.cos(a)*11;
 const p=add(new THREE.CylinderGeometry(.5,.6,7,16),M(0x0e6b5f),x,3.5,z);
 [1.5,4,6.3].forEach(y=>add(new THREE.TorusGeometry(.56,.06,8,24),M(0xffc83d,0xffc83d),x,y,z).rotation.x=Math.PI/2);
 if(i%2==0){const w=add(new THREE.PlaneGeometry(4,3),M(0x7dff8a,0x19e3c3,{transparent:true,opacity:.25}),Math.sin(a+.4)*13,3.5,-Math.cos(a+.4)*13);w.lookAt(0,3.5,0)}}
add(new THREE.CylinderGeometry(1.9,2.2,.6,48),M(0x0f7a6b,0,{metalness:.6}),0,.3,0);
add(new THREE.TorusGeometry(1.95,.08,10,64),M(0xffc83d,0xffc83d),0,.62,0).rotation.x=Math.PI/2;
add(new THREE.CylinderGeometry(1.85,1.85,3.9,48,1,true),M(0x9dfff0,0x19e3c3,{transparent:true,opacity:.045,depthWrite:false,side:THREE.DoubleSide}),0,2.6,0);
add(new THREE.CylinderGeometry(2.1,2.1,.2,48),M(0x0f7a6b,0,{metalness:.6}),0,4.6,0);
const beam=add(new THREE.TorusGeometry(1.8,.05,8,64),new THREE.MeshBasicMaterial({color:0x19e3c3,transparent:true}),0,.7,0);beam.rotation.x=Math.PI/2;beam.visible=false;beam.userData.t=1;
const beamDisc=add(new THREE.CircleGeometry(1.8,48),new THREE.MeshBasicMaterial({color:0x19e3c3,transparent:true,opacity:.2,side:THREE.DoubleSide}),0,.7,0);beamDisc.rotation.x=Math.PI/2;beamDisc.visible=false;
// روبوت
const robot=new THREE.Group();robot.position.set(-3.8,0,1.4);robot.rotation.y=.7;S.add(robot);
const rb=(g,m,x,y,z)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);robot.add(o);return o};
const body=rb(new THREE.SphereGeometry(.55,24,16),M(0xeafff8),0,1.1,0);body.scale.y=1.15;
rb(new THREE.TorusGeometry(.5,.05,8,32),M(0xffc83d,0xffc83d),0,1.05,0).rotation.x=Math.PI/2;
rb(new THREE.SphereGeometry(.42,24,16),M(0xeafff8),0,1.95,0);
const visor=rb(new THREE.SphereGeometry(.34,20,12),M(0x06302c),0,1.97,.14);visor.scale.set(1.05,.65,.7);
const eyeM=new THREE.MeshBasicMaterial({color:0x19e3c3});[-.13,.13].forEach(x=>rb(new THREE.SphereGeometry(.07,12,8),eyeM,x,1.98,.34));
rb(new THREE.CylinderGeometry(.02,.02,.35),M(0xaaaaaa),0,2.55,0);const ant=rb(new THREE.SphereGeometry(.07,10,8),M(0xffc83d,0xffc83d),0,2.75,0);
[-.65,.65].forEach(x=>rb(new THREE.SphereGeometry(.14,12,8),M(0x19e3c3,0x19e3c3),x,1.0,0));
const base=rb(new THREE.ConeGeometry(.4,.5,20),new THREE.MeshBasicMaterial({color:0x19e3c3,transparent:true,opacity:.6}),0,.3,0);base.rotation.x=Math.PI;
const mood=c=>eyeM.color.set(c);
// شاشات
function screen(w,h,x,y,z,ry){const c=document.createElement('canvas');c.width=w*160;c.height=h*160;const t=new THREE.CanvasTexture(c),m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}));m.position.set(x,y,z);m.rotation.y=ry;lab.add(m);const f=new THREE.Mesh(new THREE.PlaneGeometry(w+.2,h+.2),M(0xffc83d,0xffc83d));f.position.set(x,y,z-.02);f.rotation.y=ry;lab.add(f);return{c,t}}
const scr=screen(5,2,0,4,-7,0),scr2=screen(2.4,1.6,6.5,2.6,-3.5,-.9);
function drawScr(){const x=scr.c.getContext('2d'),W=scr.c.width,H=scr.c.height;x.fillStyle='#032a28';x.fillRect(0,0,W,H);x.fillStyle='#19e3c3';x.font='bold 56px Tahoma';x.textAlign='center';x.fillText('الشِّيفْرَةُ السِّرِّيَّةُ',W/2,80);
 for(let i=0;i<5;i++){const cx=W-(i+.5)*W/5,on=st.code.length>i;x.strokeStyle=on?'#ffc83d':'#19e3c3';x.lineWidth=5;x.strokeRect(cx-55,120,110,130);x.fillStyle=on?'#ffc83d':'#19e3c366';x.font='bold 90px Tahoma';x.fillText(on?LET[i]:'؟',cx,215)}scr.t.needsUpdate=true}
function drawScr2(t){const x=scr2.c.getContext('2d'),W=scr2.c.width,H=scr2.c.height;x.fillStyle='#032a28';x.fillRect(0,0,W,H);for(let i=0;i<14;i++){const h=(Math.sin(t*2+i)*.5+.5)*H*.7+10;x.fillStyle=i%2?'#19e3c3':'#7dff8a';x.fillRect(20+i*(W-40)/14,H-h-10,(W-40)/14-6,h)}scr2.t.needsUpdate=true}
// فقاعات
const bp=new Float32Array(300);for(let i=0;i<100;i++){bp[i*3]=(Math.random()-.5)*20;bp[i*3+1]=Math.random()*8;bp[i*3+2]=(Math.random()-.5)*20}
const bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.BufferAttribute(bp,3));const bubs=new THREE.Points(bg,new THREE.PointsMaterial({color:0xffc83d,size:.09,transparent:true,opacity:.8}));S.add(bubs);
let conf=null;

/* ============ المجسمات ============ */
const holder=new THREE.Group();holder.position.y=2.6;S.add(holder);const cache={};let cur=null,popT=1;
function fit(obj,cfg){const g=new THREE.Group(),i=new THREE.Group();i.add(obj);g.add(i);i.rotation.set(...cfg.rotation.map(d=>d*Math.PI/180));
 obj.traverse(o=>{if(o.isMesh){o.frustumCulled=false;if(o.isSkinnedMesh){o.skeleton.update();o.computeBoundingBox();o.computeBoundingSphere();}}});
 g.updateMatrixWorld(true);let b=new THREE.Box3().setFromObject(i,true);const d=b.getSize(new THREE.Vector3()).length();if(!Number.isFinite(d)||d<1e-8)throw Error('Invalid model bounds');i.scale.setScalar(cfg.size*cfg.scale/d);g.updateMatrixWorld(true);b=new THREE.Box3().setFromObject(i,true);i.position.sub(b.getCenter(new THREE.Vector3()));g.position.set(...cfg.position);return g}
function getAnimal(id){if(cache[id])return cache[id];const cfg=MODELS[id],w=new THREE.Group();cache[id]=w;w.add(fit(build(id,M),cfg));
 if(cfg.file)new GLTFLoader().load(cfg.file,gl=>{try{const fitted=fit(gl.scene,cfg);w.clear();w.add(fitted)}catch(e){console.warn(cfg.file,e)}},undefined,e=>console.warn('تعذّر تحميل',cfg.file,e));return w}
function showAnimal(id){if(cur)holder.remove(cur);cur=id?getAnimal(id):null;if(cur){holder.rotation.set(0,0,0);holder.add(cur);popT=0}}

/* ============ الحالة والتحكم ============ */
let st,sel=null,busy=false;
const shuffle=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
const say=(t,m='')=>{BUB.textContent='🤖 '+t;BUB.className=m;mood(m=='bad'?0xff7a5c:m=='ok'?0x7dff8a:0x19e3c3)};
function slots(){$('#slots').innerHTML=LET.map((l,i)=>`<div class="slot ${st.code.length>i?'on':''}">${st.code.length>i?l:'؟'}</div>`).join('');drawScr()}
function reset(){st={i:0,sc:new Set(),code:[],first:0,tot:0,pl:{},cards:[],ch:{},v:0};OV.innerHTML='';P.innerHTML='';BG.set(0x06403c);S.fog.color.set(0x06403c);hemi.color.set(0xcffff0);if(conf){S.remove(conf);conf=null}showAnimal(null);slots();intro()}
function intro(){say('أَهْلًا يَا مُسْتَكْشِفُ! أَصَابَ الخَلَلُ جِهَازَ التَّصْنِيفِ، وَصِرْتُ أُخْطِئُ فِي تَصْنِيفِ الحَيَوَانَاتِ!','bad');
 OV.innerHTML=`<div class=big><h1>🧬 شِيفْرَةُ الحَيَوَانِ</h1><p>فَحَصَ المُسْتَكْشِفُ الأَدِلَّةَ، وَصَحِّحْ أَخْطَاءَ الرُّوبُوتِ، وَاجْمَعْ أَجْزَاءَ الشِّيفْرَةِ لِإِعَادَةِ تَشْغِيلِ المُخْتَبَرِ!</p><button class=go data-a=start>ابْدَأِ المُهِمَّةَ ◀</button></div>`}
const ACT={
 start(){A.start();OV.innerHTML='';A.fix();beginAnimal()},
 tool(k){if(busy)return;busy=true;const a=AN[st.i];A.scan();beam.userData={t:0,c:TOOLS[k][2]};say('جَارٍ المَسْحُ…');setTimeout(()=>{st.sc.add(k);A.found();busy=false;say('وَجَدْنَا دَلِيلًا! اِفْحَصْ أَدَاةً أُخْرَى.','ok');scanUI()},1100)},
 toSort(){st.cards=shuffle([...st.sc,'color','habitat']);st.pl={};sel=null;sortUI('')},
 zone(z){if(sel)place(sel,z)},
 chk(){const a=AN[st.i];let bad=null;for(const id of st.cards){const z=st.pl[id],dec=!!DEC[id];if(dec&&z=='A'){bad=[id,id=='color'?'اللَّوْنُ لَا يَكْفِي: حَيَوَانَاتٌ مِنْ مَجْمُوعَاتٍ مُخْتَلِفَةٍ قَدْ تَتَشَابَهُ فِي اللَّوْنِ.':'مَكَانُ العَيْشِ لَا يَكْفِي: الدُّلْفِينُ وَالقِرْشُ يَعِيشَانِ فِي المَاءِ لَكِنَّهُمَا مِنْ مَجْمُوعَتَيْنِ!'];break}
   if(!dec&&z=='D'){bad=[id,'هَذَا الدَّلِيلُ يُسَاعِدُنَا فِي التَّصْنِيفِ، فَضَعْهُ فِي جِهَازِ التَّحْلِيلِ.'];break}}
  if(bad){A.bad();say('فِكْرَةٌ جَيِّدَةٌ! لَكِنْ رَاجِعْ هَذَا الدَّلِيلَ.','bad');delete st.pl[bad[0]];sortUI(bad[1])}
  else{A.fix();say('تَحْلِيلٌ رَائِعٌ! الآنَ سَنَكْتَشِفُ خَطَأَ الرُّوبُوتِ.','ok');st.ch={step:'g',out:[],hint:0,tries:0,pick:[],wt:0};setTimeout(()=>{say(a.claim,'bad');chUI('')},900)}},
 grp(k){const a=AN[st.i],c=st.ch;if(k==a.g){if(!c.tries)st.first++;st.tot++;A.fix();c.step='w';c.pick=[];c.msg='';say('أَحْسَنْتَ! الآنَ بَرِّرْ تَصْنِيفَكَ.','ok');chUI('')}
  else{c.tries++;A.bad();c.out.push(k);const m=k==a.claimG?a.why:`لَيْسَتْ مِنَ ${GR[k].n}: ${GR[k].t}. وَلَكِنَّ ${a.ev[a.key[0]]}`;say('لَمْ تَنْجَحِ البَرْمَجَةُ بَعْدُ، حَاوِلْ مَرَّةً أُخْرَى!','bad');chUI(m)}},
 hint(){const a=AN[st.i],c=st.ch;c.hint++;A.pick();if(c.hint>=3){const o=Object.keys(GR).filter(k=>k!=a.g&&!c.out.includes(k));if(o.length>1)c.out.push(o[0])}chUI('')},
 opt(id){const p=st.ch.pick,i=p.indexOf(id);i<0?p.length<2&&p.push(id):p.splice(i,1);A.pick();chUI('')},
 why(){const a=AN[st.i],c=st.ch,p=c.pick,ok=a.key.every(k=>p.includes(k));
  if(ok){A.fix();setTimeout(()=>A.code(),300);say('تَمَّتْ إِعَادَةُ البَرْمَجَةِ! الرُّوبُوتُ صَارَ يُصَنِّفُ صَحِيحًا.','ok');idCard()}
  else{A.bad();c.wt++;const dec=p.find(k=>DEC[k]),sp=p.includes('spine');c.pick=[];chUI(dec?(dec=='color'?'اللَّوْنُ لَا يُحَدِّدُ المَجْمُوعَةَ.':'مَكَانُ العَيْشِ لَا يُحَدِّدُ المَجْمُوعَةَ.')+' اخْتَرْ صِفَاتِ الجِسْمِ.':sp?'العَمُودُ الفَقَرِيُّ مَوْجُودٌ فِي كُلِّ هَذِهِ المَجْمُوعَاتِ، فَلَا يُمَيِّزُ وَاحِدَةً مِنْهَا.':'دَلِيلٌ صَحِيحٌ لَكِنَّهُ لَا يَكْفِي لِتَحْدِيدِ '+GR[a.g].n+'. اخْتَرْ دَلِيلَيْنِ يَخُصَّانِهَا.')}},
 next(){OV.innerHTML='';st.i++;st.sc=new Set();st.i<4?beginAnimal():visual()},
 vis(k){const v=VIS[st.v];if(!st.vt)st.tot++;if(k==v.a){if(!st.vt)st.first++;st.vt=0;A.fix();say('صَحِيحٌ! '+v.w,'ok');P.querySelectorAll('button').forEach(b=>b.disabled=true);st.v++;if(st.v<4)setTimeout(visUI,1800);else{setTimeout(()=>{A.code();st.code.push(LET[4]);slots();P.innerHTML=''},1200);setTimeout(finale,2600)}}
  else{st.vt=1;A.bad();say('اُنْظُرْ إِلَى الأَدِلَّةِ مَرَّةً أُخْرَى!','bad');visUI(0,'فَكِّرْ: هَلْ لَهُ عَمُودٌ فَقَرِيٌّ؟ وَكَمْ رِجْلًا لَهُ؟')}},
 again(){reset()}};
function beginAnimal(){const a=AN[st.i];showAnimal(a.id);ctl.target.set(0,2.6,0);say(`اِفْحَصْ ${a.n} بِأَدَوَاتِ كَشْفِ الأَسْرَارِ. لَنْ أُخْبِرَكَ مَجْمُوعَتَهُ!`);scanUI()}
function scanUI(){const a=AN[st.i],n=st.sc.size;P.innerHTML=`<h2>🔍 جِهَازُ كَشْفِ الأَسْرَارِ: اِفْحَصْ ${a.n}</h2><div class=tools>${Object.entries(TOOLS).map(([k,t])=>`<button class="tool ${st.sc.has(k)?'done':''}" data-a=tool data-v=${k} style="--c:${t[2]}"><b>${t[0]}</b>${t[1]}${st.sc.has(k)?' ✓':''}</button>`).join('')}</div><div class=chips>${[...st.sc].map(k=>`<div class=chip style="--c:${TOOLS[k][2]}">${TOOLS[k][0]} ${a.ev[k]}</div>`).join('')}</div><button class=go data-a=toSort ${n<3?'disabled':''}>${n<3?'اِفْحَصْ ٣ أَدَوَاتٍ عَلَى الأَقَلِّ':'حَلِّلِ الأَدِلَّةَ ◀'}</button>`}
const cardH=id=>{const t=TOOLS[id]||DEC[id];return `<div class="card${sel==id?' sel':''}" data-id=${id} style="--c:${t[2]}">${t[0]} ${AN[st.i].ev[id]}</div>`};
function sortUI(msg){const all=st.cards.every(id=>st.pl[id]);const z=k=>st.cards.filter(id=>st.pl[id]==k).map(cardH).join('');
 P.innerHTML=`<h2>🧲 مَصْيَدَةُ الأَدِلَّةِ: اسْحَبِ البِطَاقَاتِ أَوِ اضْغَطْ بِطَاقَةً ثُمَّ المَكَانَ</h2><div class=tray>${st.cards.filter(id=>!st.pl[id]).map(cardH).join('')}</div><div class=zones><div class=zone data-a=zone data-v=A><i>🧪 جِهَازُ التَّحْلِيلِ: أَدِلَّةٌ تُسَاعِدُ</i>${z('A')}</div><div class=zone data-a=zone data-v=D><i>🗑️ لَا تَكْفِي وَحْدَهَا</i>${z('D')}</div></div><div class=msg>${msg}</div><button class=go data-a=chk ${all?'':'disabled'}>تَحَقَّقْ ✔</button>`;P.dataset.sort=1}
function place(id,z){st.pl[id]=z;sel=null;A.pick();sortUI('')}
function cmpH(){const s=AN[2],l=AN[3];return `<table><tr><th></th><th>${s.n.replace('َ','ُ')}</th><th>السَّحْلِيَّةُ</th></tr><tr><td>🧥</td><td>${s.ev.cover}</td><td>${l.ev.cover}</td></tr><tr><td>🥚</td><td>${s.ev.repro}</td><td>${l.ev.repro}</td></tr></table>`}
function chUI(msg){const a=AN[st.i],c=st.ch;delete P.dataset.sort;let h=`<div class=claim>🤖❌ ${a.claim}</div>${a.cmp?cmpH():''}`;
 if(c.step=='g'){h+=`<h2>🛠️ صَحِّحْ خَطَأَ الرُّوبُوتِ: مَا مَجْمُوعَةُ ${a.n}؟</h2><div class=opts>${Object.entries(GR).map(([k,g])=>`<button class=grp data-a=grp data-v=${k} ${c.out.includes(k)?'disabled':''}>${g.n}</button>`).join('')}</div>`;
  if(c.hint>=1)h+=`<div class=hint>📋 ${Object.values(GR).map(g=>g.n+': '+g.t).join(' • ')}</div>`;if(c.hint>=2)h+=`<div class=hint>👀 اُنْظُرْ إِلَى: ${a.ev[a.key[0]]} ${a.ev[a.key[1]]}</div>`;
  h+=`<div class=msg>${msg}</div>${c.hint<3?'<button class=go data-a=hint>💡 تَلْمِيحٌ</button>':''}`}
 else{const ids=shuffle([...Object.keys(TOOLS),'habitat']).sort((x,y)=>x.localeCompare(y));h+=`<h2>🧠 اخْتَرْ دَلِيلَيْنِ يُبَرِّرَانِ تَصْنِيفَكَ (${GR[a.g].n})</h2><div class=opts>${ids.map(k=>`<button class="opt ${c.pick.includes(k)?'on':''}" data-a=opt data-v=${k}>${(TOOLS[k]||DEC[k])[0]} ${a.ev[k]}</button>`).join('')}</div><div class=msg>${msg}</div><button class=go data-a=why ${c.pick.length==2?'':'disabled'}>أَعِدْ بَرْمَجَةَ الرُّوبُوتِ ⚙️</button>`}
 P.innerHTML=h}
function idCard(){const a=AN[st.i];st.code.push(LET[st.i]);slots();P.innerHTML='';
 OV.innerHTML=`<div class=big><h1>🪪 بِطَاقَةُ الهُوِيَّةِ العِلْمِيَّةِ</h1><p>${a.n.replace(/َ$/,'ُ')} ← <b>${GR[a.g].n}</b></p><p>${a.ev[a.key[0]]}<br>${a.ev[a.key[1]]}</p><div>جُزْءُ الشِّيفْرَةِ:</div><div class=letter>${LET[st.i]}</div><button class=go data-a=next>${st.i<3?'الحَيَوَانُ التَّالِي ◀':'تَحَدٍّ سَرِيعٌ ◀'}</button></div>`}
function visual(){showAnimal(null);st.v=0;st.vt=0;say('تَحَدٍّ سَرِيعٌ! اِسْتَخْدِمِ الأَدِلَّةَ لِتَعْرِفَ مَجْمُوعَةَ كُلِّ مَخْلُوقٍ.');visUI()}
function visUI(lock,msg=''){if(st.v>3)return;const v=VIS[st.v];P.innerHTML=`<h2>⚡ ${st.v+1} / 4</h2><div style="font-size:3em;text-align:center">${v.e}</div><div class=chip style="--c:#ffc83d;text-align:center">${v.n}: ${v.t}</div><div class=opts style="margin-top:8px">${Object.entries(VO).map(([k,t])=>`<button class=grp data-a=vis data-v=${k} ${lock?'disabled':''}>${t}</button>`).join('')}</div><div class=msg>${msg}</div>`}
function finale(){P.innerHTML='';A.victory();BG.set(0x3a2a06);S.fog.color.set(0x3a2a06);hemi.color.set(0xffe2a0);say('أَعَدْنَا تَشْغِيلَ المُخْتَبَرِ! أَنْتَ بَطَلٌ!','ok');
 const n=300,pp=new Float32Array(n*3),cc=new Float32Array(n*3);for(let i=0;i<n;i++){pp.set([(Math.random()-.5)*14,Math.random()*10,(Math.random()-.5)*14],i*3);new THREE.Color().setHSL(Math.random(),1,.6).toArray(cc,i*3)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pp,3));g.setAttribute('color',new THREE.BufferAttribute(cc,3));conf=new THREE.Points(g,new THREE.PointsMaterial({size:.2,vertexColors:true}));S.add(conf);
 OV.innerHTML=`<div class=big><h1>🏅 خَبِيرُ الهُوِيَّاتِ الحَيَوَانِيَّةِ</h1><p>الشِّيفْرَةُ: <b style="color:var(--au)">حَيَوَان</b><br>أَجَبْتَ صَحِيحًا مِنْ أَوَّلِ مُحَاوَلَةٍ: ${st.first} مِنْ ${st.tot}</p><button class=go data-a=again>أَعِدِ النَّشَاطَ ↻</button></div>`}

/* ============ الإدخال ============ */
document.addEventListener('click',e=>{if(e.target.closest('.card'))return;const b=e.target.closest('[data-a]');if(b&&!b.disabled&&ACT[b.dataset.a])ACT[b.dataset.a](b.dataset.v)});
let drag=null;
P.addEventListener('pointerdown',e=>{const c=e.target.closest('.card');if(!c||!P.dataset.sort)return;drag={c,x:e.clientX,y:e.clientY,m:false};c.setPointerCapture(e.pointerId)});
P.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>8)drag.m=true;if(drag.m){drag.c.classList.add('drag');drag.c.style.transform=`translate(${dx}px,${dy}px)`}});
P.addEventListener('pointerup',e=>{if(!drag)return;const{c,m}=drag;drag=null;c.style.transform='';c.classList.remove('drag');if(m){c.style.pointerEvents='none';const z=document.elementFromPoint(e.clientX,e.clientY)?.closest('.zone');c.style.pointerEvents='';if(z)place(c.dataset.id,z.dataset.v)}else{sel=sel==c.dataset.id?null:c.dataset.id;A.pick();sortUI('')}});
$('#mute').onclick=()=>{A.start();$('#mute').textContent=A.toggle()?'🔇':'🔊'};$('#vol').oninput=e=>{A.setVol(+e.target.value)};$('#re').onclick=reset;

/* ============ الواقع المعزز ============ */
let hts=null,ret=null,arObj=null;
(async()=>{const ok=navigator.xr&&await navigator.xr.isSessionSupported('immersive-ar').catch(()=>false);if(!ok)return;$('#ar').hidden=false;
 $('#ar').onclick=async()=>{if(R.xr.isPresenting)return R.xr.getSession().end();if(!cur){say('اِخْتَرْ حَيَوَانًا أَوَّلًا لِعَرْضِهِ.');return}
  try{const s=await navigator.xr.requestSession('immersive-ar',{requiredFeatures:['hit-test'],optionalFeatures:['dom-overlay'],domOverlay:{root:document.body}});R.xr.enabled=true;await R.xr.setSession(s);
   document.body.classList.add('ar');lab.visible=robot.visible=bubs.visible=holder.visible=false;S.background=null;S.fog=null;
   ret=new THREE.Mesh(new THREE.RingGeometry(.12,.16,32).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0x19e3c3}));ret.matrixAutoUpdate=false;ret.visible=false;S.add(ret);
   hts=await s.requestHitTestSource({space:await s.requestReferenceSpace('viewer')});
   s.addEventListener('select',()=>{if(!ret.visible)return;if(arObj)S.remove(arObj);arObj=cur.clone(true);arObj.scale.setScalar(.12);arObj.position.setFromMatrixPosition(ret.matrix);arObj.position.y+=.15;S.add(arObj)});
   s.addEventListener('end',()=>{document.body.classList.remove('ar');lab.visible=robot.visible=bubs.visible=holder.visible=true;S.background=BG;S.fog=new THREE.Fog(BG.getHex(),14,40);R.xr.enabled=false;S.remove(ret);if(arObj)S.remove(arObj);arObj=hts=null;size()})}catch(e){say('تَعَذَّرَ تَشْغِيلُ الوَاقِعِ المُعَزَّزِ عَلَى هَذَا الجِهَازِ.','bad')}}})();

/* ============ الحلقة ============ */
function size(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.setViewOffset(w,h,0,h*.1,w,h);cam.updateProjectionMatrix();if(w/h<.8&&!size.d){size.d=1;cam.position.set(0,3.2,9)}}
addEventListener('resize',size);size();
const clk=new THREE.Clock();let idle=0;ctl.addEventListener('start',()=>{idle=0;ctl.autoRotate=false});
R.setAnimationLoop((_,frame)=>{const dt=Math.min(clk.getDelta(),.05),t=clk.elapsedTime;
 if(frame&&hts){const r=frame.getHitTestResults(hts);if(r.length){ret.visible=true;ret.matrix.fromArray(r[0].getPose(R.xr.getReferenceSpace()).transform.matrix)}else ret.visible=false}
 idle+=dt;ctl.autoRotate=false;ctl.update();if(idle>4 && !R.xr.isPresenting)holder.rotation.y+=dt*.35;
 holder.position.y=2.6+Math.sin(t*1.5)*.08;if(popT<1){popT=Math.min(1,popT+dt*2.5);holder.scale.setScalar(1-Math.pow(1-popT,3)+.001)}else holder.scale.setScalar(1);
 robot.position.y=Math.sin(t*2)*.12;robot.rotation.y=.7+Math.sin(t*.8)*.2;ant.scale.setScalar(1+Math.sin(t*6)*.3);if(conf){robot.rotation.y+=t*3;0}
 const b=beam.userData;if(b.t<1){b.t+=dt/1.1;beam.visible=beamDisc.visible=true;beam.position.y=beamDisc.position.y=.7+b.t*3.6;beam.material.color.set(b.c);beamDisc.material.color.set(b.c);beam.material.opacity=1-b.t*.6;holder.rotation.y+=dt*4}else beam.visible=beamDisc.visible=false;
 const pa=bg.attributes.position;for(let i=0;i<100;i++){pa.array[i*3+1]+=dt*.3;if(pa.array[i*3+1]>9)pa.array[i*3+1]=0}pa.needsUpdate=true;
 if(conf){const a=conf.geometry.attributes.position;for(let i=0;i<300;i++){a.array[i*3+1]-=dt*2;if(a.array[i*3+1]<0)a.array[i*3+1]=10}a.needsUpdate=true}
 pT.intensity=40+Math.sin(t*2)*8;if((t*10|0)%2==0)drawScr2(t);R.render(S,cam)});
reset();
