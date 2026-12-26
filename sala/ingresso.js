/* L'ingresso: un portone di quercia con la torre spezzata incisa nel legno.
   Le linee si accendono un momento, le ante girano sui cardini, dietro c'e' il buio. Tutto in metri, centrato sull'incisione. */
window.PORTONE={};
window.INGRESSO=(()=>{
  const cv=document.getElementById("portone"),RIDOTTO=matchMedia("(prefers-reduced-motion:reduce)").matches;
  const E=2.56,DW=.54,ALTO=.26,FRECCIA=.66,SOTTO=-1.27,DIAM=1.0;      // occhio-porta, mezza luce, imposta, freccia, soglia, diametro del cerchio inciso
  let gl,pr={},viva=false,t0=0,prima=0,tipo="",quale=null,segno=null,buf,arr,vq,vf,W=1,H=1,s=1,cx=.5,cy=.4;
  const st={luce:0,acceso:0,brace:0,phi:0},corse=[];
  const VS=`#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
  const R=((FRECCIA*FRECCIA+DW*DW)/(2*DW));
  const FS=`#version 300 es
precision highp float;out vec4 o;
uniform sampler2D bella,peso,segno;uniform vec4 riq;uniform vec2 A;uniform vec3 vista;uniform vec2 centro;uniform float tempo,acceso,brace,phi;
float gr(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec2 inr(vec2 q,vec4 r){return vec2((q.x-r.x)/(r.z-r.x),(r.y-q.y)/(r.y-r.w));}
float dentro(vec2 u,float b){vec2 a=smoothstep(vec2(0.),vec2(b),u)*smoothstep(vec2(0.),vec2(b),1.-u);return a.x*a.y;}
bool arco(float x,float y){x=abs(x);if(y<${ALTO})return x<${DW}&&y>${SOTTO};float c=${(R-DW).toFixed(5)};return (x+c)*(x+c)+(y-${ALTO})*(y-${ALTO})<${(R*R).toFixed(5)};}
vec3 porta(vec2 q){vec2 u=inr(q,riq);vec3 L=pow(texture(bella,u).rgb,vec3(2.6))*4.;float w=texture(peso,u).r;return L*(w*A.x+(1.-w)*A.y)*dentro(u,.05);}
/* le linee incise si accendono dal centro verso le lettere */
vec3 brage(vec2 q){if(brace<.004||max(abs(q.x),abs(q.y))>.525)return vec3(0.);vec2 u=q/1.06*vec2(1.,-1.)+.5;float m=texture(segno,u).r,l=textureLod(segno,u,4.2).r,f=smoothstep(length(q)-.02,length(q)+.12,acceso*.66);
  float v=.82+.18*sin(tempo*7.+q.x*31.)*sin(tempo*5.3+q.y*27.);return (vec3(1.55,.50,.085)*m*m+vec3(.85,.24,.045)*l*.42)*f*brace*v;}
void main(){
  vec2 px=vec2(gl_FragCoord.x,vista.y-gl_FragCoord.y),q=vec2(px.x-centro.x,centro.y-px.y)/vista.z;vec3 L;
  if(!arco(q.x,q.y)){L=porta(q);L*=.80/(1.+.42*dot(L,vec3(.3,.59,.11)));}
  else if(phi<.0005)L=porta(q)+brage(q);
  else{L=vec3(.0012,.0009,.0007);float cs=cos(phi),sn=sin(phi);
    for(int k=0;k<2;k++){float sg=k==0?-1.:1.,X=sg*q.x,u=(${DW}-X)/(cs+X*sn/${E});if(u<0.||u>${DW})continue;float z=(${E}+u*sn)/${E};vec2 c=vec2(sg*(${DW}-u),q.y*z);if(!arco(c.x*.999,c.y))continue;L=(porta(c)+brage(c))*mix(1.,.10,sn);}}
  L*=.66;vec2 z=(px/vista.xy*2.-1.);z.y=(px.y-centro.y)/vista.y*1.5;L*=1.-.40*min(1.,dot(z,z)*.55);
  o=vec4(pow(aces(L),vec3(1./2.2))+(gr(gl_FragCoord.xy+fract(tempo)*61.)-.5)*.014,1.);
}`;
  function prog(a,b,nomi){const p=gl.createProgram();for(const[t,x]of[[gl.VERTEX_SHADER,a],[gl.FRAGMENT_SHADER,b]]){const h=gl.createShader(t);gl.shaderSource(h,x);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}
    nomi.forEach((n,i)=>gl.bindAttribLocation(p,i,n));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const q=gl.getActiveUniform(p,i).name;u[q.replace("[0]","")]=gl.getUniformLocation(p,q)}return{p,u}}
  const img=x=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=x});
  const script=x=>new Promise((ok,no)=>{const e=document.createElement("script");e.src=x+"?7b13f74f";e.onload=ok;e.onerror=no;document.head.append(e)});
  const tex=i=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);for(const[a,b]of[["WRAP_S","CLAMP_TO_EDGE"],["WRAP_T","CLAMP_TO_EDGE"],["MAG_FILTER","LINEAR"],["MIN_FILTER","LINEAR_MIPMAP_LINEAR"]])gl.texParameteri(gl.TEXTURE_2D,gl["TEXTURE_"+a],gl[b]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB8,gl.RGB,gl.UNSIGNED_BYTE,i);gl.generateMipmap(gl.TEXTURE_2D);return t};
  async function prendi(k,file){await LEGGERO(script,file);const d=PORTONE[k],[b,p]=await Promise.all([img(d.bella),img(d.peso)]);const r={b:tex(b),p:tex(p),r:d.riquadro,f:d.fiamme};delete PORTONE[k];return r}
  const fatte={};
  /* il sigillo occupa lo spazio che il testo gli lascia */
  function misura(){
    W=cv.clientWidth||innerWidth;H=cv.clientHeight||innerHeight;const t=document.querySelector("#soglia .testo").getBoundingClientRect(),largo=H<520&&W>H;let alto=largo?H:Math.max(140,t.top||H*.6);
    const d=largo?Math.min(H*.80,W*.36):Math.min(W*.72,alto*(W<700?.86:.66),H*.42);s=d/DIAM;cx=largo?W*.26:W/2;cy=largo?H*.5:alto*(W<700?.50:.52);
    return W/2/s>.79||largo?"o":"v";
  }
  function scegli(){const k=misura();if(k===tipo)return fatte[k];tipo=k;if(fatte[k]&&fatte[k].b)quale=fatte[k];return fatte[k]||(fatte[k]=prendi(k,"ingresso-"+k+".js")).then(r=>{fatte[k]=r;if(tipo===k)quale=r;return r})}
  const rum=(t,k)=>{const i=Math.floor(t),q=t-i,h=n=>{const r=Math.sin(n*127.1+k*311.7)*43758.5453;return r-Math.floor(r)},u=q*q*(3-2*q);return h(i)*(1-u)+h(i+1)*u};
  function tremola(t,k){if(RIDOTTO)return 1;const a=rum(t*1.5,k),b=rum(t*6.2,k+30),c=rum(t*15,k+60),g=rum(t*.37,k+90),cala=g>.74?Math.min(1,(g-.74)*7)*(.35+.65*rum(t*8,k+120)):0;return(.80+.30*a+.20*(b-.5)+.13*(c-.5))*(1-.42*cala)}
  function corri(chi,a,sec,curva){return new Promise(ok=>{corse.push({chi,da:st[chi],a,t:0,sec:RIDOTTO?.05:sec,curva:curva||(x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2),ok})})}
  function quadro(ms){
    if(!viva)return;requestAnimationFrame(quadro);const dt=Math.min(.05,(ms-prima)/1000||.016);prima=ms;const t=(ms-t0)/1000;if(!quale)return;
    for(let i=corse.length-1;i>=0;i--){const c=corse[i];c.t=Math.min(1,c.t+dt/c.sec);st[c.chi]=c.da+(c.a-c.da)*c.curva(c.t);if(c.t>=1){corse.splice(i,1);c.ok()}}
    st.luce+=(1-st.luce)*(1-Math.exp(-dt*1.5));
    const dpr=Math.min(devicePixelRatio||1,2),pw=Math.round(W*dpr),ph=Math.round(H*dpr);if(cv.width!==pw||cv.height!==ph){cv.width=pw;cv.height=ph}
    gl.viewport(0,0,pw,ph);const u=pr.p.u,L=st.luce,a=tremola(t,301)*L,b=tremola(t,333)*L;gl.useProgram(pr.p.p);
    [["bella",quale.b],["peso",quale.p],["segno",segno]].forEach(([n,x],i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x);gl.uniform1i(u[n],i)});
    gl.uniform4fv(u.riq,quale.r);gl.uniform2f(u.A,a,b);gl.uniform3f(u.vista,pw,ph,s*dpr);gl.uniform2f(u.centro,cx*dpr,cy*dpr);for(const k of["acceso","brace","phi"])gl.uniform1f(u[k],st[k]);gl.uniform1f(u.tempo,t%1000);
    gl.bindVertexArray(vq);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
    let n=0;quale.f.forEach((q,i)=>{const k=q[3]?b:a;if(k>.02)arr.set([(q[0]*s+cx)/W,(cy-q[1]*s)/H,0,q[2]*s/(H/2),Math.min(1.15,k),i*.37+.1,0],n++*7)});
    if(n){const g=pr.f.u;gl.useProgram(pr.f.p);gl.bindVertexArray(vf);gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,arr.subarray(0,n*7),gl.DYNAMIC_DRAW);gl.uniform1f(g.piatta,1);gl.uniform1f(g.tempo,t%1000);gl.uniform2f(g.taglio,1,1);gl.uniform2f(g.T,H/W,1);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);for(const z of[1,0]){gl.uniform1i(g.alone,z);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n)}gl.disable(gl.BLEND)}
    gl.bindVertexArray(null);
  }
  async function avvia(){
    gl=cv.getContext("webgl2",{antialias:false,alpha:false});if(!gl)throw new Error("webgl2");
    pr.p=prog(VS,FS,["p"]);pr.f=prog(FIAMMA.V,FIAMMA.F,["p","q","k"]);
    const q=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,q);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);vq=gl.createVertexArray();gl.bindVertexArray(vq);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
    buf=gl.createBuffer();arr=new Float32Array(40*7);vf=gl.createVertexArray();gl.bindVertexArray(vf);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.FLOAT,false,28,0);gl.vertexAttribDivisor(1,1);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,3,gl.FLOAT,false,28,16);gl.vertexAttribDivisor(2,1);gl.bindVertexArray(null);
    if(document.fonts&&document.fonts.ready)await Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,900))]);
    await Promise.all([scegli(),script("ingresso-segno.js").then(()=>img(PORTONE.segno)).then(i=>segno=tex(i))]);viva=true;t0=prima=performance.now()-4000;requestAnimationFrame(quadro);cv.classList.add("si");
    addEventListener("resize",()=>{if(viva)scegli()});
  }
  /* le linee si accendono, le ante si aprono sul buio */
  async function apri(suono,svelto){
    if(!viva)return;const dopo=t=>new Promise(r=>setTimeout(r,RIDOTTO?0:t));
    corri("brace",1,.35);corri("acceso",1,svelto?.6:1.05,x=>x);await dopo(svelto?450:950);suono();corri("phi",1.30,svelto?1.5:2.0,x=>x*x*(3-2*x)*(.75+.25*x));await dopo(svelto?750:1050);
  }
  function chiudi(){viva=false;if(gl){const x=gl.getExtension("WEBGL_lose_context");x&&x.loseContext()}cv.remove()}
  const sulSegno=(x,y)=>Math.hypot(x-cx,y-cy)<DIAM/2*s*1.05;
  return{avvia,apri,chiudi,sulSegno,misura,st,get viva(){return viva}};
})();
