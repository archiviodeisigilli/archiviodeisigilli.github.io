/* Barolo e Barrique, i gatti dell'Archivio: disegnati e animati qui, in tempo reale */
(()=>{
/* i posti dove salgono: la cassa con la coperta rossa e quattro ripiani lasciati liberi */
window.GATTI_LUOGHI=[{"n":"cassa","dorme":"ciambella","punti":[{"su":[-3.673,0.6,-1.574],"da":[-2.72,0,-1.469],"y":-0.543},{"su":[-3.774,0.6,-1.406],"da":[-3.236,0,-0.612],"y":-3.684}]},{"n":"scaffale1","dorme":"dorme","punti":[{"su":[3.864,0.789,6.792],"da":[3.062,0,6.413],"y":2.356},{"su":[3.893,0.789,6.763],"da":[3.514,0,5.961],"y":-0.785}],"uno":true},{"n":"scaffale7","dorme":"ciambella","punti":[{"su":[-4.02,0.789,6.636],"da":[-3.642,0,5.834],"y":7.069},{"su":[-3.992,0.789,6.664],"da":[-3.189,0,6.286],"y":3.927}],"uno":true},{"n":"scaffale4","dorme":"dorme","punti":[{"su":[2.07,1.146,-7.535],"da":[2.37,0,-6.7],"y":4.712},{"su":[2.03,1.146,-7.535],"da":[1.73,0,-6.7],"y":1.571}],"uno":true},{"n":"scaffale2","dorme":"ciambella","punti":[{"su":[7.535,1.146,2.07],"da":[6.7,0,2.37],"y":3.142},{"su":[7.535,1.146,2.03],"da":[6.7,0,1.73],"y":0.0}],"uno":true}];
/* Lo scheletro dei gatti: dalle poche misure di una posa alle 37 ossa, con le zampe che cercano il loro punto d'appoggio */
const OSSA_=(typeof GATTI_DATI!=="undefined"?GATTI_DATI:globalThis.GATTI_DATI).ossa,NO=OSSA_.length,IX={};OSSA_.forEach((o,i)=>IX[o[0]]=i);
const RIP=OSSA_.map(o=>o[2]),PAD=OSSA_.map(o=>o[1]);
const sin=Math.sin,cos=Math.cos,PIg=Math.PI,clamp=(x,a,b)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,liscio=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k],dotv=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],len=a=>Math.hypot(a[0],a[1],a[2]),nor=a=>{const l=len(a)||1e-9;return[a[0]/l,a[1]/l,a[2]/l]},cro=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const app=(m,v)=>[m[0]*v[0]+m[1]*v[1]+m[2]*v[2],m[3]*v[0]+m[4]*v[1]+m[5]*v[2],m[6]*v[0]+m[7]*v[1]+m[8]*v[2]];
const mm=(a,b)=>{const r=new Array(9);for(let i=0;i<3;i++)for(let j=0;j<3;j++)r[3*i+j]=a[3*i]*b[j]+a[3*i+1]*b[3+j]+a[3*i+2]*b[6+j];return r};
const tra=m=>[m[0],m[3],m[6],m[1],m[4],m[7],m[2],m[5],m[8]];
/* giro: yaw (verso la sua sinistra +), poi beccheggio (muso in su +), poi rollio */
const rot=(y,p,r)=>{let c=cos(y),s=sin(y);let m=[c,0,s,0,1,0,-s,0,c];if(p){c=cos(p);s=sin(p);m=mm(m,[1,0,0,0,c,s,0,-s,c])}if(r){c=cos(r);s=sin(r);m=mm(m,[c,-s,0,s,c,0,0,0,1])}return m};
const tra2=(a,b)=>{ // rotazione minima che porta a su b
  const v=cro(a,b),c=dotv(a,b);if(c<-.9999)return[-1,0,0,0,1,0,0,0,-1];const k=1/(1+c);return[v[0]*v[0]*k+c,v[0]*v[1]*k-v[2],v[0]*v[2]*k+v[1],v[1]*v[0]*k+v[2],v[1]*v[1]*k+c,v[1]*v[2]*k-v[0],v[2]*v[0]*k-v[1],v[2]*v[1]*k+v[0],v[2]*v[2]*k+c]};
const TOE_A=[0,-.0105,.0195],TOE_P=[0,-.0110,.0230];
/* i campi di una posa; le zampe: [x,y,z della nocca, inclinazione della mano o del piede] nel riferimento del gatto. Ordine: AS, AD, PS, PD */
function nuova(o){return Object.assign({alt:0,av:0,lat:0,pb:0,rb:0,yb:0,l1:0,l2:0,t1:0,t2:0,sy:0,st:0,hx:0,hy:.292,hz:.190,hyaw:0,hpit:0,hrol:0,ct:-.55,cc:[.02,.05,.08,.10,.12,.12,.12,.12],cy:0,cyc:0,ou:0,oyS:0,oyD:0,sca:0,gin:0,gom:0,rr:0,rx:0,ry:0,rz:0,su:0,
  z:[[.030,.0145,.094,0],[-.030,.0145,.094,0],[.032,.015,-.128,0],[-.032,.015,-.128,0]]},o)}
const LAR=(a,b,t)=>{const r={};for(const k in a){const x=a[k],y=b[k];r[k]=typeof x==="number"?x+(y-x)*t:Array.isArray(x[0])?x.map((q,i)=>q.map((w,j)=>w+(y[i][j]-w)*t)):x.map((q,i)=>q+(y[i]-q)*t)}return r};
/* risolve: base {p:[x,y,z],y:yaw}, posa P, zampe nel mondo F (facoltative) -> M: rotazioni e punti di ogni osso */
function risolvi(base,P,F,out){
  const R=out.R,T=out.T,rr=P.rr,B=rot(base.y,base.b||0,rr),bp=add(add(base.p,app(rot(base.y,0,0),[P.rx,P.ry,P.rz])),base.b?sub([0,.19,0],app(B,[0,.19,0])):[0,0,0]),libero=!!(rr||base.b),mondo=v=>add(bp,app(B,v)),fig=(i,Rp)=>{const p=PAD[i];R[i]=Rp;T[i]=add(T[p],app(R[p],sub(RIP[i],RIP[p])))};
  const bac=RIP[0];T[0]=mondo([P.lat,bac[1]+P.alt,bac[2]+P.av]);R[0]=mm(B,rot(P.yb-P.sy*.5,P.pb,P.rb));
  const q=[P.l1,P.l2,P.t1,P.t2];let Ra=R[0];for(let i=0;i<4;i++){Ra=mm(Ra,rot(P.sy*.25,q[i],P.st*.25));fig(i+1,Ra)}
  /* collo: mira al punto dove la testa vuole stare */
  const c1=IX.collo1,c2=IX.collo2,te=IX.testa;fig(c1,R[4]);const H=mondo([P.hx,P.hy,P.hz]),L1=len(sub(RIP[c2],RIP[c1])),L2=len(sub(RIP[te],RIP[c2]));
  let dv=sub(H,T[c1]),dl=clamp(len(dv),.028,(L1+L2)*.995),dn=nor(dv);const A=clamp((L1*L1+dl*dl-L2*L2)/(2*L1*dl),-1,1),al=Math.acos(A);
  const su=app(R[4],[0,0,1]);let as=cro(dn,su);if(len(as)<.02)as=app(R[4],[1,0,0]);as=nor(as);const ruo=(v,a)=>{const c=cos(a),s=sin(a),k=dotv(as,v);return add(add(mul(v,c),mul(cro(as,v),s)),mul(as,k*(1-c)))};
  const d1=ruo(dn,al),d0=nor(sub(RIP[c2],RIP[c1])),d02=nor(sub(RIP[te],RIP[c2]));R[c1]=mm(tra2(app(R[4],d0),d1),R[4]);T[c2]=add(T[c1],mul(d1,L1));const pt=add(T[c1],mul(dn,dl)),d2=nor(sub(pt,T[c2]));R[c2]=mm(tra2(app(R[c1],d02),d2),R[c1]);T[te]=pt;
  /* il collo segue in parte la testa che si gira */
  R[te]=mm(B,rot(P.hyaw,P.hpit,P.hrol));const mez=(a,b,t)=>{const v=app(tra(a),app(b,[0,0,1])),y=Math.atan2(v[0],v[2])*t;return mm(a,rot(y,0,0))};R[c2]=mez(R[c2],R[te],.55);R[c1]=mez(R[c1],R[te],.28);T[c2]=add(T[c1],app(R[c1],sub(RIP[c2],RIP[c1])));T[te]=add(T[c2],app(R[c2],sub(RIP[te],RIP[c2])));
  fig(IX.orecchioS,mm(R[te],rot(P.oyS,P.ou,0)));fig(IX.orecchioD,mm(R[te],rot(-P.oyD,P.ou,0)));
  /* coda */
  let Rc=mm(R[0],rot(P.cy,P.ct,0));for(let i=0;i<9;i++){const k=IX.coda0+i;if(i)Rc=mm(Rc,rot(P.cyc,-P.cc[i-1],0));fig(k,Rc)}
  /* due ossa: anca-ginocchio-garretto, spalla-gomito-polso */
  const gamba=(ia,ib,ic,meta,polo,Rb)=>{const l1=len(sub(RIP[ib],RIP[ia])),l2=len(sub(RIP[ic],RIP[ib]));let v=sub(meta,T[ia]),d=clamp(len(v),Math.abs(l1-l2)+.004,(l1+l2)*.997);const n=nor(v),fine=add(T[ia],mul(n,d)),a=Math.acos(clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1));let pl=sub(polo,mul(n,dotv(polo,n)));pl=nor(pl);
    const g=add(T[ia],add(mul(n,l1*cos(a)),mul(pl,l1*sin(a))));R[ia]=mm(tra2(app(Rb,nor(sub(RIP[ib],RIP[ia]))),nor(sub(g,T[ia]))),Rb);T[ib]=g;R[ib]=mm(tra2(app(Rb,nor(sub(RIP[ic],RIP[ib]))),nor(sub(fine,g))),Rb);T[ic]=fine;return fine};
  for(let i=0;i<4;i++){const s=i%2?"D":"S",sg=i%2?-1:1,ant=i<2,f=F&&F[i]?F[i]:null,z=P.z[i],pt=f?f.p:mondo([z[0],z[1],z[2]]),an=f?f.a:z[3],yf=f?f.y:base.y,Rz=libero&&!f?mm(B,rot(yf-base.y,-an,0)):rot(yf,-an,0);
    if(ant){const sc=IX["scapola"+s],om=IX["omero"+s],ra=IX["radio"+s],ma=IX["mano"+s],di=IX["dita"+"A"+s];
      const loc=app(tra(R[4]),sub(pt,T[4])),av=clamp((loc[2]-(RIP[di][2]-RIP[4][2]))*2.3+P.sca,-.62,.75);fig(sc,mm(R[4],rot(0,av,0)));T[sc]=add(T[sc],app(R[4],[0,P.su+(f?f.su||0:0),0]));fig(om,R[sc]);
      const dm=app(Rz,sub(RIP[di],RIP[ma])),W=sub(pt,dm),pol=add(add(app(R[4],[0,-.35,-1]),app(R[4],[sg*.10,0,0])),app(R[4],[sg*P.gom,0,0]));const W2=gamba(om,ra,ma,W,pol,R[4]);
      R[ma]=mm(tra2(app(Rz,nor(sub(RIP[di],RIP[ma]))),nor(sub(pt,W2))),Rz);T[di]=add(W2,mul(nor(sub(pt,W2)),len(dm)));R[di]=rot(yf,f?f.d||0:0,0);R[di]=libero&&!f?mm(B,rot(0,f?f.d||0:-an*.6,0)):R[di]}
    else{const fe=IX["femore"+s],ti=IX["tibia"+s],pi=IX["piede"+s],di=IX["ditaP"+s];fig(fe,R[0]);let a2=an;const L=len(sub(RIP[ti],RIP[fe]))+len(sub(RIP[pi],RIP[ti]));let dm,W;
      for(let k=0;k<14;k++){dm=app(libero&&!f?mm(B,rot(yf-base.y,-a2,0)):rot(yf,-a2,0),sub(RIP[di],RIP[pi]));W=sub(pt,dm);if(len(sub(W,T[fe]))<L*.985)break;a2-=.05}
      const Rz2=libero&&!f?mm(B,rot(yf-base.y,-a2,0)):rot(yf,-a2,0),pol=add(app(R[0],[0,-.15,1]),app(R[0],[sg*(.22+P.gin),0,0])),W2=gamba(fe,ti,pi,W,pol,R[0]);
      R[pi]=mm(tra2(app(Rz2,nor(sub(RIP[di],RIP[pi]))),nor(sub(pt,W2))),Rz2);T[di]=add(W2,mul(nor(sub(pt,W2)),len(dm)));R[di]=rot(yf,f?f.d||0:0,0);if(libero&&!f)R[di]=mm(B,rot(0,f?f.d||0:-an*.5,0))}}
  return out}
