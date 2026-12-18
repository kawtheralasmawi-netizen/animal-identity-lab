// مجسمات مؤقتة مبنية بأشكال Three.js الأساسية (تواجه المحور +X). تُستبدل بملفات GLB عبر models.js
import * as THREE from '../vendor/three.module.js';
export function build(id,M){const g=new THREE.Group(),T=THREE;
 const mesh=(geo,mat,x=0,y=0,z=0,s)=>{const o=new T.Mesh(geo,mat);o.position.set(x,y,z);if(s)o.scale.set(...s);g.add(o);return o};
 const sph=(r,m,x,y,z,s)=>mesh(new T.SphereGeometry(r,20,14),m,x,y,z,s);
 const cone=(r,h,m,x,y,z,rx=0,ry=0,rz=0,s)=>{const o=mesh(new T.ConeGeometry(r,h,14),m,x,y,z,s);o.rotation.set(rx,ry,rz);return o};
 const eyes=(x,y,z)=>[-1,1].forEach(k=>{sph(.07,M(0x111111),x,y,z*k);sph(.025,M(0xffffff),x+.04,y+.03,z*k*1.02)});
 const dark=M(0x1d2b33);
 if(id=='dolphin'){const b=M(0x6f93ad),w=M(0xe8f2f6);sph(1,b,0,0,0,[1.9,.62,.6]);sph(1,w,.1,-.12,0,[1.7,.5,.5]);cone(.22,.8,b,2.1,-.05,0,0,0,-Math.PI/2);cone(.3,.7,b,.1,.8,0,0,0,-.4);
  [-1,1].forEach(k=>{cone(.15,.7,b,.6,-.35,.6*k,k*1.1,0,.6);mesh(new T.BoxGeometry(.5,.05,.9),b,-2.1,0,.4*k).rotation.y=k*.5});cone(.12,.5,b,-2.05,0,0,0,0,Math.PI/2);eyes(1.45,.18,.42)}
 else if(id=='shark'){const b=M(0x7d8b96),w=M(0xeef3f5);sph(1,b,0,0,0,[2.1,.5,.5]);sph(1,w,.1,-.15,0,[1.9,.35,.42]);cone(.2,.8,b,2.1,0,0,0,0,-Math.PI/2);cone(.35,1,b,.2,.85,0,0,0,-.3);
  cone(.3,1.2,b,-2.2,.45,0,0,0,.5);cone(.2,.7,b,-2.1,-.35,0,0,0,2.5);[-1,1].forEach(k=>cone(.2,1,b,.6,-.3,.65*k,k*1.2,0,.5));[0,1,2].forEach(i=>mesh(new T.BoxGeometry(.03,.3,.02),dark,.95-i*.13,.0,.47).rotation.z=.2);eyes(1.5,.15,.38)}
 else if(id=='salamander'){const b=M(0x24272b),y=M(0xffc83d);mesh(new T.CapsuleGeometry(.3,1.6,6,14),b).rotation.z=Math.PI/2;sph(.34,b,1.3,0,0,[1.25,.8,1.1]);cone(.3,2,b,-2.1,-.05,0,0,0,Math.PI/2);
  [[.7,1],[.7,-1],[-.7,1],[-.7,-1]].forEach(([x,k])=>{mesh(new T.CylinderGeometry(.09,.07,.55),b,x,-.3,.45*k).rotation.x=k*.9;sph(.12,b,x,-.52,.7*k,[1.6,.5,1.2])});
  for(let i=0;i<7;i++)sph(.09,y,1-i*.4,.28,(i%2?.1:-.1));eyes(1.55,.15,.3)}
 else{const b=M(0x4fa85a,0,{flatShading:true}),d=M(0x2f7a3e,0,{flatShading:true});mesh(new T.CapsuleGeometry(.28,1.3,6,10),b).rotation.z=Math.PI/2;sph(.3,b,1.2,.02,0,[1.5,.8,.9]);cone(.25,2.6,b,-2.3,-.05,0,0,0,Math.PI/2);
  [[.6,1],[.6,-1],[-.6,1],[-.6,-1]].forEach(([x,k])=>{mesh(new T.CylinderGeometry(.08,.06,.6),d,x,-.28,.42*k).rotation.x=k*.8;cone(.09,.3,d,x+.1,-.55,.65*k,0,0,-Math.PI/2)});
  for(let i=0;i<9;i++)cone(.07,.18,d,.9-i*.27,.3,0);eyes(1.45,.15,.26)}
 return g}
