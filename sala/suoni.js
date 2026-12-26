/* Suoni generati al momento: nessun file audio, nessuna licenza da pagare.
   Il fuoco viene dai tre bracieri della sala: girandoti, gira anche lui. */
window.SUONI=(()=>{
  let c,out,eco,vivo=false,voglio=true,timer=[],bracieri=[],filtro,vicino,aria;
  const R=(a,b)=>a+Math.random()*(b-a);
  function rumore(sec,marrone){const n=c.sampleRate*sec|0,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;if(marrone){l=(l+.02*w)/1.02;d[i]=l*3.5}else d[i]=w}return b}
  /* il crepitio: un respiro basso, un fruscio che trema, e migliaia di piccoli schiocchi */
  function fuoco(sec,forza){
    const sr=c.sampleRate,n=sr*sec|0,b=c.createBuffer(1,n,sr),d=b.getChannelData(0);
    let l1=0,l2=0,h1=0,h2=0,m=0,mt=0;
    for(let i=0;i<n;i++){const w=Math.random()*2-1;
      if(i%2205===0)mt=Math.pow(Math.random(),1.6);m+=(mt-m)*.00035;
      l1+=(w-l1)*.012;l2+=(l1-l2)*.012;h1+=(w-h1)*.32;h2+=(h1-h2)*.05;
      d[i]=l2*(1.2+2.0*m)+(h1-h2)*(.006+.022*m*m)}
    const schiocco=(t,a,f,q,dur)=>{const i0=t*sr|0,k=dur*sr|0,w=2*Math.PI*f/sr,r=Math.exp(-1/(q*sr/f/3));let y1=0,y2=0;for(let j=0;j<k&&i0+j<n;j++){const e=j<3?j/3:Math.exp(-j/k*5),x=(Math.random()*2-1)*e;const y=x+2*r*Math.cos(w)*y1-r*r*y2;y2=y1;y1=y;d[i0+j]+=y*(1-r)*a*e*3.9}};
    let t=.02;while(t<sec-.1){t+=-Math.log(1-Math.random())/(15*forza);schiocco(t,Math.min(1.1,.045*Math.pow(1-Math.random(),-.72)),R(1300,6800),R(2,7),R(.0015,.009))}
    t=.4;while(t<sec-.5){t+=-Math.log(1-Math.random())/(.75*forza);const k=4+Math.random()*13|0;let u=t;for(let j=0;j<k&&u<sec-.1;j++){u+=R(.004,.035);schiocco(u,R(.08,.42),R(1500,5200),R(2,6),R(.002,.010))}}
    t=R(.5,2);while(t<sec-.5){schiocco(t,R(.7,1.25),R(700,1700),R(3,7),R(.010,.026));schiocco(t+.004,R(.5,.9),R(170,320),4,.045);t+=R(1.4,4.8)/forza}
    const x=sr*.25|0;for(let i=0;i<x;i++){const a=i/x;d[i]=d[i]*a+d[n-x+i]*(1-a)}
    return b}
  function sorgente(buf,vel=1){const s=c.createBufferSource();s.buffer=buf;s.loop=true;s.loopEnd=buf.duration-.25;s.playbackRate.value=vel;return s}
  function avvia(){
    if(c)return c.resume();
    const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
    c=new AC();out=c.createGain();out.gain.value=0;const co=c.createDynamicsCompressor();co.threshold.value=-14;co.ratio.value=3;out.connect(co).connect(c.destination);
    const n=c.sampleRate*3.4|0,ir=c.createBuffer(2,n,c.sampleRate);
    for(let k=0;k<2;k++){const d=ir.getChannelData(k);let l=0;for(let i=0;i<n;i++){const t=i/n;l+=((Math.random()*2-1)-l)*(.55-.45*t);d[i]=l*Math.pow(1-t,3.2)}}
    eco=c.createConvolver();eco.buffer=ir;const eg=c.createGain();eg.gain.value=.8;eco.connect(eg).connect(out);
    // l'aria della sala, appena percettibile
    const s=c.createBufferSource();s.buffer=rumore(6,true);s.loop=true;const f=c.createBiquadFilter();f.type="lowpass";f.frequency.value=140;aria=c.createGain();aria.gain.value=.10;s.connect(f).connect(aria).connect(out);s.start();
    // i bracieri
    filtro=c.createBiquadFilter();filtro.type="lowpass";filtro.frequency.value=9000;filtro.Q.value=.3;filtro.connect(out);const fe=c.createGain();fe.gain.value=.10;filtro.connect(fe).connect(eco);
    const A=fuoco(17,1),B=fuoco(13,.7);
    [[67.5,A,1,0],[-67.5,B,.93,3],[-157.5,A,1.07,8]].forEach(([az,b,v,o])=>{const q=sorgente(b,v),g=c.createGain(),p=c.createStereoPanner?c.createStereoPanner():null;g.gain.value=.4;q.connect(g);(p?g.connect(p):g).connect(filtro);q.start(0,o);bracieri.push({az:az*Math.PI/180,g,p})});
    // la candela del tavolo, solo dentro le stanze
    const q=sorgente(B,1.25),hp=c.createBiquadFilter();hp.type="highpass";hp.frequency.value=1400;vicino=c.createGain();vicino.gain.value=0;q.connect(hp).connect(vicino).connect(out);q.start(0,6);
    vivo=true;volume();
    const ciclo=(fn,a,b)=>{const g=()=>{if(vivo&&voglio&&!document.hidden)fn();timer.push(setTimeout(g,R(a,b)))};timer.push(setTimeout(g,R(a,b)))};
    ciclo(goccia,16000,42000);
  }
  function volume(){if(out)out.gain.setTargetAtTime(voglio?.85:0,c.currentTime,.4)}
  let ultimo=0;
  function gira(yaw,zoom){if(!vivo||performance.now()-ultimo<90)return;ultimo=performance.now();for(const b of bracieri){const d=b.az-yaw,f=Math.cos(d);b.g.gain.setTargetAtTime(.34+.30*Math.max(0,f)+.06*f,c.currentTime,.12);b.p&&b.p.pan.setTargetAtTime(Math.sin(d)*.85,c.currentTime,.12)}}
  function dentro(s){if(!vivo)return;const t=c.currentTime;filtro.frequency.setTargetAtTime(s?420:9000,t,.35);vicino.gain.setTargetAtTime(s?.20:0,t,.6);aria.gain.setTargetAtTime(s?.05:.10,t,.5)}
  function colpo(tipo,freq,q,dur,vol,secco,pan){const s=c.createBufferSource();s.buffer=rumore(dur+.05);const f=c.createBiquadFilter();f.type=tipo;f.frequency.value=freq;f.Q.value=q;const g=c.createGain(),t=c.currentTime;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.004);g.gain.exponentialRampToValueAtTime(.0004,t+dur);let u=s.connect(f).connect(g);if(pan!=null&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,pan));u=u.connect(p)}if(secco)u.connect(out);u.connect(eco);s.start();return f}
  function nota(freq,dur,vol,tipo="sine",a=.01){const o=c.createOscillator(),g=c.createGain(),t=c.currentTime;o.type=tipo;o.frequency.value=freq;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+a);g.gain.exponentialRampToValueAtTime(.0003,t+dur);o.connect(g);g.connect(eco);g.connect(out);o.start();o.stop(t+dur+.1);return o}
  function goccia(){const o=nota(R(900,1500),.16,.035);o.frequency.exponentialRampToValueAtTime(R(500,760),c.currentTime+.12)}
  const se=f=>(...a)=>{if(vivo&&voglio)try{f(...a)}catch(e){}};
  return{
    avvia,gira,dentro,
    muta(v){voglio=!v;if(c)volume()},
    /* le fusa: colpetti di gola, venticinque al secondo circa, un po' più svelti quando il gatto inspira */
    fusa:se(i=>{const sr=c.sampleRate,sec=6.2,n=sr*sec|0,b=c.createBuffer(1,n,sr),d=b.getChannelData(0),base=i?22.5:26;let fase=0,l=0,m=0,p1=0;
      for(let k=0;k<n;k++){const t=k/sr,ciclo=2.35,x=(t%ciclo)/ciclo,ins=x<.46,e=Math.min(1,(ins?x:x-.46)*16,(ins?.46-x:1-x)*16)*(ins?.72:1),f=base*(ins?1.10:.95)*(1+.03*Math.sin(t*5.1)+.02*Math.sin(t*13));
        const f0=fase;fase=(fase+f/sr)%1;if(fase<f0)p1=.75+.5*Math.random();const u=fase,imp=Math.exp(-u*9)*Math.min(1,u*40);l+=((Math.random()*2-1)-l)*.16;m+=(l-m)*.02;
        d[k]=(imp*((l-m)*2.6+.55*Math.sin(2*Math.PI*u*3.0)+.28*Math.sin(2*Math.PI*u*7.0))*p1+.05*(l-m))*Math.max(0,e)*Math.min(1,t*1.6,(sec-t)*1.1)}
      const s=c.createBufferSource(),g=c.createGain(),q=c.createBiquadFilter();s.buffer=b;q.type="lowpass";q.frequency.value=780;g.gain.value=.62;s.connect(q).connect(g);g.connect(out);const r=c.createGain();r.gain.value=.12;g.connect(r).connect(eco);s.start()}),
    passo:se((pan,vol)=>{colpo("lowpass",150,1,.17,.55*vol,false,pan);colpo("bandpass",900,.7,.05,.05*vol,false,pan)}),
    pagina:se(()=>{const f=colpo("bandpass",1500,.6,.34,.16,true);f.frequency.linearRampToValueAtTime(4200,c.currentTime+.26)}),
    porta:se(()=>{colpo("lowpass",190,1,.12,.8,true);setTimeout(()=>{const o=c.createOscillator(),g=c.createGain(),f=c.createBiquadFilter(),t=c.currentTime;o.type="sawtooth";f.type="bandpass";f.frequency.value=620;f.Q.value=5;o.frequency.setValueAtTime(52,t);for(let i=1;i<20;i++)o.frequency.linearRampToValueAtTime(R(44,98),t+i*.085);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.085,t+.12);g.gain.linearRampToValueAtTime(.04,t+1);g.gain.linearRampToValueAtTime(0,t+1.6);o.connect(f).connect(g);g.connect(eco);g.connect(out);o.start();o.stop(t+1.7)},130)}),
    tonfo:se(()=>{colpo("lowpass",130,1,.45,1,false);colpo("lowpass",260,1,.10,.4,true)}),
    chiusa:se(()=>{colpo("lowpass",190,1,.2,.9,true);setTimeout(()=>colpo("lowpass",170,1,.2,.7,true),150)}),
    accendi:se(()=>{const f=colpo("bandpass",2600,.7,.7,.14,true);f.frequency.exponentialRampToValueAtTime(700,c.currentTime+.6);[220,329.6,440,659.3].forEach((h,i)=>setTimeout(()=>nota(h,3.4,.030,"sine",.05),i*90))}),
    portone:se(()=>{colpo("lowpass",120,1,.5,1.1,false);setTimeout(()=>{const t=c.currentTime,g=c.createGain(),f=c.createBiquadFilter();f.type="bandpass";f.frequency.value=430;f.Q.value=4;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.12,t+.2);g.gain.linearRampToValueAtTime(.05,t+1.3);g.gain.linearRampToValueAtTime(0,t+2.3);for(const m of[1,1.51]){const o=c.createOscillator();o.type="sawtooth";o.frequency.setValueAtTime(34*m,t);for(let i=1;i<26;i++)o.frequency.linearRampToValueAtTime(R(28,64)*m,t+i*.09);o.connect(f);o.start();o.stop(t+2.4)}f.connect(g);g.connect(eco);g.connect(out)},160);setTimeout(()=>colpo("lowpass",85,1,.9,1,false),1750)}),
    cera:se(()=>{colpo("lowpass",260,1,.16,.8,true);nota(110,2.6,.09,"sine",.02);nota(164.8,2.6,.05)}),
    ultima:se(()=>{[55,82.4,110,164.8,220,246.9].forEach((h,i)=>setTimeout(()=>nota(h,8,.09/(1+i*.3),"sine",1.2),i*260));colpo("lowpass",90,1,2.4,1.4,false)}),
    _prova:async(sec)=>{c=new OfflineAudioContext(1,48000*sec,48000);const s=c.createBufferSource();s.buffer=fuoco(sec,1);s.connect(c.destination);s.start();const b=await c.startRendering();c=null;return b.getChannelData(0)}
  };
})();