const telaio=()=>({R:new Array(NO),T:new Array(NO)});
/* le pose di riposo, misurate sulle foto e sui filmati */
const POSE={
  piedi:nuova({hy:.276,hz:.186,ct:.20,cc:[-.02,-.02,.02,.10,.18,.24,.26,.24]}),
  siede:nuova({alt:-.148,av:.062,pb:.98,l1:-.02,l2:-.06,t1:-.02,t2:.02,hy:.322,hz:.112,sca:.10,ct:-.86,cc:[.0,-.06,-.10,-.05,0,0,0,0],cy:.25,cyc:.38,gin:.12,z:[[.022,.0145,.088,0],[-.022,.0145,.088,0],[.044,.014,.030,-1.45],[-.044,.014,.030,-1.45]]}),
  sfinge:nuova({alt:-.166,av:.030,pb:.10,l1:-.10,l2:-.04,t1:.12,t2:.10,hy:.184,hz:.182,sca:.05,su:.012,ct:.18,cc:[.0,-.04,0,0,0,0,0,0],cy:.55,cyc:.30,gin:.10,gom:-.05,z:[[.034,.011,.196,-1.35],[-.031,.011,.182,-1.35],[.040,.013,-.060,-1.50],[-.040,.013,-.060,-1.50]]}),
  quatto:nuova({alt:-.092,av:-.012,pb:.20,l1:-.06,l2:.0,t1:-.02,t2:.06,hy:.248,hz:.176,su:.010,ct:.25,cc:[-.02,-.02,.04,.10,.12,.12,.12,.12],z:[[.032,.0145,.090,0],[-.032,.0145,.090,0],[.042,.015,-.080,-.70],[-.042,.015,-.086,-.70]]}),
  ciambella:nuova({rr:1.16,rx:.150,ry:-.014,alt:0,av:0,pb:1.10,l1:-.58,l2:-.60,t1:-.54,t2:-.46,hx:.016,hy:.108,hz:.074,hyaw:.0,hpit:-2.42,hrol:-1.0,sca:-.25,ct:1.0,cc:[-.28,-.36,-.42,-.42,-.38,-.32,-.28,-.24],cy:-.16,cyc:-.03,gin:-.2,z:[[.014,.125,.016,-1.5],[-.034,.125,.020,-1.5],[.004,.092,-.010,-1.75],[-.030,.100,.004,-1.80]]}),
  dorme:nuova({alt:-.160,av:.030,pb:.06,l1:-.11,l2:-.07,t1:.05,t2:.04,hy:.074,hz:.196,hpit:.02,hrol:.10,sca:.05,su:.012,ct:.16,cc:[.0,-.04,0,0,0,0,0,0],cy:.55,cyc:.34,gin:.10,gom:.0,z:[[.040,.011,.186,-1.35],[-.030,.011,.172,-1.35],[.040,.013,-.060,-1.50],[-.040,.013,-.060,-1.50]]}),
  stira:nuova({alt:-.004,av:-.030,pb:-.50,l1:.10,l2:.12,t1:.06,t2:.06,hy:.150,hz:.215,hpit:.16,su:.012,ct:-.75,cc:[.02,.05,.08,.10,.12,.12,.12,.12],z:[[.034,.0130,.235,-1.0],[-.034,.0130,.225,-1.0],[.034,.015,-.140,.05],[-.034,.015,-.146,.05]]}),
  slancio:nuova({alt:-.01,l1:.06,l2:.08,t1:.06,t2:.04,hy:.275,hz:.205,hpit:.0,ct:.05,cc:[.05,.05,.08,.08,.06,.04,.02,.02],z:[[.028,.105,.165,.9],[-.028,.100,.180,.9],[.030,-.012,-.262,1.25],[-.030,-.010,-.255,1.25]]}),
  arrivo:nuova({alt:0,l1:-.12,l2:-.12,t1:-.06,t2:.0,hy:.270,hz:.205,ct:-.30,cc:[.05,.08,.10,.10,.08,.06,.04,.04],z:[[.030,.045,.215,-.55],[-.030,.050,.195,-.55],[.034,.085,-.075,-.35],[-.034,.090,-.085,-.35]]})
};
/* La vita dei gatti. Il passo è quello vero: posteriore sinistro, anteriore sinistro, posteriore destro, anteriore destro;
   il piede sta in aria circa un quarto di secondo a qualsiasi andatura, il resto è appoggio, e il punto d'appoggio non scivola. */
