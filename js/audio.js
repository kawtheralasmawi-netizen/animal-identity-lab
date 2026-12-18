// موسيقى ومؤثرات مولّدة بالكامل عبر Web Audio API (بلا ملفات خارجية)
let ctx,master,mus,fx,step=0,next=0,vol=.7,muted=false;
const F=m=>440*2**((m-69)/12), BPM=126, SD=60/BPM/2;
const CH=[[36,[60,64,67,72]],[33,[57,60,64,69]],[41,[60,65,69,72]],[43,[59,62,67,71]]];
function tone(t,f,d,type,g,dest,f2){const o=ctx.createOscillator(),v=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(g,t+.015);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v);v.connect(dest||fx);o.start(t);o.stop(t+d+.05)}
let nb;function noise(t,d,g){if(!nb){nb=ctx.createBuffer(1,ctx.sampleRate*.2,ctx.sampleRate);const a=nb.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}const s=ctx.createBufferSource(),v=ctx.createGain(),h=ctx.createBiquadFilter();h.type='highpass';h.frequency.value=7000;s.buffer=nb;v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(h);h.connect(v);v.connect(mus);s.start(t)}
function sched(){while(next<ctx.currentTime+.35){const s=step%32,bar=s>>3,k=s&7,[b,ar]=CH[bar];
 tone(next,F(ar[[0,1,2,3,2,1,2,3][k]]+12*(k==7?1:0)),SD*1.6,'triangle',.16,mus);
 if(k%4==0){tone(next,F(b+12),SD*3.5,'sawtooth',.13,mus);tone(next,120,.16,'sine',.5,mus,45)}
 if(k%2==1)noise(next,.05,.12);
 if(k==0||k==3||k==6)tone(next,F(ar[3]+12),SD*.9,'square',.035,mus);
 next+=SD;step++}}
export const A={
 start(){if(ctx){ctx.resume();return}ctx=new(window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.connect(ctx.destination);mus=ctx.createGain();mus.gain.value=.3;mus.connect(master);fx=ctx.createGain();fx.gain.value=.8;fx.connect(master);A.apply();next=ctx.currentTime+.1;setInterval(sched,100)},
 apply(){if(master)master.gain.value=muted?0:vol},
 setVol(v){vol=v;A.apply()},toggle(){muted=!muted;A.apply();return muted},
 pick(){ctx&&tone(ctx.currentTime,660,.1,'sine',.25)},
 scan(){if(!ctx)return;const t=ctx.currentTime;tone(t,180,1,'sawtooth',.12,fx,1400);tone(t,360,1,'sine',.1,fx,2000)},
 found(){if(!ctx)return;const t=ctx.currentTime;tone(t,880,.15,'square',.1);tone(t+.12,1320,.25,'square',.1)},
 bad(){if(!ctx)return;const t=ctx.currentTime;tone(t,260,.3,'triangle',.3,fx,140)},
 fix(){if(!ctx)return;const t=ctx.currentTime;[523,659,784,1047].forEach((f,i)=>tone(t+i*.09,f,.3,'triangle',.3))},
 code(){if(!ctx)return;const t=ctx.currentTime;[1047,1319,1568,2093].forEach((f,i)=>tone(t+i*.12,f,.8,'sine',.3))},
 victory(){if(!ctx)return;const t=ctx.currentTime;[[523,0],[659,.15],[784,.3],[1047,.45],[784,.7],[1047,.85],[1319,1.05]].forEach(([f,d])=>{tone(t+d,f,.5,'square',.14);tone(t+d,f/2,.5,'triangle',.2)})}
};
