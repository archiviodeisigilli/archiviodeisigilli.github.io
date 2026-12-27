/* La sala: panorama a 360 gradi già illuminato. Ogni candela e ogni braciere ha il proprio strato di luce:
   qui li si mescola fotogramma per fotogramma, così la luce trema e le ombre si muovono davvero. */
/* le immagini grandi esistono in due pesi: AVIF per chi lo legge, WebP per tutti gli altri.
   La cartella a/ c'e' solo dove <html> ha data-leggero */
window.LEGGERO=(()=>{const si=!("leggero" in document.documentElement.dataset)?Promise.resolve(false):new Promise(ok=>{const i=new Image();i.onload=()=>ok(i.width===2);i.onerror=()=>ok(false);setTimeout(()=>ok(false),1500);i.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAAJAAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAAAgAAAAIAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAALG1kYXQSAAoIGAA2iAhoNCAyFhlHh4Yhh5555oAAAJBAyPuVFeSlxTg="});
  return(script,n)=>si.then(v=>v?script("a/"+n).catch(()=>script(n)):script(n))})();
window.SALA=(()=>{
  const cv=document.getElementById("sala"),D=Math.PI/180,EL_ALTO=58,EL_BASSO=-60;
  const RIDOTTO=matchMedia("(prefers-reduced-motion:reduce)").matches;
  const NG=17,FUOCO=16,PORTA_D=7.56,PW=.70,PS=1.95,PR=.86,FR=3.3,LUME=1.12,ALTO=2.02;       // gruppi di luce, misure della porta, distanza dell'archivista, altezza del lume e del cappuccio
  let gl,pr={},tex={},geo={},pronta=false,ferma=true,t0=0,ultimo=0,scala=Math.min(devicePixelRatio||1,2),modo="sala",telefono=false,nq=0;
  const v={yaw:0,pitch:-.05,zoom:1,vy:0,vp:0,meta:null};
  /* luce.meta: 0 leggio, 1-7 le porte, 8 la brace dell'ultima, 9 i bracieri */
  const luce={ora:new Float32Array(10),meta:new Float32Array(10)};
  const fig={az:9,verso:1,attiva:false,da:0,passi:0,t:0,forza:0,vel:0,sosta:0,dove:0};
  const anta={k:0,phi:0,meta:0,dur:1.7};
  /* chi seguire con lo sguardo, quando si tocca un gatto */
  let segue=null,piccolo=false;
  /* il passo: conta che i quadri arrivino regolari, più che tanti. Se lo schermo fatica si toglie peso un gradino alla volta.
     Mentre si caricano gatti e porte non si giudica: li' gli scatti passano da soli. Se poi tutto fila liscio si riprova a salire; se non regge si torna giu' e per una settimana non si insiste */
  const passo={liv:0,min:0,v:[],r:16.7,calmo:false,prova:0,grado:[],carichi:0,buoni:0,tetto:0};
  function gradini(){const d=devicePixelRatio||1;passo.grado=(telefono?[[1.75,0],[1.5,1],[1.25,1],[1.1,2]]:[[2,0],[1.5,1],[1.25,1],[1,2]]).map(([s,g])=>[Math.min(s,d),g]);
    try{const q=JSON.parse(localStorage.getItem("archivio-passo-2")||"null");if(q&&Date.now()-q.d<6048e5){passo.liv=Math.min(3,q.l|0);passo.tetto=Math.min(3,q.t|0)}}catch(e){}metti(passo.liv)}
  function metti(l,scrivi){passo.liv=l;passo.buoni=0;scala=passo.grado[l][0];passo.v=[];if(scrivi)try{localStorage.setItem("archivio-passo-2",JSON.stringify({l,t:passo.tetto,d:Date.now()}))}catch(e){}}
  function misura(ms){if(passo.carichi>0||ms>250||window.FISSA||passo.blocca)return;const q=passo.v;q.push(ms);if(q.length<48)return;passo.v=[];
    const s=q.slice().sort((a,b)=>a-b),med=s[24],storti=q.filter(x=>x>med*1.45||x<med*.62).length;passo.r=Math.min(passo.r,Math.max(6.9,s[3]));
    if(passo.prova){const p=passo.prova;passo.prova=0;if(med>p*.8)return metti(passo.liv-1)}                                            // togliere peso non è servito: era lo schermo ad andare piano
    if(passo.salito&&med>passo.prima*1.35){passo.salito=false;passo.tetto=passo.liv+1;return metti(passo.tetto,true)}                           // piu' nitido ma piu' lento: non vale la pena
    const male=storti>5||med>40,tardo=med>27&&!passo.min&&!passo.tentato;
    if(male){passo.buoni=0;passo.brutti=(passo.brutti||0)+1;if(passo.brutti<2)return;passo.brutti=0;if(passo.salito){passo.salito=false;passo.tetto=passo.liv+1}if(passo.liv<3)metti(passo.liv+1,true);else if(!passo.min)passo.min=33.3-passo.r*.5}
    else{passo.brutti=0;if(tardo&&passo.liv<3){passo.tentato=true;passo.prova=med;metti(passo.liv+1)}
      else if(storti<2&&med<19&&!passo.calmo&&++passo.buoni>=8){passo.buoni=0;if(passo.salito){passo.salito=false;metti(passo.liv,true)}else if(passo.liv>passo.tetto&&!passo.min){passo.salito=true;passo.prima=med;metti(passo.liv-1)}}}}
  let fiamme=[],suFig=null,stanza=null,ognuno=null,porteOra=0;

  const COM=`#version 300 es
precision highp float;
mediump vec3 aces(mediump vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
float gr(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}`;
  const VS=`#version 300 es
in vec2 p;out vec2 s;void main(){s=p;gl_Position=vec4(p,0.,1.);}`;
  const FS=COM+`
in vec2 s;out vec4 o;
uniform sampler2D bella,w0,w1,w2,w3,w4,brace,figura,interno,porte,lume;
uniform vec3 F,R,U;uniform vec2 T;uniform vec4 I[5];uniform float Ib,lod,lodP,Ip,tempo;uniform vec4 fig,zonaB,zonaI;uniform vec3 porta;
const float PI=3.14159265;
mediump float som;
vec2 uvd(float az,float el){return vec2(az/(2.*PI)+.5,(${EL_ALTO}.*PI/180.-el)/(${EL_ALTO-EL_BASSO}.*PI/180.));}
/* le porte hanno una loro immagine, tre volte più fitta: serve quando ci si avvicina */
mediump vec3 fitta(vec2 uv,mediump vec3 L){
  float t=uv.x*8.-4.,k=floor(t+.5),x=(t-k)*768.,y=uv.y*2017.;int i=int(mod(k+8.,8.));bool u=i==0;
  vec2 m=u?vec2(139.,735.):vec2(97.,828.),g=vec2((x+m.x)/(2.*m.x),(y-m.y)/(1197.-m.y));if(g.x<0.||g.x>1.||g.y<0.||g.y>1.)return L;
  vec2 b=u?vec2(834.,1386.):vec2(582.,1107.),o=u?vec2(2328.,0.):vec2(float((i-1)%4)*582.,float((i-1)/4)*1107.);vec2 f=min(g,1.-g)*b;
  mediump vec3 P=textureLod(porte,(o+clamp(g*b,vec2(1.),b-1.))/vec2(3162.,2214.),lodP).rgb;return mix(L,P,Ip*smoothstep(3.,20.,min(f.x,f.y)));}
float quanta(vec2 uv){
  vec4 a=textureLod(w0,uv,0.),b=textureLod(w1,uv,0.),c=textureLod(w2,uv,0.),d=textureLod(w3,uv,0.);float e=textureLod(w4,uv,0.).r;
  a*=a;b*=b;c*=c;d*=d;e*=e;const vec4 u=vec4(1.);
  float w=dot(a,I[0])+dot(b,I[1])+dot(c,I[2])+dot(d,I[3])+e*I[4].x,tot=max(dot(a,u)+dot(b,u)+dot(c,u)+dot(d,u)+e,.02);
  return w/tot;}
mediump vec3 luce(vec2 uv,mediump float w){
  mediump vec3 L=textureLod(bella,uv,lod).rgb;if(Ip>0.)L=fitta(uv,L);L=pow(L,vec3(2.6))*4.;
  som=w;L*=som+.010;return L*mix(vec3(.78,.95,1.26),vec3(1.),smoothstep(.0,.35,som));}
bool arco(float x,float y){x=abs(x);if(y<${PS})return x<${PW}&&y>.07;float r=${((PR*PR+PW*PW)/(2*PW)).toFixed(5)},c=r-${PW};return (x+c)*(x+c)+(y-${PS})*(y-${PS})<r*r;}
void main(){
  vec3 d=normalize(F+R*s.x*T.x+U*s.y*T.y);
  float az=atan(d.x,d.z),el=asin(clamp(d.y,-1.,1.));vec2 uv=uvd(az,el);
  mediump float lq=texture(lume,s*.5+.5).r;mediump vec3 L=luce(uv,lq*lq*2.);
  if(porta.z>.5){ // l'anta che gira sui cardini
    float da=az-porta.x;da-=2.*PI*floor(da/(2.*PI)+.5);
    if(abs(da)<.30){
      float ds=cos(el)*sin(da),dd=cos(el)*cos(da),t0=${PORTA_D}/dd,ap=smoothstep(.02,1.1,porta.y);
      vec2 ui=(vec2(da/(2.*PI),uv.y)-zonaI.xy)/zonaI.zw;vec3 In=vec3(0.);
      if(ui.x>0.&&ui.x<1.&&ui.y>0.&&ui.y<1.){In=pow(textureLod(interno,ui,0.).rgb,vec3(2.6))*4.;}
      In*=.92+.10*sin(tempo*5.3)*sin(tempo*3.1);
      if(arco(t0*ds,1.62+t0*d.y)){
        float cs=cos(porta.y),sn=sin(porta.y),t=(${PORTA_D}*cs+${PW}*sn)/(dd*cs-ds*sn),x=(t*ds+${PW})*cs+(t*dd-${PORTA_D})*sn,y=1.62+t*d.y;
        L=In*1.25;
        if(t>0.&&x>0.&&x<${2*PW}&&arco(x-${PW},max(y,.08))){
          float q=x-${PW};vec2 u2=uvd(porta.x+atan(q/${PORTA_D}),atan((y-1.62)/length(vec2(q,${PORTA_D}))));
          L=luce(u2,quanta(u2))*mix(1.,.20,sn)+vec3(.10,.055,.022)*ap*smoothstep(${2*PW},.2,x)*.35;}
      }else L+=In*ap;
    }}
  vec2 ub=(uv-zonaB.xy)/zonaB.zw;
  if(ub.x>0.&&ub.x<1.&&ub.y>0.&&ub.y<1.){vec3 e=pow(textureLod(brace,ub,0.).rgb,vec3(2.6))*4.;float n=.86+.14*sin(tempo*2.3+az*40.)*sin(tempo*1.7+el*31.);L+=e*Ib*n;}
  if(fig.z>0.){ // l'archivista non si vede mai: si vede l'ombra che il leggio gli getta addosso alla pietra
    float t=textureLod(w4,uv,0.).g*12.*cos(el);
    float da=az-fig.x;da-=2.*PI*floor(da/(2.*PI)+.5);
    if(t>${FR}&&abs(da)<.45){
      float y=1.62+t*tan(el),h=(${LUME}+(y-${LUME})*${FR}/t)/${ALTO},lon=clamp((t-${FR})/4.3,0.,1.);
      float orlo=smoothstep(.62,.0,h),sw=.016*sin(tempo*2.9)*orlo+.010*sin(h*8.-tempo*3.7)*orlo+.012*sin(tempo*1.45);
      vec2 q=vec2((${FR}*sin(da))*fig.y/1.24+.5+sw,1.-(h+.010*fig.w));
      if(q.x>.0&&q.x<1.&&q.y>.0&&q.y<1.){
        float m=textureLod(figura,q,1.4+1.5*lon).a*.62+textureLod(figura,q,3.4+.9*lon).a*.38;
        L*=1.-.88*fig.z*smoothstep(${FR},${FR+1.5},t)*smoothstep(.04,.80,m);}}
  }
  L*=.69;vec2 z=s*vec2(.82,.74);L*=1.-.32*dot(z,z);
  o=vec4(pow(aces(L),vec3(1./2.2))+(gr(gl_FragCoord.xy+fract(tempo)*61.)-.5)*.016,1.);
}`;
  /* quanta luce arriva in ogni punto: si calcola in piccolo, perché cambia piano da un punto all'altro */
  const FL=FS.slice(0,FS.indexOf("void main(){"))+`void main(){vec3 d=normalize(F+R*s.x*T.x+U*s.y*T.y);vec2 uv=uvd(atan(d.x,d.z),asin(clamp(d.y,-1.,1.)));float q=quanta(uv);o=vec4(sqrt(clamp(q*.5,0.,1.))+(gr(gl_FragCoord.xy)-.5)/255.,0.,0.,1.);}`;
  let lume=null;
  function telaLume(w,h){if(lume&&lume.w===w&&lume.h===h)return lume;if(lume){gl.deleteTexture(lume.t);gl.deleteFramebuffer(lume.f)}lume={w,h,t:nuovaTex(false,false),f:gl.createFramebuffer()};gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.bindFramebuffer(gl.FRAMEBUFFER,lume.f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,lume.t,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null);return lume}
  /* una stanza: immagine ferma, due candele che respirano ognuna per conto suo */
  const FT=COM+`
in vec2 s;out vec4 o;uniform sampler2D bella,peso;uniform vec2 taglio,I2;uniform vec3 tinta;uniform float tempo;
void main(){vec2 uv=vec2(s.x,-s.y)*taglio*.5+.5;vec3 L=pow(texture(bella,uv).rgb,vec3(2.6))*4.;float a=texture(peso,uv).r;
  float w=a*I2.x+(1.-a)*I2.y;L*=w*.62;float g=dot(L,vec3(.3,.59,.11));L=mix(vec3(g),L,tinta.x)*vec3(tinta.y,1.,tinta.z);
  vec2 z=s*vec2(.72,.78);L*=1.-.42*dot(z,z);o=vec4(pow(aces(L),vec3(1./2.2))+(gr(gl_FragCoord.xy+fract(tempo)*61.)-.5)*.014,1.);}`;
  const VF=`#version 300 es
in vec2 p;in vec4 q;in vec3 k;uniform vec3 F,R,U;uniform vec2 T,taglio;uniform float tempo,piatta;uniform highp int alone;out vec2 u;out float it,se,fu;out float piega;
void main(){vec2 c,e;float z=1.;u=p;it=k.x;se=k.y;fu=k.z;
  float g=q.w*(alone==1?(fu>.5?.42:.30):.046);vec2 f=vec2(1.,alone==1?1.:1.5);if(fu>.5&&alone==0)f=vec2(1.35,1.75);
  if(piatta>.5){c=vec2(q.x*2.-1.,1.-q.y*2.)/taglio;g=q.w*(alone==1?5.5:1.);e=p*g*f;if(alone==0)e.y+=g*1.18;float a=q.z;e=vec2(e.x*cos(a)-e.y*sin(a),e.x*sin(a)+e.y*cos(a));piega=0.;gl_Position=vec4(c+e*vec2(T.x,1.)/taglio.y,0.,1.);}
  else{z=dot(q.xyz,F);c=vec2(dot(q.xyz,R),dot(q.xyz,U))/z/T;piega=fu>.5?0.:clamp(-c.x*.34,-.38,.38);e=p*g*f;if(alone==0)e.y+=g*(fu>.5?1.25:.62);
    gl_Position=z<.05?vec4(9.,9.,9.,1.):vec4(c+e/z/T,0.,1.);}}`;
  const FF=`#version 300 es
precision highp float;in vec2 u;in float it,se,fu,piega;out vec4 o;uniform float tempo;uniform highp int alone;
float h1(float x){return fract(sin(x*91.7)*4375.5);}
float n(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=i.x+i.y*57.;return mix(mix(h1(a),h1(a+1.),f.x),mix(h1(a+57.),h1(a+58.),f.x),f.y);}
void main(){
  if(alone==1){float r=length(u);float a=exp(-r*5.2)*.30*(1.-smoothstep(.75,1.,r));o=vec4(vec3(1.,.52,.18)*a*it*(fu>.5?.75:1.),0.);return;}
  float y=u.y*.5+.5;
  if(fu>.5){ // lingue di fuoco
    float t=tempo*1.35+se*19.;vec2 p=vec2(u.x*1.7+se*7.,y*2.1-t*1.9);
    float a=n2(p*1.6)*.55+n2(p*3.4+3.)*.28+n2(p*7.+9.)*.17;float x=u.x+(a-.5)*(.35+1.1*y);
    float alt=.72+.28*n(t*1.3+se*5.);float lar=.62*pow(max(1.-y/alt,0.),.62)*(.55+.45*smoothstep(0.,.16,y));
    float m=smoothstep(lar,lar*.25,abs(x))*smoothstep(1.,.55,y/alt+.45*(a-.4));m*=smoothstep(0.,.07,y);
    float q=clamp(m*1.5-y*.75+.15*(a-.5),0.,1.);
    vec3 c=mix(vec3(.75,.10,.012),vec3(1.,.46,.09),q)*m;c=mix(c,vec3(1.,.80,.42)*m,smoothstep(.62,1.,q));o=vec4(c*it*.52,.36*m);return;}
  float t=tempo*2.6+se*37.;
  float bx=(n(t+y*1.6)-.5)*.62*y*y+(n(t*2.3+y*3.)-.5)*.24*y+piega*y*y*1.1;
  float x=u.x-bx,al=(.70+.24*n(t*.8+5.)+.10*(n(t*3.1)-.5))*mix(.72,1.06,clamp(it,0.,1.)),h=y/al;
  float lar=.40*pow(max(h,0.),.42)*pow(max(1.-h,0.),.80)*1.55+.0001;
  float d=abs(x)/lar,m=(h>0.&&h<1.)?1.-smoothstep(.45,1.,d):0.,cuore=(h>0.&&h<1.)?1.-smoothstep(.0,.72,d+abs(h-.34)*.9):0.;
  vec3 c=mix(vec3(1.,.36,.06),vec3(1.,.80,.42),clamp(m*1.2-.1,0.,1.))*m*1.15+vec3(1.,.93,.74)*cuore*.9;
  c+=vec3(.10,.22,.75)*m*smoothstep(.22,.02,h)*.8;c*=smoothstep(.0,.10,h);o=vec4(c*min(it*1.25,1.1),0.);}`;
  window.FIAMMA={V:VF,F:FF};                       // le stesse fiammelle servono all'ingresso
  /* le parti pesanti si preparano senza fermare lo schermo: i programmi si compilano da parte, le immagini si aprono da parte e si caricano a strisce */
  const respiro=()=>new Promise(r=>setTimeout(r,60));
  async function calma(max=9000){for(const f=performance.now()+max;performance.now()<f;){await respiro();if(!v.meta&&!segue&&Math.abs(v.vy)+Math.abs(v.vp)<.01&&performance.now()-toccato>500)return}}
  let toccato=0;
  async function scalda(lista){const x=gl.getExtension("KHR_parallel_shader_compile");if(!x)return;const L=[];for(const[a,b,nomi]of lista){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,a],[gl.FRAGMENT_SHADER,b]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);gl.attachShader(p,h)}nomi.forEach((n,i)=>gl.bindAttribLocation(p,i,n));gl.linkProgram(p);L.push(p);pronti.set(a+b,p)}
    for(let k=0;k<200&&!L.every(p=>gl.getProgramParameter(p,x.COMPLETION_STATUS_KHR));k++)await respiro()}
  const pronti=new Map(),aperta=async i=>{if(!window.createImageBitmap)return i;try{return await createImageBitmap(i)}catch(e){return i}};
  async function aStrisce(i,W,H,n){await i.decode?.().catch(()=>{});const t=nuovaTex(false,true),l=Math.floor(Math.log2(Math.max(W,H)))+1;gl.texStorage2D(gl.TEXTURE_2D,l,gl.RGBA8,W,H);
    for(let k=0;k<n;k++){const y=Math.floor(H*k/n),h=Math.floor(H*(k+1)/n)-y,b=await createImageBitmap(i,0,y,W,h);await calma(1500);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);gl.texSubImage2D(gl.TEXTURE_2D,0,0,y,gl.RGBA,gl.UNSIGNED_BYTE,b);b.close&&b.close()}
    await calma();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);gl.generateMipmap(gl.TEXTURE_2D);return t}
  function programma(a,b,nomi){const p=pronti.get(a+b)||gl.createProgram();if(pronti.has(a+b)&&gl.getProgramParameter(p,gl.LINK_STATUS)){pronti.delete(a+b);const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const q=gl.getActiveUniform(p,i).name;u[q.replace("[0]","")]=gl.getUniformLocation(p,q)}return{p,u}}for(const[t,s]of[[gl.VERTEX_SHADER,a],[gl.FRAGMENT_SHADER,b]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}
    nomi.forEach((n,i)=>gl.bindAttribLocation(p,i,n));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));
    const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const q=gl.getActiveUniform(p,i).name;u[q.replace("[0]","")]=gl.getUniformLocation(p,q)}return{p,u}}
  function nuovaTex(ripeti,mip){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,ripeti?gl.REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);return t}
  const daImg=(i,rip,mip)=>{const t=nuovaTex(rip,mip);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB8,gl.RGB,gl.UNSIGNED_BYTE,i);if(mip)gl.generateMipmap(gl.TEXTURE_2D);return t};
  const immagine=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src});
  const script=src=>new Promise((ok,no)=>{const s=document.createElement("script");s.src=src+"?356e3f73";s.onload=ok;s.onerror=no;document.head.append(s)});
  function texFigura(){ // la sagoma dell'archivista, di profilo: cappuccio, schiena curva, un librone al petto, le chiavi alla cintola
    const c=document.createElement("canvas");c.width=512;c.height=1024;const x=c.getContext("2d");x.fillStyle="#fff";x.strokeStyle="#fff";x.lineJoin=x.lineCap="round";
    const f=(p,...b)=>{x.beginPath();x.moveTo(...p);for(const q of b)q.length>2?x.bezierCurveTo(...q):x.lineTo(...q);x.closePath();x.fill()};
    f([118,1016],[132,870,150,720,164,560],[172,452,158,372,178,300],[186,250,206,214,222,186],[224,120,250,58,306,34],[344,26,360,52,366,88],[378,112,392,134,390,152],[372,160,362,176,356,196],[352,214,344,226,346,244],[372,272,384,322,386,372],[392,470,384,560,392,660],[400,790,424,900,446,1016]);
    f([300,300],[352,300,398,340,420,398],[430,430,424,456,404,462],[372,470,336,462,306,452]);
    x.save();x.translate(410,392);x.rotate(-.20);x.fillRect(-46,-74,82,138);x.fillStyle="#0000";x.restore();
    x.lineWidth=7;x.beginPath();x.moveTo(214,560);x.quadraticCurveTo(196,600,200,640);x.stroke();x.beginPath();x.arc(200,662,20,0,7);x.stroke();x.lineWidth=9;for(const[a,l]of[[-10,58],[4,72],[16,50]]){x.beginPath();x.moveTo(200+a,680);x.lineTo(200+a*1.6,680+l);x.stroke()}
    x.globalCompositeOperation="destination-out";x.lineWidth=5;x.beginPath();x.moveTo(366,330);x.lineTo(388,436);x.stroke();
    return c}
  async function carica(avanti){
    gl=cv.getContext("webgl2",{antialias:false,alpha:false,powerPreference:"high-performance"});if(!gl)throw new Error("webgl2");
    const mx=gl.getParameter(gl.MAX_TEXTURE_SIZE),rete=navigator.connection||{};
    const piccola=mx<6144||rete.saveData||/2g|3g/.test(rete.effectiveType||"");
    window.STANZA={};window.STANZE={};const tel=matchMedia("(pointer:coarse)").matches&&Math.min(screen.width,screen.height)<900,media=tel||mx<8192||(navigator.deviceMemory||8)<4;telefono=tel;gradini();   // tre misure: computer, telefono, telefono vecchio o linea lenta
    const grande=piccola?"stanza-leggera.js":media?"stanza-media.js":"stanza-piena.js";let f=0;
    await Promise.all([script("stanza-luci.js"),piccola?script(grande):LEGGERO(script,grande)].map(p=>p.then(()=>avanti(++f/4))));
    const S=window.STANZA;fiamme=S.fiamme;
    const [bella,brace,interno,...pesi]=await Promise.all([immagine(S.bella).catch(()=>script(grande).then(()=>immagine(S.bella))),...[S.brace,S.interno,...S.pesi].map(immagine)]);avanti(.8);
    pr.sala=programma(VS,FS,["p"]);pr.lume=programma(VS,FL,["p"]);pr.tavolo=programma(VS,FT,["p"]);pr.fiam=programma(VF,FF,["p","q","k"]);
    tex.bella=daImg(bella,true,true);tex.w=bella.naturalWidth;tex.brace=daImg(brace);tex.interno=daImg(interno);
    piccolo=piccola;const mini=document.createElement("canvas");mini.width=256;mini.height=84;const mx2=mini.getContext("2d",{willReadFrequently:true}),leggi=(i,f)=>{mx2.drawImage(i,0,0,256,84);const q=mx2.getImageData(0,0,256,84).data,o=new Float32Array(256*84);for(let k=0;k<o.length;k++)o[k]=f(q,k*4);return o},lin=x=>Math.pow(x/255,2.6)*4,mBella=leggi(bella,(q,k)=>.30*lin(q[k])+.59*lin(q[k+1])+.11*lin(q[k+2])),mPesi=[];
    for(let g=0;g<17;g++)mPesi.push(leggi(pesi[g],(q,k)=>(q[k]/255)**2));
    const W=pesi[0].naturalWidth,H=pesi[0].naturalHeight,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d",{willReadFrequently:true});
    for(let j=0;j<5;j++){const d=new Uint8Array(W*H*4);for(let k=0;k<4&&j*4+k<pesi.length;k++){x.drawImage(pesi[j*4+k],0,0);const q=x.getImageData(0,0,W,H).data;for(let i=0;i<W*H;i++)d[i*4+k]=q[i*4]}
      tex["w"+j]=nuovaTex(true,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,W,H,0,gl.RGBA,gl.UNSIGNED_BYTE,d);if(j<4)await 0}
    tex.figura=nuovaTex(false,true);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,texFigura());gl.generateMipmap(gl.TEXTURE_2D);
    geo.q=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,geo.q);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
    geo.f=gl.createBuffer();geo.fd=new Float32Array(fiamme.length*7);
    geo.va=gl.createVertexArray();gl.bindVertexArray(geo.va);gl.bindBuffer(gl.ARRAY_BUFFER,geo.q);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
    geo.vf=gl.createVertexArray();gl.bindVertexArray(geo.vf);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
    gl.bindBuffer(gl.ARRAY_BUFFER,geo.f);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.FLOAT,false,28,0);gl.vertexAttribDivisor(1,1);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,3,gl.FLOAT,false,28,16);gl.vertexAttribDivisor(2,1);
    cv.addEventListener("webglcontextlost",e=>{e.preventDefault();location.reload()});
    delete S.bella;delete S.pesi;delete S.brace;delete S.interno;pronta=true;avanti(1);
    passo.carichi=piccola?1:2;const fatto=()=>setTimeout(()=>passo.carichi--,700);
    script("gatti-dati.js").then(()=>script("gatti.js")).then(()=>scalda(GATTI.fonti())).then(()=>GATTI.avvia(gl,programma,mPesi,mBella,fiamme)).catch(e=>console.warn("gatti",e)).finally(fatto);
    if(!piccola)script("stanza-porte.js").then(()=>immagine(S.porte)).then(async i=>{tex.porte=window.createImageBitmap?await aStrisce(i,i.naturalWidth,i.naturalHeight,6).catch(()=>daImg(i,false,true)):daImg(i,false,true);delete S.porte}).catch(()=>{}).finally(fatto);
  }
  /* le stanze si caricano la prima volta che ci si avvicina alla porta */
  const stanze={};
  function prepara(id){const o=innerWidth/innerHeight>.95?"o":"v",n=id+"-"+o;return stanze[n]||(stanze[n]=(async()=>{await LEGGERO(script,"stanze/"+n+".js");const s=STANZE[n],[b,p]=await Promise.all([immagine(s.bella),immagine(s.peso)]);const[b2,p2]=await Promise.all([aperta(b),aperta(p)]);const r={b:daImg(b2,false,true),p:daImg(p2),ar:b.naturalWidth/b.naturalHeight,fiamme:s.fiamme,tinta:id==="vuoto"?[.38,.80,.90]:[1,1,1]};delete s.bella;delete s.peso;return r})().catch(e=>{delete stanze[n];throw e}))}
  let W=1,H=1,tx=1,ty=1,Fv,Rv,Uv,Wc=0,Hc=0;
  const misuraTelo=()=>{Wc=cv.clientWidth||innerWidth;Hc=cv.clientHeight||innerHeight};
  if(window.ResizeObserver)new ResizeObserver(misuraTelo).observe(cv);addEventListener("resize",misuraTelo);
  function vista(){
    if(!Wc)misuraTelo();W=Wc;H=Hc;const a=W/H;
    let vf=(a<.62?88:a<.85?78:a<1.2?66:54)*D;vf=2*Math.atan(Math.tan(vf/2)/v.zoom);ty=Math.tan(vf/2);tx=ty*a;if(tx>1.2){tx=1.2;ty=tx/a}
    const vm=Math.atan(ty);const su=EL_ALTO*D-vm-.02,giu=EL_BASSO*D+vm+.02;v.pitch=su<giu?(su+giu)/2:Math.min(su,Math.max(giu,Math.min(.5,Math.max(-.55,v.pitch))));
    const cy=Math.cos(v.yaw),sy=Math.sin(v.yaw),cp=Math.cos(v.pitch),sp=Math.sin(v.pitch);
    Fv=[sy*cp,sp,cy*cp];Rv=[cy,0,-sy];Uv=[-sy*sp,cp,-cy*sp];
  }
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  /* punto della sala (angolo in gradi, distanza, altezza) -> pixel */
  function proietta(azg,dist,alt,lato=0){const a=azg*D,p=[Math.sin(a)*dist+Math.cos(a)*lato,alt-1.62,Math.cos(a)*dist-Math.sin(a)*lato],z=dot(p,Fv);if(z<.05)return null;return{x:(dot(p,Rv)/z/tx*.5+.5)*W,y:(.5-dot(p,Uv)/z/ty*.5)*H,z}}
  const dAng=(a,b)=>{let d=a-b;return d-2*Math.PI*Math.round(d/(2*Math.PI))};
  const rum=(t,s)=>{const i=Math.floor(t),q=t-i,h=n=>{const r=Math.sin(n*127.1+s*311.7)*43758.5453;return r-Math.floor(r)},u=q*q*(3-2*q);return h(i)*(1-u)+h(i+1)*u};
  /* il tremolio: un respiro lento, un fremito veloce e, ogni tanto, la fiamma che quasi si spegne */
  function tremola(t,s){if(RIDOTTO)return 1;const a=rum(t*1.5,s),b=rum(t*6.2,s+30),c=rum(t*15,s+60),g=rum(t*.37,s+90),cala=g>.74?Math.min(1,(g-.74)*7)*(.35+.65*rum(t*8,s+120)):0;return (.80+.30*a+.20*(b-.5)+.13*(c-.5))*(1-.42*cala)}
  function tremaFuoco(t){if(RIDOTTO)return 1;return .74+.34*rum(t*2.3,7)+.26*(rum(t*7.5,17)-.5)+.14*(rum(t*19,27)-.5)}
  function disegnaFiamme(n,d,piatta,taglio,t){
    gl.bindVertexArray(geo.vf);gl.bindBuffer(gl.ARRAY_BUFFER,geo.f);gl.bufferData(gl.ARRAY_BUFFER,d.subarray(0,n*7),gl.DYNAMIC_DRAW);const u=pr.fiam.u;gl.useProgram(pr.fiam.p);
    gl.uniform1f(u.piatta,piatta?1:0);gl.uniform1f(u.tempo,t%1000);if(piatta){gl.uniform2f(u.taglio,taglio[0],taglio[1]);gl.uniform2f(u.T,H/W,1)}else{gl.uniform3fv(u.F,Fv);gl.uniform3fv(u.R,Rv);gl.uniform3fv(u.U,Uv);gl.uniform2f(u.T,tx,ty)}
    gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);for(const a of[1,0]){gl.uniform1i(u.alone,a);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n)}gl.disable(gl.BLEND);gl.bindVertexArray(null)}
  function lega(u,l){l.forEach(([n,t],i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(u[n],i)})}
  let tremito=1,entrato=0;const luciOra=new Float32Array(20);
  function quadro(ms){
    if(ferma)return;requestAnimationFrame(quadro);const da=ms-ultimo;if(!window.FISSA&&da<(modo!=="sala"?(passo.calmo?44:27):Math.max(passo.min,telefono?10.2:0)))return;   // dentro le stanze bastano 30 fotogrammi
    const dt=Math.min(.05,(ms-ultimo)/1000||.016);ultimo=ms;nq++;const t=(ms-t0)/1000,via0=passo.qd?performance.now():0;if(passo.qd)passo.qd.push(da);if(modo==="sala"&&ms-entrato>1500)misura(da);
    if(!Wc)misuraTelo();const pw=Math.round(Wc*scala),ph=Math.round(Hc*scala);if(cv.width!==pw||cv.height!==ph){cv.width=pw;cv.height=ph}
    gl.viewport(0,0,pw,ph);
    if(modo==="stanza"&&stanza){
      W=Wc;H=Hc;const a=W/H,taglio=a>stanza.ar?[1,stanza.ar/a]:[a/stanza.ar,1],A=tremola(t,201),B=tremola(t,233),u=pr.tavolo.u;tremito=(A+B)/2;
      gl.useProgram(pr.tavolo.p);lega(u,[["bella",stanza.b],["peso",stanza.p]]);gl.uniform2f(u.taglio,...taglio);gl.uniform2f(u.I2,A,B);gl.uniform3fv(u.tinta,stanza.tinta);gl.uniform1f(u.tempo,t%1000);gl.bindVertexArray(geo.va);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
      const d=geo.fd;stanza.fiamme.forEach((f,i)=>d.set([f[0],f[1],f[2],f[3],(f[4]?B:A)*.95,i*.37+.1,0],i*7));disegnaFiamme(stanza.fiamme.length,d,true,taglio,t);ognuno&&ognuno(tremito);return}
    if(v.meta){const m=v.meta;m.t=Math.min(1,m.t+dt/m.dur);const e=m.curva==="entra"?m.t*m.t*(1.6-.6*m.t):m.t<.5?4*m.t**3:1-Math.pow(-2*m.t+2,3)/2;v.yaw=m.y0+m.dy*e;v.pitch=m.p0+(m.p1-m.p0)*e;v.zoom=m.z0*Math.pow(m.z1/m.z0,e);if(m.t>=1){v.meta=null;m.fine&&m.fine()}}
    else if(segue){const q=segue.g.sc.T[4],r=Math.hypot(q[0],q[2]),k=1-Math.exp(-dt*(segue.t+=dt)*1.6);v.yaw+=dAng(Math.atan2(q[0],q[2]),v.yaw)*Math.min(k,.14);v.pitch+=(Math.atan2(q[1]-1.62,r)-v.pitch)*Math.min(k,.12);v.zoom+=(segue.zoom-v.zoom)*Math.min(k,.045);if(r<.1)segue=null}
    else{v.yaw+=v.vy*dt;v.pitch+=v.vp*dt;const k=Math.exp(-dt*3.4);v.vy*=k;v.vp*=k}
    if(anta.phi!==anta.meta){const s=Math.sign(anta.meta-anta.phi);anta.phi+=s*dt*1.42/anta.dur*(.35+1.3*Math.sin(Math.min(1,Math.max(0,anta.phi/1.42))*Math.PI));if(s>0?anta.phi>anta.meta:anta.phi<anta.meta)anta.phi=anta.meta}
    vista();
    for(let i=0;i<10;i++)luce.ora[i]+=(luce.meta[i]-luce.ora[i])*(1-Math.exp(-dt*(i==8?.8:1.1)));
    if(fig.attiva){
      fig.t+=dt;const g=dAng(fig.az,v.yaw),bordo=Math.atan(tx);
      if(fig.sosta>0&&fig.verso*g>fig.dove){fig.sosta-=dt;fig.vel+=(0-fig.vel)*(1-Math.exp(-dt*5))}else fig.vel+=(.098-fig.vel)*(1-Math.exp(-dt*2.2));
      const via=fig.t>30||Math.abs(dAng(fig.az,fig.da))>bordo*2+.75;fig.forza+=((via?0:1)-fig.forza)*(1-Math.exp(-dt*(via?1.5:1.1)));
      fig.az+=fig.verso*dt*fig.vel;fig.passi+=dt*fig.vel/.098;if(fig.passi>.92){fig.passi=0;suFig&&suFig(g/(bordo*1.6),Math.max(.12,1-Math.abs(g)/2)*fig.forza)}
      if(via&&fig.forza<.02||fig.t>4&&fig.verso*g>bordo+.42)fig.attiva=false}
    const I=luciOra,FI=tremaFuoco(t);I[0]=luce.ora[0]*tremola(t,1);I[1]=luce.ora[0]*tremola(t,2);I[FUOCO]=luce.ora[9]*FI;
    for(let k=1;k<8;k++){let f=luce.ora[k];if(fig.attiva){const q=Math.abs(dAng(fig.az,k*Math.PI/4));f*=1-.30*fig.forza*Math.exp(-q*q*26)}I[2*k]=f*.84*tremola(t,2*k+1);I[2*k+1]=f*.84*tremola(t,2*k+2)}
    tremito=I[0]*.5+I[1]*.5;
    {const lw=Math.max(64,Math.round(pw/3)),lh=Math.max(64,Math.round(ph/3)),q=telaLume(lw,lh),w=pr.lume.u;gl.bindFramebuffer(gl.FRAMEBUFFER,q.f);gl.viewport(0,0,lw,lh);gl.useProgram(pr.lume.p);lega(w,[["w0",tex.w0],["w1",tex.w1],["w2",tex.w2],["w3",tex.w3],["w4",tex.w4]]);gl.uniform3fv(w.F,Fv);gl.uniform3fv(w.R,Rv);gl.uniform3fv(w.U,Uv);gl.uniform2f(w.T,tx,ty);gl.uniform4fv(w.I,I);gl.bindVertexArray(geo.va);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}
    let gattiV=null;if(window.GATTI&&GATTI.pronti){const V={F:Fv,R:Rv,U:Uv,tx,ty,yaw:v.yaw,pw,ph,quad:geo.va,w4:tex.w4,I,lat:Math.atan(tx),tel:telefono,alterna:telefono||passo.liv>1,n:nq,liv:piccolo?2:passo.grado.length?passo.grado[passo.liv][1]:0};try{GATTI.passo(RIDOTTO?0:dt,V);if(anta.phi<.02&&v.zoom<4&&!GATTI.spenti){GATTI.prepara(V,t);gattiV=V}}catch(e){GATTI.pronti=false;console.warn("gatti",e)}}
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,pw,ph);
    const u=pr.sala.u;gl.useProgram(pr.sala.p);lega(u,[["bella",tex.bella],["w0",tex.w0],["w1",tex.w1],["w2",tex.w2],["w3",tex.w3],["w4",tex.w4],["brace",tex.brace],["figura",tex.figura],["interno",tex.interno],["porte",tex.porte||tex.interno],["lume",lume.t]]);
    gl.uniform3fv(u.F,Fv);gl.uniform3fv(u.R,Rv);gl.uniform3fv(u.U,Uv);gl.uniform2f(u.T,tx,ty);gl.uniform1f(u.tempo,t%1000);
    gl.uniform4fv(u.I,I);gl.uniform1f(u.Ib,luce.ora[8]);{const q=Math.log2(tex.w/(2*Math.PI)*(2*tx/pw))-.35;gl.uniform1f(u.lod,Math.max(0,q));gl.uniform1f(u.lodP,Math.max(0,Math.log2(18432/(2*Math.PI)*(2*tx/pw))-.45))}if(tex.porte)porteOra=Math.min(1,porteOra+dt*.9);gl.uniform1f(u.Ip,porteOra);
    gl.uniform4f(u.fig,Math.atan2(Math.sin(fig.az),Math.cos(fig.az)),fig.verso,fig.attiva?fig.forza:0,RIDOTTO?0:Math.sin(fig.passi/.92*Math.PI));gl.uniform4fv(u.zonaB,STANZA.zona);gl.uniform4fv(u.zonaI,STANZA.zonaI);
    const pa=anta.k*Math.PI/4;gl.uniform3f(u.porta,Math.atan2(Math.sin(pa),Math.cos(pa)),anta.phi,anta.phi>.002?1:0);
    gl.bindVertexArray(geo.va);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
    const d=geo.fd;fiamme.forEach((f,i)=>{const g=f[4],b=g===FUOCO;let k=I[g];if(fig.attiva&&g>1&&!b){const a=Math.atan2(f[0],f[2]);k*=1-.62*fig.forza*Math.exp(-Math.pow(dAng(a,fig.az)/.085,2))}d.set([f[0],f[1]-1.62-(b?0:.012*f[3]),f[2],f[3]*(b?.92+.16*FI:1),b?.75+.35*(k-.5):Math.min(1.15,k),i*.137,b?1:0],i*7)});
    if(gattiV)try{GATTI.posa(gattiV)}catch(e){GATTI.pronti=false;console.warn("gatti",e)}
    disegnaFiamme(fiamme.length,d,false,null,t);SUONI.gira(v.yaw,v.zoom);ognuno&&ognuno(tremito);if(passo.js)passo.js.push(performance.now()-via0);
  }
  return{carica,prepara,peso:metti,v,luce,fig,anta,proietta,dAng,vista,
    get pronta(){return pronta},get lat(){return Math.atan(tx)},get modo(){return modo},passo,
    suQuadro(f){ognuno=f},
    via(){if(!pronta||!ferma)return;ferma=false;ultimo=entrato=performance.now();if(!t0)t0=ultimo;requestAnimationFrame(quadro)},
    sosta(){ferma=true},
    guarda(azg,zoom,pitch,dur,fine,curva){segue=null;const y=v.yaw;v.vy=v.vp=0;v.meta={t:0,dur:RIDOTTO?.01:dur,y0:y,dy:dAng(azg*D,y),p0:v.pitch,p1:pitch,z0:v.zoom,z1:zoom,fine,curva}},
    apriAnta(k){anta.k=k;anta.dur=RIDOTTO?.02:1.7;anta.meta=1.42},chiudiAnta(){anta.dur=RIDOTTO?.02:1.3;anta.meta=0},
    async entra(id){const s=await prepara(id);stanza=s;modo="stanza"},esci(){modo="sala";entrato=performance.now()},
    /* un gatto toccato: lo sguardo lo segue finché non si trascina altrove */
    segui(g){v.meta=null;v.vy=v.vp=0;segue={g,t:.25,zoom:Math.max(1.9,Math.min(3.1,Math.hypot(g.p[0],g.p[2])*.72))}},get segue(){return segue},
    passa(suono){if(fig.attiva||modo!=="sala"||v.zoom>1.25)return false;suFig=suono;const b=Math.atan(tx);fig.verso=Math.random()<.5?1:-1;fig.az=fig.da=v.yaw-fig.verso*(b+.16);fig.passi=0;fig.t=0;fig.forza=0;fig.vel=.098;fig.sosta=Math.random()<.45?1.6+Math.random()*1.4:0;fig.dove=(Math.random()-.5)*b*.7;fig.attiva=true;return true},
    trascina(dx,dy,dt){toccato=performance.now();const k=2*Math.atan(tx)/W;v.meta=null;segue=null;v.yaw-=dx*k;v.pitch+=dy*k;const q=Math.max(.008,dt);v.vy=v.vy*.5-.5*dx*k/q;v.vp=v.vp*.5+.5*dy*k/q}
  };
})();