const SFAS=[.22,.72,0,.5],G9=9.81,DUEPI=2*PIg,frac=x=>x-Math.floor(x),ang=a=>a-DUEPI*Math.round(a/DUEPI),caso=(a,b)=>a+Math.random()*(b-a);
const entra=t=>{t=clamp(t,0,1);return t*t*t*(t*(6*t-15)+10)};
class Gatto{
  constructor(i,az,r){this.i=i;const a=az*PIg/180;this.p=[sin(a)*r,0,cos(a)*r];this.y=a+PIg/2;this.v=0;this.w=0;this.fi=Math.random();this.P=nuova(POSE.piedi);this.nome="piedi";this.tr=null;this.via=[];this.az={tipo:"fermo",t:1};this.coda_=[];this.sc=telaio();this.b=0;this.t=Math.random()*50;
    this.F=[0,1,2,3].map(k=>{const q=POSE.piedi.z[k];return{p:this.mondo(q),a:0,y:this.y,d:0,su:0,aria:false,p0:null,a0:0}});this.testa={y:0,p:0,yv:0,pv:0,my:0,mp:0,poi:0};this.orec={S:0,D:0,mS:0,mD:0,poi:0};this.cs=0;this.csv=0;this.occhi=0;this.bat=null;this.poiB=caso(4,16);this.cam=0;this.velMeta=.5;this.tronco={y:0,p:0};this.forza=1;this.salto=null;this.respiro=0;this.posto=null;this.guarda=null}
  mondo(q,p=this.p,y=this.y){return[p[0]+q[0]*cos(y)+q[2]*sin(y),p[1]+q[1],p[2]-q[0]*sin(y)+q[2]*cos(y)]}
  /* ---------- comandi */
  vai(punti,vel=.5){this.via=punti.map(q=>q.slice());this.velMeta=vel;if(this.nome!=="piedi")this.posa("piedi",this.nome==="siede"?.75:1.25)}
  posa(n,dur=1.1){if(this.nome===n&&!this.tr)return;const da=nuova(this.P),a=nuova(POSE[n]);if(this.i){a.cy=-a.cy;a.cyc=-a.cyc;if(n==="ciambella"){a.rr=-a.rr;a.rx=-a.rx;a.hrol=-a.hrol;a.hx=-a.hx;const z=a.z;a.z=[1,0,3,2].map(k=>[-z[k][0],z[k][1],z[k][2],z[k][3]])}}this.tr={da,a,t:0,dur,n};this.nome=n;
    const lib=a.rr!==0||da.rr!==0;this.tr.lib=lib;if(!lib)this.F.forEach((f,k)=>{const q=a.z[k];f.p0=f.p.slice();f.a0=f.a;f.y0=f.y;f.d0=f.d;f.meta=this.mondo(q);f.am=q[3];f.aria=false;f.dist=Math.hypot(f.meta[0]-f.p[0],f.meta[2]-f.p[2])});else if(da.rr===0)this.tr.da.z=this.F.map(f=>{const x=f.p[0]-this.p[0],z=f.p[2]-this.p[2];return[x*cos(this.y)-z*sin(this.y),f.p[1]-this.p[1],x*sin(this.y)+z*cos(this.y),f.a]})}
  /* salta su un piano: punto d'arrivo, verso con cui si posa */
  salta(q,yaw,poi){this.salto={fase:0,t:0,da:this.p.slice(),a:q,y0:this.y,yaw,poi,ond:q[1]>this.p[1]+.3?caso(.25,.7):.12};this.posa("quatto",.42);this.v=0}
  passo(dt){
    this.t+=dt;const S=this.salto;let P;
    /* cambio di posa */
    if(this.tr){const T=this.tr;T.t+=dt;const x=clamp(T.t/T.dur,0,1);this.P=LAR(T.da,T.a,entra(x));if(!T.lib)this.F.forEach((f,k)=>{const rit=[.10,.30,.0,.20][k],u=clamp((x-rit)/.55,0,1),e=u*u*(3-2*u);for(let j=0;j<3;j+=2)f.p[j]=mix(f.p0[j],f.meta[j],e);f.p[1]=mix(f.p0[1],f.meta[1],e)+(f.dist>.014?sin(u*PIg)*Math.min(.020,f.dist*.35):0);f.a=mix(f.a0,f.am,e);f.d=0;f.y=f.y0+ang(this.y-f.y0)*e});if(x>=1){if(T.lib)this.F.forEach((f,k)=>{const q=T.a.z[k];f.p=this.mondo(q);f.a=q[3];f.y=this.y;f.d=f.su=0;f.aria=false});this.tr=null}}
    P=nuova(this.P);if(this.basso&&this.p[1]>.1&&this.nome==="piedi"&&!S){P.alt-=.048;P.hy-=.080;P.hz+=.012}let F=P.rr!==0||this.tr&&this.tr.lib?null:this.F,b=0;
    if(this.nome==="siede"&&!this.tr)F=this.lava(dt,P,F);if(S)[P,F,b]=this.volo(dt,P);else if(this.nome==="piedi")this.cammina(dt,P);
    this.accenti(dt,P);this.Pf=P;this.b=b;risolvi({p:this.p,y:this.y,b},P,F,this.sc)}
  /* si lava: la zampa sale alla bocca, la testa scende a leccarla, poi la zampa passa dietro l'orecchio */
  lava(dt,P,F){const L=this.lavo;if(!L)return F;L.t+=dt;const w=liscio(0,.6,L.t)*(1-liscio(L.dur-.6,L.dur,L.t));if(L.t>=L.dur){this.lavo=null;return F}const k=this.i,s=k?-1:1,c=(L.t%5.2)/5.2,st=liscio(.62,.68,c)*(1-liscio(.94,1,c)),b=sin(L.t*DUEPI*(st>.5?1.15:2.3));
    this.testa.my=0;this.testa.mp=0;this.guarda=null;P.hyaw+=w*s*(.18+.10*st);P.hpit+=w*(-.60+.10*b*(1-st)-.12*st-.07*b*st);P.hrol+=w*s*(-.08+.36*st);P.hy-=w*(.012+.006*st);P.hz+=w*.010;P.rb+=w*s*-.03;
    const z=[s*mix(.018,.034+.006*b,st),mix(.214+.004*b,.246+.012*b,st),mix(.196,.198-.006*b,st)],p=this.mondo(z),G=F.slice(),f=F[k];G[k]={p:[mix(f.p[0],p[0],w),mix(f.p[1],p[1],w)+.03*sin(w*PIg),mix(f.p[2],p[2],w)],a:mix(f.a,mix(.70,.35,st),w),y:this.y,d:-.9*w,su:.006*w};return G}
  cammina(dt,P){
    const V=this.via;let meta=0,ruota=0;
    if(V.length&&!(this.tr&&this.tr.t<this.tr.dur*.55)){let q=V[0],dx=q[0]-this.p[0],dz=q[2]-this.p[2],d=Math.hypot(dx,dz);while(V.length>1&&d<.42){V.shift();q=V[0];dx=q[0]-this.p[0];dz=q[2]-this.p[2];d=Math.hypot(dx,dz)}
      const fine=V.length===1,yv=q[3];if(fine&&(d<.055||this.arr)){this.arr=true;const e=yv===undefined?0:ang(yv-this.y);if(Math.abs(e)<.06||yv===undefined){this.via=[];this.arr=false}else ruota=clamp(e*2.4,-1.5,1.5)}
      else{const e=ang(Math.atan2(dx,dz)-this.y),k=Math.abs(e);ruota=clamp(e*2.6,-1.6,1.6)*(k>1?1:.85);meta=this.velMeta*clamp(1.25-k*.95,.10,1);if(fine)meta=Math.min(meta,Math.max(.10,Math.sqrt(2*.55*Math.max(0,d-.02))))}}else this.arr=false;
    this.v+=clamp(meta-this.v,-1.1*dt,.75*dt);this.w+=(ruota-this.w)*(1-Math.exp(-dt*6));if(Math.abs(this.w)<.01&&!ruota)this.w=0;
    const ve=this.v+.13*Math.abs(this.w),att=ve>.02;this.cam+=((att?1:0)-this.cam)*(1-Math.exp(-dt*(att?7:4)));
    this.y+=this.w*dt;this.p[0]+=sin(this.y)*this.v*dt;this.p[2]+=cos(this.y)*this.v*dt;
    const T=ve<.16?1.30:clamp((.235+.44*ve)/ve,.52,1.30),tsw=clamp(.275-.03*(ve-.5),.20,.30),sw=tsw/T;
    const inAria=this.F.some(f=>f.aria);if(att||inAria)this.fi+=dt/T;
    if(!this.tr||this.tr.t>this.tr.dur*.7)this.F.forEach((f,k)=>{const u=frac(this.fi-SFAS[k]),ant=k<2,q=POSE.piedi.z[k],casa=[q[0]*(ant?.80:.86),q[1],q[2]+(ant?-.012:.010)];
      if(!f.aria){const lon=Math.hypot(f.p[0]-this.mondo(casa)[0],f.p[2]-this.mondo(casa)[2]);if(u<sw*.6&&f.pro!==Math.floor(this.fi-SFAS[k])&&(att||lon>.022)){f.aria=true;f.pro=Math.floor(this.fi-SFAS[k]);f.p0=f.p.slice();f.a0=f.a;f.y0=f.y;f.u0=u;f.lun=0}}
      if(f.aria){const s=clamp((u-f.u0)/(sw-f.u0),0,1),fin=u>=sw||f.pro!==Math.floor(this.fi-SFAS[k]);const rem=(1-s)*tsw,yy=this.y+this.w*rem,pp=[this.p[0]+sin(yy)*this.v*rem,this.p[1],this.p[2]+cos(yy)*this.v*rem],av=this.v*(T-tsw)*.5,yl=yy+this.w*(T-tsw)*.45,m=this.mondo([casa[0],casa[1],casa[2]+av],pp,yl);
        const e=fin?1:s*s*(3-2*s)*.72+s*.28;f.p=[mix(f.p0[0],m[0],e),0,mix(f.p0[2],m[2],e)];const l=clamp(Math.hypot(m[0]-f.p0[0],m[2]-f.p0[2])/.40,.25,1),su=Math.pow(sin(PIg*Math.pow(s,ant?.72:.80)),1.25);f.p[1]=this.p[1]+q[1]+(fin?0:su*(ant?.034:.021)*(.45+.55*l));
        f.a=ant?mix(f.a0,-.30*l,liscio(.35,1,s))+1.15*l*sin(PIg*clamp(s*1.25,0,1)):mix(f.a0,-.42*l,liscio(.25,1,s))+.42*l*sin(PIg*clamp(s*1.5,0,1));f.d=ant?-.9*l*sin(PIg*clamp(s*1.2,0,1)):-1.0*l*sin(PIg*clamp(s*1.3,0,1));f.y=f.y0+ang(yl-f.y0)*e;f.su=mix(f.su,-.004,.2);
        if(fin||s>=1){f.aria=false;f.p[1]=this.p[1]+q[1];f.d=0;f.st=0}}
      else{const c=this.mondo(casa),z=(f.p[0]-c[0])*sin(this.y)+(f.p[2]-c[2])*cos(this.y);f.a=ant?clamp(-z*2.4,-.35,.62)*(z<0?1.15:1):clamp(-z*3.4-.05,-.42,.72);if(z<-.07&&this.v>.1)f.d=Math.max(-.75,(z+.07)*(ant?5:6));else f.d*=.8;f.su+=((ant?.010*this.cam*(1-Math.abs(z)/.16):0)-f.su)*Math.min(1,dt*9)}});
    /* il corpo asseconda le zampe */
    const c=this.cam*clamp(ve/.5,.35,1.15),f=this.fi*DUEPI;P.alt+=c*(-.007+.0038*cos(2*f+.6));P.lat+=c*.0055*sin(f+.5);P.yb+=-c*.075*cos(f-1.9);P.rb+=c*.055*sin(f-.4);P.sy+=c*.16*cos(f-1.9)+clamp(this.w*.34,-.45,.45);P.st+=c*.05*sin(f+1.2);P.pb+=c*.012*sin(2*f);P.l2+=c*.015*sin(2*f+1);
    P.hy+=-.022*c+.003*c*cos(2*f+1.4);P.hz+=.012*c+.0035*c*sin(2*f+.3);P.cy+=c*.12*sin(f-.6)-this.w*.22;P.cyc+=c*.030*sin(f-2.0)-this.w*.04;P.ct+=c*.05*sin(2*f)}
  volo(dt,P){
    const S=this.salto;S.t+=dt;let F=this.F,b=0;const d=Math.hypot(S.a[0]-S.da[0],S.a[2]-S.da[2]),dy=S.a[1]-S.da[1],dir=Math.atan2(S.a[0]-S.da[0],S.a[2]-S.da[2]);
    if(S.fase===0){this.y+=ang(dir-this.y)*(1-Math.exp(-dt*5));const x=clamp(S.t/.4,0,1);P.hpit+=clamp(Math.atan2(dy,d)*.6,-.6,.55)*x;if(S.ond>.2&&S.t>.4)P.yb+=.06*sin((S.t-.4)*24)*sin(clamp((S.t-.4)/S.ond,0,1)*PIg);
      if(S.t>.42+S.ond){S.fase=1;S.t=0;const su=Math.max(.10,dy+(this.basso&&dy>0?.055:.115));S.vy=Math.sqrt(2*G9*su);S.T=(S.vy+Math.sqrt(Math.max(.01,S.vy*S.vy-2*G9*dy)))/G9;S.P0=nuova(P);S.F0=this.F.map(f=>({p:f.p.slice(),a:f.a}))}return[P,F,0]}
    if(S.fase===1){ // la spinta: le anteriori si staccano, le posteriori si distendono
      const D=.15,x=clamp(S.t/D,0,1),e=x*x;P=LAR(S.P0,POSE.slancio,e*.8+x*.2);b=clamp(Math.atan2(dy+.25,d+.2),-.2,1.0)*.72*e;const av=[(S.a[0]-S.da[0])/S.T*D*.5*e,S.vy*D*.42*e,(S.a[2]-S.da[2])/S.T*D*.5*e];this.p=add(S.da,av);const f=this.F.map((q,k)=>{if(k>1)return q;const z=P.z[k],w=add(this.p,app(rot(this.y,b,0),[z[0],z[1],z[2]]));return{p:[mix(S.F0[k].p[0],w[0],x),mix(S.F0[k].p[1],w[1],x)+.03*sin(x*PIg),mix(S.F0[k].p[2],w[2],x)],a:mix(S.F0[k].a,.8,x),y:this.y,d:-.6*x,su:0}});for(const k of[2,3]){this.F[k].a=mix(S.F0[k].a,.55,x);this.F[k].d=-.8*x}F=f;S.b=b;
      if(x>=1){S.fase=2;S.t=0;S.y1=this.y;S.p1=this.p.slice();S.P1=nuova(P);S.vz=S.vy;const H=S.a[1]-S.p1[1];S.T=(S.vy+Math.sqrt(Math.max(.01,S.vy*S.vy-2*G9*H)))/G9}return[P,F,b]}
    if(S.fase===2){const x=clamp(S.t/S.T,0,1);this.p=[mix(S.p1[0],S.a[0],x),S.p1[1]+S.vy*S.t-.5*G9*S.t*S.t,mix(S.p1[2],S.a[2],x)];if(S.yaw!==undefined)this.y=S.y1+ang(S.yaw-S.y1)*liscio(.05,1.,x)*.86;const e=liscio(.12,.80,x);P=LAR(S.P1,POSE.arrivo,e);const giu=dy<-.1?-.62:-.10;b=mix(S.b,giu,liscio(.15,.95,x));P.hpit+=-b*.55;P.cy+=.15*sin(S.t*9);F=null;
      if(x>=1){S.fase=3;S.t=0;this.p=S.a.slice();S.b=b;S.P2=nuova(P);const R=rot(this.y,b,0);this.F.forEach((f,k)=>{const z=P.z[k],w=add(add(this.p,sub([0,.19,0],app(R,[0,.19,0]))),app(R,[z[0],z[1],z[2]]));f.p0=w;f.a0=z[3];f.y=this.y;const c=POSE.quatto.z[k];f.meta=this.mondo([c[0],c[1],c[2]+(k<2?.03:.0)]);f.am=c[3]*.6})}return[P,F,b]}
    /* atterra sulle anteriori, poi il dorso si raccoglie e arrivano le posteriori */
    const D=.34,x=clamp(S.t/D,0,1);b=S.b*(1-liscio(0,.75,x));P=LAR(S.P2,POSE.quatto,liscio(0,.8,x));P.alt-=.018*sin(x*PIg);P.hpit+=-b*.5;this.F.forEach((f,k)=>{const u=clamp((x-(k<2?0:.18+.07*(k-2)))/(k<2?.22:.45),0,1),e=u*u*(3-2*u);f.p=[mix(f.p0[0],f.meta[0],e),mix(f.p0[1],f.meta[1],k<2?Math.sqrt(u):e),mix(f.p0[2],f.meta[2],e)];f.a=mix(f.a0,f.am,e);f.d=0;f.su=0});
    if(x>=1){this.P=nuova(POSE.quatto);this.nome="quatto";this.salto=null;this.b=0;const poi=S.poi;if(S.yaw!==undefined)this.via=[[this.p[0],this.p[1],this.p[2],S.yaw]];this.posa("piedi",.55);poi&&poi()}return[P,this.F,b]}
  accenti(dt,P){
    const dor=this.nome==="ciambella"||this.nome==="dorme",T=this.testa,O=this.orec,t=this.t;
    /* sguardo: fissa, poi si volta di scatto e si riassesta, come fanno loro */
    if(!dor&&!this.salto){if(this.guarda){const g=this.guarda,dx=g[0]-this.p[0],dz=g[2]-this.p[2];T.my=clamp(ang(Math.atan2(dx,dz)-this.y),-1.25,1.25);T.mp=clamp(Math.atan2(g[1]-this.p[1]-.28,Math.hypot(dx,dz)),-.5,.7)}
      else if((T.poi-=dt)<0){const m=this.v>.1;T.my=m?caso(-.22,.22):caso(-.95,.95);T.mp=m?caso(-.16,.02):caso(-.22,.24);T.poi=m?caso(1.2,3.6):caso(1.6,6.5)}}else{T.my=0;T.mp=0}
    const kk=dor?6:46,cc=dor?5:12;T.yv+=((T.my-T.y)*kk-T.yv*cc)*dt;T.y+=T.yv*dt;T.pv+=((T.mp-T.p)*kk-T.pv*cc)*dt;T.p+=T.pv*dt;P.hyaw+=T.y;P.hpit+=T.p;P.hrol+=T.y*.10;if(!dor){P.hx+=T.y*.012;if(this.v<.1)P.sy+=T.y*.16}
    if((O.poi-=dt)<0){O.mS=dor?(Math.random()<.2?-.35:0):caso(-.55,.18);O.mD=dor?(Math.random()<.2?-.35:0):Math.random()<.6?O.mS:caso(-.55,.18);O.poi=caso(.5,dor?9:3.2)}O.S+=(O.mS-O.S)*(1-Math.exp(-dt*13));O.D+=(O.mD-O.D)*(1-Math.exp(-dt*13));P.oyS-=O.S;P.oyD-=O.D;
    /* la coda arriva sempre un attimo dopo: molla smorzata sul giro del bacino */
    this.csv+=(-this.cs*26-this.csv*5.5-this.w*2.2)*dt;this.cs+=this.csv*dt;P.cy+=this.cs;P.cyc+=this.cs*.35;if(this.nome==="siede"||this.nome==="sfinge"){const q=Math.max(0,sin(t*.43+this.i*2))**6;P.cyc+=.05*q*sin(t*2.6);P.cc=P.cc.map((x,j)=>j>5?x+.55*q*Math.max(0,sin(t*2.1+j*.4)):x)}
    if(this.nome==="piedi"){const l=.05*sin(t*.9+this.i);P.cy+=l;P.cyc+=.02*sin(t*1.3+1)}
    /* respiro: 19 al minuto quando dorme, 25 da sveglio e fermo */
    this.respiro+=dt*(dor?19:26)/60*DUEPI;const rs=sin(this.respiro);this.gonfia=(rs>0?rs:rs*.7)*(dor?.0030:.0016);
    /* palpebre */
    if(dor)this.occhi+=(1-this.occhi)*(1-Math.exp(-dt*3));else{if(!this.bat&&(this.poiB-=dt)<0){const l=Math.random()<.3;this.bat={t:0,dur:l?1.3:.30,su:l?1:Math.random()<.4?1:.55};this.poiB=caso(9,40)}const B=this.bat;let m=0;if(B){B.t+=dt;const x=B.t/B.dur;m=x>=1||x<0?0:B.su*Math.min(1,sin(x*PIg)*1.5);if(x>=1)this.bat=null}m=Math.max(m,this.sonno||0);this.occhi+=(m-this.occhi)*(1-Math.exp(-dt*22))}}
  ammicca(){this.bat={t:-.25,dur:1.6,su:1}}
}
/* Che cosa fanno: girano per la sala, si siedono, saltano sulla cassa e sugli scaffali, dormono, spariscono dietro i pilastri */
const GR=PIg/180,polo=(az,r,h=0)=>[sin(az*GR)*r,h,cos(az*GR)*r],daCentro=p=>Math.atan2(p[0],p[2]);
const NODI=[],VIC=[];
{const ag=(az,r)=>(NODI.push(polo(az,r)),VIC.push([]),NODI.length-1),lega=(a,b)=>{VIC[a].push(b);VIC[b].push(a)},A=[],B=[];
  for(let i=0;i<16;i++)A.push(ag(i*22.5,i===0?2.55:2.62));for(let i=0;i<16;i++)B.push(ag(i*22.5,i%2?6.02:5.95));
  for(let i=0;i<16;i++){lega(A[i],A[(i+1)%16]);lega(B[i],B[(i+1)%16])}
  for(let k=0;k<8;k++){const c=ag(k*45+(k%2?-3:3),4.25);lega(A[k*2],c);lega(c,B[k*2])}}
