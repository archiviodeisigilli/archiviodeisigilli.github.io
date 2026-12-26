/* Prova della fluidità: si apre solo con #prova in fondo all'indirizzo. Gira la sala da sola per venti secondi e conta i fotogrammi. Non manda niente a nessuno. */
(async()=>{
  const aspetta=ms=>new Promise(r=>setTimeout(r,ms)),ord=a=>[...a].sort((x,y)=>x-y),q=(a,p)=>a.length?a[Math.min(a.length-1,Math.floor(a.length*p))]:0;
  const riga=document.createElement("p");riga.style.cssText="position:fixed;left:12px;right:12px;bottom:86px;z-index:99;margin:0;padding:12px 14px;background:#120b06f0;border:1px solid #8a6a3c;border-radius:4px;color:#f3e2bd;font:18px/1.35 Cardo,Georgia,serif;text-align:center";
  while(!(window.SALA&&SALA.pronta&&!document.getElementById("discesa")&&window.GATTI&&GATTI.pronti))await aspetta(300);
  document.body.append(riga);const P=SALA.passo,punti=document.getElementById("punti"),esiti=[];
  for(let s=6;s>0;s--){riga.textContent=`Tra ${s} secondi la sala gira da sola. Non toccare lo schermo.`;await aspetta(1000)}
  const fasi=[["A tutto",()=>{}],["B senza gatti",()=>GATTI.spenti=true],["C senza scritte",()=>{GATTI.spenti=false;punti.style.display="none"}],["D immagine ridotta",()=>{punti.style.display="";SALA.peso(3)}]];
  const liv0=P.liv;P.blocca=true;let k=0,prima=0,d=[],viva=true;
  requestAnimationFrame(function giro(ms){if(!viva)return;requestAnimationFrame(giro);if(prima)d.push(ms-prima);prima=ms;SALA.v.meta=null;SALA.v.vy=.42;SALA.v.pitch+=(-.05-SALA.v.pitch)*.05});
  for(const[nome,fai]of fasi){k++;riga.textContent=`Prova ${k} di 4. Non toccare lo schermo.`;fai();await aspetta(700);d=[];P.js=[];P.qd=[];await aspetta(4300);
    const r=ord(d),n=ord(P.qd),j=ord(P.js),m=q(n,.5);esiti.push(`${nome}: schermo ${q(r,.5).toFixed(1)} | quadri ${m.toFixed(1)} p95 ${q(n,.95).toFixed(1)} max ${q(n,1).toFixed(0)} storti ${Math.round(n.filter(x=>x>m*1.45).length/Math.max(1,n.length)*100)}% | calcolo ${q(j,.5).toFixed(1)}/${q(j,.95).toFixed(1)}`)}
  viva=false;SALA.v.vy=0;SALA.peso(liv0);P.blocca=false;P.js=P.qd=null;
  let gpu="?";try{const g=document.createElement("canvas").getContext("webgl2"),e=g.getExtension("WEBGL_debug_renderer_info");gpu=g.getParameter(e?e.UNMASKED_RENDERER_WEBGL:g.RENDERER)}catch(e){}
  const testo=[`${gpu} | ${innerWidth}x${innerHeight}@${devicePixelRatio} | peso ${liv0} | memoria ${navigator.deviceMemory||"?"} | ${(navigator.userAgent.match(/\(([^)]+)\)/)||[])[1]||""}`,...esiti].join("\n");
  riga.style.textAlign="left";riga.innerHTML='<b style="font-weight:400;font-size:20px">Prova finita</b><pre style="white-space:pre-wrap;font:12.5px/1.45 ui-monospace,Menlo,monospace;margin:8px 0;user-select:all"></pre><button class="lieve">Copia i numeri</button> <button class="lieve">Chiudi</button>';
  riga.querySelector("pre").textContent=testo;const[co,ch]=riga.querySelectorAll("button");ch.onclick=()=>riga.remove();
  co.onclick=async()=>{try{await navigator.clipboard.writeText(testo);co.textContent="Copiati"}catch(e){const s=getSelection(),r=document.createRange();r.selectNodeContents(riga.querySelector("pre"));s.removeAllRanges();s.addRange(r);co.textContent="Selezionati: tieni premuto e copia"}};
})();