function strada(da,a){const vicino=p=>{let b=0,d=9;NODI.forEach((n,i)=>{const q=Math.hypot(n[0]-p[0],n[2]-p[2]);if(q<d){d=q;b=i}});return b},s=vicino(da),f=vicino(a),D=new Array(NODI.length).fill(1e9),P=[],Q=new Set([s]);D[s]=0;
  while(Q.size){let u=-1;for(const x of Q)if(u<0||D[x]<D[u])u=x;Q.delete(u);if(u===f)break;for(const w of VIC[u]){const c=D[u]+Math.hypot(NODI[u][0]-NODI[w][0],NODI[u][2]-NODI[w][2])*(1+.25*((w*7+u*3)%5)/5);if(c<D[w]){D[w]=c;P[w]=u;Q.add(w)}}}
  const r=[];for(let u=f;u!==undefined;u=P[u])r.unshift(NODI[u].slice());while(r.length>1&&Math.hypot(r[1][0]-da[0],r[1][2]-da[2])<Math.hypot(r[1][0]-r[0][0],r[1][2]-r[0][2])+.1)r.shift();
  if(r.length>1){const n=r.length,x=Math.hypot(a[0]-r[n-2][0],a[2]-r[n-2][2]),y=Math.hypot(r[n-1][0]-r[n-2][0],r[n-1][2]-r[n-2][2]);if(x<y)r.pop()}r.push(a.slice());return r}
const LUOGHI=window.GATTI_LUOGHI||[];
/* i passi di una scena: ognuno comincia (i) e dura finché ok() non dice di sì */
const P_={
  vai:(p,vel,yaw)=>({i(g){const q=p.slice(0,3);if(yaw!==undefined)q[3]=yaw;const s=g.p[1]>.1?[q]:[...strada(g.p,q).slice(0,-1),q];g.vai(s,vel||caso(.44,.60))},ok:g=>!g.via.length&&g.v<.03}),
  gira:yaw=>({i(g){g.vai([[g.p[0],g.p[1],g.p[2],yaw]],.3)},ok:g=>!g.via.length&&Math.abs(g.w)<.05}),
  posa:(n,d)=>({i(g){g.posa(n,d)},ok:g=>!g.tr}),
  aspetta:(a,b)=>({i(g){g.conta=caso(a,b===undefined?a:b)},ok:(g,dt)=>(g.conta-=dt)<0}),
  salta:(q,y)=>({i(g){g.fatto=false;g.salta(q,y,()=>g.fatto=true)},ok:g=>g.fatto&&!g.tr&&!g.via.length}),
  lava:d=>({i(g){g.lavo={t:0,dur:d}},ok:g=>!g.lavo}),
  fa:f=>({i:f,ok:()=>true})};
class Regia{
  constructor(){this.g=[new Gatto(0,28,2.7),new Gatto(1,-34,5.0)];this.t=0;for(const g of this.g){g.vis=1;g.passi=[];g.ora=null;g.cosa="fermo"}}
  metti(g,p,y,n="piedi"){g.p=p.slice();g.y=y;g.v=g.w=0;g.via=[];g.tr=null;g.salto=null;g.lavo=null;g.arr=false;g.nome="piedi";g.P=nuova(POSE.piedi);g.sonno=0;g.guarda=null;g.F.forEach((f,k)=>{f.p=g.mondo(POSE.piedi.z[k]);f.a=0;f.d=0;f.su=0;f.y=y;f.aria=false});if(n!=="piedi"){g.posa(n,.01);g.passo(.02);g.passo(.02)}}
  scena(g,cosa,l){g.cosa=cosa;g.passi=l;g.ora=null}
  /* chi entra ne vede passare subito uno, mentre l'altro si lava e poi salta sullo scaffale */
  avvia(yaw=0){const[a,b]=this.g,z=yaw/GR;this.metti(a,polo(z+3,2.75),(z+3)*GR+PIg/2);this.scena(a,"gira",[P_.aspetta(.5),P_.vai(polo(z+84,2.62),.52),P_.posa("siede",.9),P_.fa(g=>g.guarda=[0,1.45,0]),P_.aspetta(5,7),P_.fa(g=>g.guarda=null),P_.lava(9),P_.aspetta(3,6)]);
    this.metti(b,polo(z+28,3.7),(z+28)*GR+PIg*.80,"siede");this.scena(b,"seduto",[P_.lava(9.5),P_.fa(g=>g.guarda=[0,1.45,0]),P_.aspetta(2.5)]);b.poi_=()=>{const L=LUOGHI.find(l=>!l.dentro&&Math.abs(ang(daCentro(l.punti[0].su)-this.yaw))<.75)||LUOGHI[2];if(L)this.sale(b,L)}}
  siediti(g,poi=[]){const l=[P_.posa("siede",.9)];if(Math.random()<.45)l.push(P_.fa(q=>q.guarda=[0,1.45,0]),P_.aspetta(3,7),P_.fa(q=>q.guarda=null));l.push(P_.aspetta(3,9));if(Math.random()<.5)l.push(P_.lava(caso(6,14)),P_.aspetta(2,6));if(Math.random()<.22)l.push(P_.posa("sfinge",1.5),P_.aspetta(8,20));return[...l,...poi]}
  sale(g,L,gia){L.dentro=(L.dentro||0)+1;L.chi=L.chi||[];L.chi.push(g);g.luogo=L;g.basso=!!L.uno;const q=L.punti[Math.min(g.i,L.punti.length-1)],dorme=L.dorme,altro=L.uno?dorme:g.i&&Math.random()<.35?"dorme":dorme,via=[];
    if(!gia){const d=Math.atan2(q.su[0]-q.da[0],q.su[2]-q.da[2]);via.push(P_.vai(q.da,undefined,d),P_.fa(x=>x.cosa="salta"),P_.salta(q.su,q.y),P_.fa(x=>x.cosa="su"),P_.aspetta(.4,1.2),P_.posa("sfinge",1.4),P_.aspetta(4,9),P_.fa(x=>x.cosa="dorme"),P_.posa(altro,2.8))}
    via.push(P_.aspetta(45,120),P_.posa("sfinge",2.4),P_.fa(x=>x.cosa="su"),P_.aspetta(3,8),P_.posa("piedi",1.3),P_.posa("stira",.9),P_.aspetta(.9,1.4),P_.posa("piedi",.8));
    const giu=q.da,dd=Math.atan2(giu[0]-q.su[0],giu[2]-q.su[2]);via.push(P_.gira(dd),P_.fa(x=>x.cosa="salta"),P_.salta([giu[0],0,giu[2]]),P_.fa(x=>{this.libera(x);x.cosa="fermo"}),P_.aspetta(.3,1.2));this.scena(g,gia?"dorme":"sale",via)}
  libera(g){const L=g.luogo;if(L){L.chi=L.chi.filter(x=>x!==g);L.dentro=L.chi.length;g.luogo=null;g.basso=false}}
  scegli(g){const o=this.g[1-g.i],r=Math.random(),v=this.yaw/GR,su=g.nome!=="piedi"?[P_.posa("piedi",.85)]:[];g.guarda=null;if(g.poi_){const f=g.poi_;g.poi_=null;return f()}
    if(r<.36){let l=LUOGHI.filter(x=>x.uno?!x.dentro:(x.dentro||0)<2);if(o.luogo&&!o.luogo.uno&&o.cosa==="dorme"&&Math.random()<.6)l=[o.luogo];else{const vis=l.filter(x=>Math.abs(ang(daCentro(x.punti[0].su)-this.yaw))<this.mezzo+.35);if(vis.length&&Math.random()<.6)l=vis}if(l.length)return this.sale(g,l[Math.floor(Math.random()*l.length)])}
    if(r<.54){const k=Math.floor(Math.random()*8),a=22.5+45*k;return this.scena(g,"ombra",[...su,P_.vai(polo(a+caso(-2,2),5.9),undefined,(a+(Math.random()<.5?90:-90))*GR),P_.fa(x=>x.cosa="nascosto"),P_.posa("siede",.9),P_.aspetta(5,14),P_.fa(x=>{if(!this.visto(x.p)&&Math.random()<.7)this.altrove(x)})])}
    if(r<.64&&o.p[1]<.1&&o.cosa!=="nascosto"&&!o.via.length){const d=daCentro(o.p)/GR,R=Math.hypot(o.p[0],o.p[2]);return this.scena(g,"amico",[...su,P_.vai(polo(d+(ang(daCentro(g.p)-daCentro(o.p))>0?1:-1)*20/R,R),.5,o.y),...this.siediti(g)])}
    const a=r<.90?v+caso(-30,30):caso(-180,180),R=Math.random()<.65?caso(2.5,3.0):caso(5.7,6.2);this.scena(g,"gira",[...su,P_.vai(polo(a,R)),...(Math.random()<.7?this.siediti(g):[P_.aspetta(.8,3)])])}
  passo(dt,yaw,mezzo){this.yaw=yaw;this.mezzo=mezzo;this.t+=dt;
    for(const g of this.g){g.passo(dt);if(g.ora&&!g.ora.ok(g,dt))continue;g.ora=null;if(!g.passi.length){if(g.salto||g.tr)continue;this.scegli(g)}g.ora=g.passi.shift()||null;g.ora&&g.ora.i(g)}
    const[a,b]=this.g;if(a.p[1]<.1&&b.p[1]<.1&&!a.salto&&!b.salto){const dx=a.p[0]-b.p[0],dz=a.p[2]-b.p[2],d=Math.hypot(dx,dz);if(d<.40&&d>.01){const k=(.40-d)*dt*1.4/d;for(const[g,s]of[[a,1],[b,-1]])if(g.v>.05){g.p[0]+=dx*k*s;g.p[2]+=dz*k*s}}}}
  visto(p){return Math.abs(ang(daCentro(p)-this.yaw))<this.mezzo+.14}
  /* sparisce davvero: se nessuno guarda, il gatto è già da un'altra parte */
  altrove(g){for(let n=0;n<14;n++){const L=LUOGHI[Math.floor(Math.random()*LUOGHI.length)];if(L&&!L.dentro&&n<8){const q=L.punti[Math.min(g.i,L.punti.length-1)];if(!this.visto(q.su)){this.metti(g,q.su,q.y,L.dorme);return this.sale(g,L,true)}}
      else{const a=22.5+45*Math.floor(Math.random()*8),p=polo(a,5.9);if(!this.visto(p)){this.metti(g,p,a*GR+(Math.random()<.5?1:-1)*PIg/2);return this.scena(g,"fermo",[P_.aspetta(.5,3)])}}}}
  /* una carezza: chi dorme muove le orecchie e continua, chi passava si ferma e guarda */
  carezza(g){g.ammicca();g.orec.mS=-.5;g.orec.mD=-.2;g.orec.poi=.5;if(g.cosa==="dorme"||g.salto||g.p[1]>.1){if(g.cosa!=="dorme")g.guarda=[0,1.5,0];return}
    g.lavo=null;g.via=[];this.scena(g,"seduto",[...(g.nome==="siede"?[]:[P_.aspetta(.35),P_.posa("siede",.85)]),P_.fa(x=>x.guarda=[0,1.5,0]),P_.aspetta(6,10),P_.fa(x=>x.guarda=null),P_.aspetta(1,4)])}
}
/* Come si disegnano: la pelle segue le ossa, il pelo è fatto di gusci sovrapposti, la luce è quella delle candele vicine */
const VG=(cose)=>`#version 300 es
layout(location=0) in vec4 a;layout(location=1) in vec4 n;layout(location=2) in vec4 f;layout(location=3) in uvec4 b;layout(location=4) in vec4 w;
uniform vec4 M[${NO*3}];uniform vec3 F,R,U,eye,Q[${NO}];uniform vec2 T;uniform vec4 quad;uniform float NL,gonfia,corp,lun,palp;uniform vec3 Lp;uniform float piano;
${cose}
void main(){vec3 p=a.xyz*(32767./50000.);float L=a.w*(32767./1e6)*lun;ao=max(n.w,0.);mat=f.w;h=float(gl_InstanceID)/max(NL-1.,1.);
  vec3 N=normalize(n.xyz),Fl=f.xyz;rip=p;if(a.w>.02&&a.w*(32767./1e6)<.0018&&mat<.25)rip+=N*.0023;   // l'orecchio è sottile: il colore si legge un passo più in fuorifloat co=exp(-pow((p.z-.03)/.075,2.))*smoothstep(.13,.19,p.y);p+=N*(gonfia*co*(.6+.8*step(0.,-N.y))+corp*smoothstep(.10,.16,p.y)*step(p.z,.13));
  float g=h*L;p+=mat>.75?-N*.0008*smoothstep(.35,1.,palp):mat>.25?vec3(0.):N*g*(1.-.38*h)+Fl*g*h*.95;
  mat3x4 S=mat3x4(0.);for(int i=0;i<4;i++){int k=int(b[i])*3;S+=w[i]*mat3x4(M[k],M[k+1],M[k+2]);}
  vec4 q=vec4(p,1.);vec3 P=q*S;nw=normalize(vec4(N,0.)*S);fw=mat>.75?Fl:normalize(vec4(Fl,0.)*S);
  FINE }`;
const VCOR=VG(`out vec3 rip,nw,fw,pw,fr,rf;out float h,ao,mat,pl;`).replace("FINE",`pw=P;pl=L;fr=Fl;rf=vec3(0.);for(int i=0;i<4;i++)rf+=w[i]*Q[int(b[i])];rf=rip-rf;vec3 e=P-eye;float z=dot(e,F);vec2 c=vec2(dot(e,R),dot(e,U))/z/T;gl_Position=vec4((c-quad.xy)/quad.zw,clamp((z-.4)/9.,0.,1.)*2.-1.,1.);`);
const VOMB=VG(`out float ao,mat,h;vec3 rip,nw,fw;`).replace("FINE",`vec3 d=P-Lp;float t=(Lp.y-piano)/max(Lp.y-P.y,.05);vec3 G=Lp+d*t;G.y=piano;vec3 e=G-eye;float z=dot(e,F);vec2 c=vec2(dot(e,R),dot(e,U))/max(z,.05)/T;gl_Position=vec4((c-quad.xy)/quad.zw,0.,z<.1?-1.:1.);`);
const FCOR=`#version 300 es
precision highp float;precision highp sampler3D;in vec3 rip,nw,fw,pw,fr,rf;in float h,ao,mat,pl;out vec4 o;
uniform sampler3D corpo,capo,rumore;uniform sampler2D w4;uniform vec3 cLo,cSz,tLo,tSz,Am,Lc[3],Ld[3],F,R,U,iride,eye;uniform vec2 T,Lu;uniform float libero,base,palp,strato,fine,sguardo,lume,tempo,pup;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
float nz(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return textureLod(rumore,(i+f+.5)/32.,0.).r;}
void main(){
  vec3 e=pw-eye;float dist=length(e);vec3 d=e/dist;float az=atan(d.x,d.z),el=asin(clamp(d.y,-1.,1.));
  float sc=textureLod(w4,vec2(az/6.2831853+.5,(1.0122910-el)/2.0594885),0.).g*12.;float vis=max(libero,smoothstep(-.20,-.09,sc-dist));if(vis<.01)discard;
  vec3 N=normalize(nw),V=-d,C;float al=1.;vec3 L=vec3(0.);
  vec3 rc=vec3(-rip.x,rip.yz),cu=(rc-tLo)/tSz;   // la sala si guarda da dentro, con destra e sinistra scambiate: le macchie vanno rimesse dalla parte giusta
  if(mat>.75){ // l'occhio: iride, pupilla, e le palpebre a mandorla che scendono
    float lt=fw.z>0.?1.:-1.;vec2 q=vec2(fw.x*lt,fw.y),a=vec2(q.x*.998+q.y*.06,-q.x*.06+q.y*.998);float ap=1.-palp,ar=pow(max(1.-a.x*a.x/.78,0.),.70),su=mix(-.40,.72,ap)*ar,gi=-mix(.40,.62,ap)*pow(max(1.-a.x*a.x/.78,0.),.72);
    float lid=max(smoothstep(-.03,.03,a.y-su),smoothstep(-.03,.03,gi-a.y)),orlo=smoothstep(.17,.03,min(abs(a.y-su),abs(a.y-gi)))*step(abs(a.x),.93);
    vec2 pq=vec2(q.x+.30,q.y+.02);float r=length(pq),pu=length(pq/vec2(pup,.52));vec3 ir=mix(iride*vec3(.80,.72,.45),iride*1.25,smoothstep(.15,.50,r))*(.75+.5*nz(vec3(normalize(pq+1e-4)*9.,r*7.)));ir*=smoothstep(.72,.58,r)*.85+.15;C=mix(ir,vec3(.003),smoothstep(1.10,.90,pu));
    C*=mix(.35,1.,smoothstep(0.,-.34,a.y-su));                                    // ombra della palpebra
    vec3 Lp_=pow(textureLod(capo,clamp(cu,.008,.992),0.).rgb,vec3(2.2))*(.72+.34*nz(rip*vec3(1500.,420.,900.))+.22*nz(rip*vec3(520.,160.,320.)))*mix(.92,.60,smoothstep(.30,.95,length(q-vec2(0.,-.12))));vec3 bordo=vec3(.030,.020,.016);
    for(int i=0;i<3;i++){float nl=max(dot(N,Ld[i]),0.);vec3 H=normalize(Ld[i]+V);L+=Lc[i]*mix(C*(.25+.9*nl)+pow(max(dot(N,H),0.),500.)*4.,mix(Lp_,bordo,orlo)*max((nl+.32)/1.32,0.)*.86,lid);}
    L+=Am*mix(C,mix(Lp_,bordo,orlo),lid)*.7;L+=vec3(.70,.78,.30)*lume*sguardo*smoothstep(1.0,.4,pu)*(1.-lid);
  }else if(mat>.25){C=vec3(.62,.60,.56);for(int i=0;i<3;i++)L+=Lc[i]*C*.55;L+=Am*C;al=.42;
  }else{
    vec3 cb=(rc-cLo)/cSz;float t=smoothstep(.0,.10,cu.z)*smoothstep(.0,.07,cu.y);C=mix(textureLod(corpo,clamp(cb,.004,.996),0.).rgb,textureLod(capo,clamp(cu,.008,.992),0.).rgb,t);C=pow(C,vec3(2.2));
    vec3 fq=normalize(fr+1e-4),g=rip-fq*dot(rf,fq)*.86;float n1=nz(g*1050.),n2=nz(g*310.);
    if(h>0.){float den=n1*.72+n2*.42;al=smoothstep(h*.92-.10,h*.92+.16,den)*(1.-.45*h*h);al*=smoothstep(0.,.35,abs(dot(N,V))+.30+.4*(1.-h));}
    {float am=smoothstep(.0012,.0040,pl);C*=mix(.99,.88+.22*n1+.12*(n2-.5),am);}C*=mix(.50,1.06,h*.75+.25*strato);
    vec3 Tt=normalize(fw+N*.35);
    for(int i=0;i<3;i++){float nl=dot(N,Ld[i]),wr=max((nl+.32)/1.32,0.),TL=dot(Tt,Ld[i]),TV=dot(Tt,V),s=sqrt(max(1.-TL*TL,0.));float dif=wr*mix(.72,1.,s);
      float ri=pow(clamp(1.-abs(dot(N,V)),0.,1.),2.6)*smoothstep(.1,-.8,dot(V,Ld[i]))*h;                                  // controluce: la peluria si accende
      float sp=pow(max(sqrt(max(1.-TV*TV,0.))*s-TL*TV,0.),24.)*max(nl+.2,0.);L+=Lc[i]*(C*dif+(C*.6+.05)*ri*1.7+vec3(.05)*sp*h);}
    L+=C*Am*mix(vec3(.34,.27,.20),vec3(1.),smoothstep(-1.,.9,N.y));L*=mix(.46,1.,ao)*mix(.62,1.,smoothstep(0.,.16,pw.y-base));}
  L*=.69;vec2 z=vec2(dot(e,R),dot(e,U))/dot(e,F)/T*vec2(.82,.74);L*=1.-.32*dot(z,z);al*=vis;o=vec4(pow(aces(L),vec3(1./2.2))*al,al);}`;
const FOMB=`#version 300 es
precision mediump float;out vec4 o;uniform float quanto;void main(){o=vec4(quanto);}`;
const VQ=`#version 300 es
in vec2 p;uniform vec4 quad;uniform vec2 parte;out vec2 u,s;void main(){u=(p*.5+.5)*parte;s=quad.xy+p*quad.zw;gl_Position=vec4(s,0.,1.);}`;
const FQ=`#version 300 es
precision highp float;in vec2 u,s;out vec4 o;uniform sampler2D t,w4;uniform float om,k,forza,piano;uniform vec2 px,T;uniform vec3 F,R,U;
void main(){if(om<.5){vec4 c=texture(t,u);o=c*forza;return;}
  float a=0.,q=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){float g=(i==0?1.:.552)*(j==0?1.:.552);a+=g*texture(t,u+vec2(i,j)*1.55*px).r;q+=g;}a/=q;
  vec3 d=normalize(F+R*s.x*T.x+U*s.y*T.y);float tf=d.y<-.02?(1.62-piano)/-d.y:99.,sc=textureLod(w4,vec2(atan(d.x,d.z)/6.2831853+.5,(1.0122910-asin(d.y))/2.0594885),0.).g*12.;
  a*=smoothstep(.34,.10,abs(sc-tf));a=1.-pow(max(1.-a*k*forza,0.),1./2.2);o=vec4(0.,0.,0.,a);}`;
const RIPf=new Float32Array(RIP.flat());
const PROF=[0x8D00];   // la profondita' serve solo mentre si dipinge: si butta subito
let gl,pC,pO,pQ,geoG,geoL,texG=[],fb={},luciP=null,regia=null,SALA_=null;
const b64=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer};
const pausa=()=>new Promise(r=>setTimeout(r,0));
function filtri3(rip){for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,rip],[gl.TEXTURE_WRAP_T,rip],[gl.TEXTURE_WRAP_R,rip]])gl.texParameteri(gl.TEXTURE_3D,a,b)}
async function mattone(m){const im=new Image();im.src=m.img;await im.decode();const[nx,ny,nz]=m.n,W=im.naturalWidth,nr=Math.ceil(nz/m.nx),c=document.createElement("canvas");c.width=W;c.height=ny;const x=c.getContext("2d",{willReadFrequently:true}),t=gl.createTexture();
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_3D,t);filtri3(gl.CLAMP_TO_EDGE);gl.texStorage3D(gl.TEXTURE_3D,1,gl.RGBA8,nx,ny,nz);
  for(let r=0;r<nr;r++){const k0=r*m.nx,nk=Math.min(m.nx,nz-k0),d=new Uint8Array(nx*ny*nk*4);x.clearRect(0,0,W,ny);x.drawImage(im,0,-r*ny);const q=x.getImageData(0,0,W,ny).data;
    for(let k=0;k<nk;k++)for(let j=0;j<ny;j++){const s=(j*W+k*nx)*4;d.set(q.subarray(s,s+nx*4),(k*ny+j)*nx*4)}
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_3D,t);gl.texSubImage3D(gl.TEXTURE_3D,0,0,0,k0,nx,ny,nk,gl.RGBA,gl.UNSIGNED_BYTE,d);await pausa()}
  return{t,lo:m.lo,sz:m.n.map(n=>n*m.h)}}
function tabella(){const d=new Uint8Array(32768);let s=20261226;for(let i=0;i<d.length;i++){s=Math.imul(s^s>>>15,s|1);s^=s+Math.imul(s^s>>>7,s|61);d[i]=(s^s>>>14)&255}
  const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_3D,t);filtri3(gl.REPEAT);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage3D(gl.TEXTURE_3D,0,gl.R8,32,32,32,0,gl.RED,gl.UNSIGNED_BYTE,d);gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);return t}
function tela(n,w,h,prof){let q=fb[n];if(q&&q.w>=w&&q.h>=h)return q;if(q){w=Math.max(w,q.w);h=Math.max(h,q.h)}if(q){gl.deleteTexture(q.t);gl.deleteFramebuffer(q.f);q.r&&gl.deleteRenderbuffer(q.r)}q=fb[n]={w,h,t:gl.createTexture(),f:gl.createFramebuffer()};gl.bindTexture(gl.TEXTURE_2D,q.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);
  gl.bindFramebuffer(gl.FRAMEBUFFER,q.f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,q.t,0);if(prof){q.r=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,q.r);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,q.r)}return q}
/* luce al suolo, gruppo per gruppo, letta dal panorama: così vale anche l'ombra dei pilastri */
function leggiLuci(mappe,bella){luciP={W:256,H:84,g:mappe,b:bella}}
function suolo(p){const W=luciP.W,H=luciP.H,r=Math.hypot(p[0],p[2]),az=Math.atan2(p[0],p[2]),out=new Float32Array(17);let n=0;
  for(const[da,dr]of[[0,0],[.05,0],[-.05,0],[0,.18],[0,-.18]]){const el=Math.atan2(-1.62,r+dr),x=Math.floor(((az+da)/DUEPI+.5)*W+W)%W,y=clamp(Math.floor((58*GR-el)/(118*GR)*H),0,H-1),i=y*W+x;n++;let tot=.02;for(let g=0;g<17;g++)tot+=luciP.g[g][i];for(let g=0;g<17;g++)out[g]+=luciP.b[i]*luciP.g[g][i]/tot}for(let g=0;g<17;g++)out[g]/=n;return out}
const GATTI={pronti:false,fonti:()=>[[VCOR,FCOR,[]],[VOMB,FOMB,[]],[VQ,FQ,["p"]]],
  async avvia(ctx,prog,mappe,bella,fiamme){gl=ctx;leggiLuci(mappe,bella);const D=window.GATTI_DATI,v=b64(D.v),i=b64(D.i);await pausa();
    pC=prog(VCOR,FCOR,[]);pO=prog(VOMB,FOMB,[]);pQ=prog(VQ,FQ,["p"]);
    /* due corpi: uno fitto per quando ci si avvicina, uno leggero per le ombre e per quando il gatto è lontano */
    const corpo=(v,i,n,nb)=>{const G={va:gl.createVertexArray(),n,nb};gl.bindVertexArray(G.va);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,v,gl.STATIC_DRAW);const s=24;
      gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.SHORT,true,s,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.BYTE,true,s,8);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,4,gl.BYTE,true,s,12);gl.enableVertexAttribArray(3);gl.vertexAttribIPointer(3,4,gl.UNSIGNED_BYTE,s,16);gl.enableVertexAttribArray(4);gl.vertexAttribPointer(4,4,gl.UNSIGNED_BYTE,true,s,20);
      const e=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,e);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,i,gl.STATIC_DRAW);gl.bindVertexArray(null);return G};
    geoG=corpo(v,i,D.nf,D.nb);geoL=corpo(b64(D.v2),b64(D.i2),D.nf2,0);delete D.v2;delete D.i2;
    this.rumore=tabella();await pausa();for(const m of D.manti)texG.push([await mattone(m[0]),await mattone(m[1])]);delete D.v;delete D.i;delete D.manti;this.fiamme=fiamme;regia=new Regia();this.regia=regia;this.pronti=true},
  /* V: {F,R,U,tx,ty,yaw,pw,ph,quad:va del quadrato,w4,I,lat} */
  passo(dt,V){if(!this.avviata){this.avviata=true;regia.avvia(V.yaw)}regia.passo(dt,V.yaw,V.lat)},
  /* sui telefoni cambiare foglio a meta' disegno costa carissimo: "prepara" dipinge i gatti e le ombre a parte, prima della sala;
     "posa" li appoggia sulla sala gia' dipinta, senza piu' staccarsi dallo schermo */
  prepara(V,t){this.fila=[];const inq=[];for(const g of regia.g){const c=g.sc.T[2],e=[c[0],c[1]-1.62,c[2]],z=dotv(e,V.F);if(z<.5)continue;const r=.40,x=dotv(e,V.R)/z/V.tx,y=dotv(e,V.U)/z/V.ty,rx=r/z/V.tx,ry=r/z/V.ty;g.schermo=null;if(Math.abs(x)-rx*1.3>1||Math.abs(y)-ry*1.8>1)continue;inq.push({g,x,y,rx,ry,z})}
    if(!inq.length)return;inq.sort((a,b)=>b.z-a.z);const I=V.I;
    for(const q of inq){const g=q.g;g.schermo=q;
      /* luci: le tre più forti hanno una direzione, il resto è diffuso */
      const alto=g.p[1]>.1,rr=Math.hypot(g.p[0],g.p[2]),k=alto?Math.max(.5,(rr-.75)/rr):1;g.ls=g.ls||null;if(!g.ls||(g.lt=(g.lt||0)+1)%6===0){const n=suolo([g.p[0]*k,0,g.p[2]*k]);if(g.ls&&!g.salta1)for(let i=0;i<17;i++)g.ls[i]+=(n[i]-g.ls[i])*.25;else g.ls=n}
      const nuovo=!V.alterna||g.nq!==V.n-1,pari=(V.n+g.i)%2===0,fresco=nuovo||pari,ombre=nuovo||!pari;g.nq=V.n;   // sui telefoni un quadro si ridisegna il gatto, in quello dopo le sue ombre: il lavoro resta uguale da un quadro all'altro
      const c=g.sc.T[2],L=[];let amb=0;for(let i=0;i<17;i++){const v=g.ls[i]*I[i];if(v<1e-5)continue;let b=null,bd=0;for(const f of this.fiamme)if(f[4]===i){const d=[f[0]-c[0],f[1]-c[1],f[2]-c[2]],w=f[3]/(dotv(d,d)+.15);if(w>bd){bd=w;b=f}}if(b)L.push({v,p:b});else amb+=v}
      L.sort((a,b)=>b.v-a.v);const al=1/.215,D=L.slice(0,3);let restante=amb;L.slice(3).forEach(l=>restante+=l.v);const LC=new Float32Array(9),LD=new Float32Array(9);D.forEach((l,i)=>{const d=nor([l.p[0]-c[0],l.p[1]-c[1],l.p[2]-c[2]]),f=l.v*al*.74/Math.max(d[1],.38);LC.set([f*1.43,f*.88,f*.41],i*3);LD.set(d,i*3);restante+=l.v*.30});const a=restante*al;g.dir=D;g.luc=a;
      const scura=Math.min(1,(D[0]?D[0].v:0)/(1e-6+restante));
      /* ossa */
      const M=g.M||(g.M=new Float32Array(NO*12)),S=g.sc;for(let i=0;i<NO;i++){const Rm=S.R[i],T=S.T[i],r=RIP[i],sc=g.i===1&&(i===IX.orecchioS||i===IX.orecchioD)?.90:1;for(let j=0;j<3;j++){const x=Rm[3*j]*sc,y=Rm[3*j+1]*sc,z=Rm[3*j+2]*sc;M[i*12+j*4]=x;M[i*12+j*4+1]=y;M[i*12+j*4+2]=z;M[i*12+j*4+3]=T[j]-(x*r[0]+y*r[1]+z*r[2])}}
      gl.bindVertexArray(geoL.va);
      /* ombre a terra */
      if(!alto||g.nome!=="piedi"||true){const piano=g.salto?(g.p[1]>.3?0:0):g.p[1],qx=q.rx*2.1,qy=q.ry*1.55,b0=[g.p[0],piano-1.62,g.p[2]],z0=dotv(b0,V.F);if(z0>.3){const cx=dotv(b0,V.R)/z0/V.tx,cy=dotv(b0,V.U)/z0/V.ty,W2=clamp(Math.round(qx*V.pw*.6/16)*16,96,512),H2=clamp(Math.round(qy*V.ph*.6/16)*16,64,384),u=pO.u;
        g.dove=[cx,cy,qx,qy,piano];
        if(ombre){g.om=[];const voci=[[null,.62]];D.slice(0,2).forEach(l=>voci.push([l,l.v/(1e-6+L.reduce((s,x)=>s+x.v,0)+amb)*.86]));
        voci.forEach(([l,forza],vi)=>{if(l&&(l.p[1]<g.p[1]+.34||g.p[1]>.1||forza<.10))return;const o=tela("omb"+g.i+vi,512,384,true);gl.bindVertexArray(geoL.va);gl.bindFramebuffer(gl.FRAMEBUFFER,o.f);gl.viewport(0,0,W2,H2);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(pO.p);gl.uniform4fv(u.M,M);gl.uniform3fv(u.F,V.F);gl.uniform3fv(u.R,V.R);gl.uniform3fv(u.U,V.U);gl.uniform2f(u.T,V.tx,V.ty);gl.uniform3f(u.eye,0,1.62,0);gl.uniform4f(u.quad,cx,cy,qx,qy);gl.uniform1f(u.NL,1);gl.uniform1f(u.gonfia,0);gl.uniform1f(u.corp,.004);gl.uniform1f(u.lun,1);gl.uniform1f(u.piano,piano);
          const vicino=q.rx*V.pw>150,ns=V.liv>1?2:l?(vicino?4:3):(vicino?5:3);gl.uniform1f(u.quanto,1/ns);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LESS);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);
          for(let s=0;s<ns;s++){gl.clear(gl.DEPTH_BUFFER_BIT);const a=s*2.4+.5,rg=l?(l.p[4]===16?.13:.035):.55,h=l?0:1.1;const P=l?[l.p[0]+cos(a)*rg,l.p[1]+.06+sin(a)*rg*.4,l.p[2]+sin(a)*rg]:[g.p[0]+(s?cos(a)*rg:0),piano+h,g.p[2]+(s?sin(a)*rg:0)];gl.uniform3fv(u.Lp,P);gl.drawElementsInstanced(gl.TRIANGLES,geoL.n,gl.UNSIGNED_SHORT,0,1)}
          gl.invalidateFramebuffer(gl.FRAMEBUFFER,PROF);g.om.push({o,l,forza,W2,H2})})}
        for(const m of g.om)this.fila.push([m,g,g.dove])}}
      /* il gatto */
      const W1=clamp(Math.ceil(q.rx*V.pw*1.9/32)*32,128,1024),H1=clamp(Math.ceil(q.ry*V.ph*1.9/32)*32,128,1024),o=tela("cor"+g.i,Math.max(W1,V.tel?448:640),Math.max(H1,V.tel?448:640),true),u=pC.u,NL=V.liv>1?(W1>400?9:6):W1>520?(V.liv?13:18):W1>260?(V.liv?9:13):W1>170?9:7,[co,te]=texG[g.i];if(fresco||g.te!==o.t){g.te=o.t;g.tm=[W1/o.w,H1/o.h];gl.bindVertexArray(geoL.va);gl.bindFramebuffer(gl.FRAMEBUFFER,o.f);gl.viewport(0,0,W1,H1);gl.clearColor(0,0,0,0);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(pC.p);
      gl.uniform4fv(u.M,M);gl.uniform3fv(u.Q,RIPf);gl.uniform3fv(u.F,V.F);gl.uniform3fv(u.R,V.R);gl.uniform3fv(u.U,V.U);gl.uniform2f(u.T,V.tx,V.ty);gl.uniform3f(u.eye,0,1.62,0);gl.uniform1f(u.libero,0);gl.uniform4f(u.quad,q.x,q.y,q.rx,q.ry);gl.uniform1f(u.gonfia,g.gonfia||0);gl.uniform1f(u.corp,g.i?.0022:0);gl.uniform1f(u.lun,g.i?1.12:.92);
      for(const[i,n,tt,ty]of[[0,"corpo",co.t,gl.TEXTURE_3D],[1,"capo",te.t,gl.TEXTURE_3D],[2,"w4",V.w4,gl.TEXTURE_2D],[3,"rumore",this.rumore,gl.TEXTURE_3D]]){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(ty,tt);gl.uniform1i(u[n],i)}
      gl.uniform3fv(u.cLo,co.lo);gl.uniform3fv(u.cSz,co.sz);gl.uniform3fv(u.tLo,te.lo);gl.uniform3fv(u.tSz,te.sz);gl.uniform3f(u.Am,a*1.38,a*.86,a*.41);gl.uniform1f(u.base,g.p[1]);gl.uniform3fv(u.Lc,LC);gl.uniform3fv(u.Ld,LD);gl.uniform1f(u.palp,g.occhi);gl.uniform1f(u.strato,NL>1?1:0);gl.uniform3fv(u.iride,g.i?[.235,.235,.070]:[.19,.235,.115]);gl.uniform1f(u.pup,g.pup=.46);
      {const h=app(g.sc.R[IX.testa],[0,0,1]),e=nor([-c[0],1.62-c[1],-c[2]]);gl.uniform1f(u.sguardo,liscio(.90,.985,dotv(h,e)))}gl.uniform1f(u.lume,Math.min(.5,(I[0]+I[1])*.16));gl.uniform1f(u.tempo,t%1000);
      gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.ONE,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);const vic=W1>(V.tel?460:400),Gc=vic?geoG:geoL;gl.bindVertexArray(Gc.va);gl.uniform1f(u.NL,NL);gl.drawElementsInstanced(gl.TRIANGLES,Gc.n,gl.UNSIGNED_SHORT,0,NL);if(vic&&W1>560){gl.uniform1f(u.NL,1);gl.drawElementsInstanced(gl.TRIANGLES,geoG.nb,gl.UNSIGNED_SHORT,geoG.n*2,1)}gl.invalidateFramebuffer(gl.FRAMEBUFFER,PROF)}
      this.fila.push([null,g,[q.x,q.y,q.rx,q.ry],o])}
    gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindVertexArray(null)},
  posa(V){if(!this.fila||!this.fila.length)return;gl.useProgram(pQ.p);const w=pQ.u;gl.bindVertexArray(V.quad);gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,V.w4);gl.uniform1i(w.w4,2);gl.uniform1i(w.t,0);gl.uniform2f(w.T,V.tx,V.ty);gl.uniform3fv(w.F,V.F);gl.uniform3fv(w.R,V.R);gl.uniform3fv(w.U,V.U);gl.activeTexture(gl.TEXTURE0);
    for(const[m,g,d,c]of this.fila){gl.uniform4f(w.quad,d[0],d[1],d[2],d[3]);gl.uniform1f(w.forza,g.vis);
      if(m){const{o,l,forza,W2,H2}=m,piano=d[4],sf=l?1:1.9;gl.bindTexture(gl.TEXTURE_2D,o.t);gl.uniform1f(w.om,1);gl.uniform1f(w.k,l?forza:.80*clamp(1-(g.p[1]-piano)*2.2,0,1));gl.uniform1f(w.piano,piano);gl.uniform2f(w.px,sf/o.w*1.6,sf/o.h*1.6);gl.uniform2f(w.parte,W2/o.w,H2/o.h);gl.blendFunc(gl.ZERO,gl.ONE_MINUS_SRC_ALPHA)}
      else{gl.bindTexture(gl.TEXTURE_2D,c.t);gl.uniform1f(w.om,0);gl.uniform2f(w.parte,g.tm[0],g.tm[1]);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}
      gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
    gl.disable(gl.BLEND);gl.bindVertexArray(null)},
  tocca(x,y){for(const g of regia?regia.g:[]){const q=g.schermo;if(q&&Math.abs(x-q.x)<Math.max(q.rx*.75,.07)&&Math.abs(y-q.y)<Math.max(q.ry*.75,.05))return g}return null}
};
/*RITRATTO*/
window.GATTI=GATTI;
})();
