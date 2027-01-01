/* Solo un assaggio — attrezzi da disegno condivisi. D.g è il contesto corrente (canvas 2D, coordinate logiche 390×760). */
const D = (() => {
  const INK='#3A2018',POL='#F5B82E',POL2='#FFD766',MAT='#B8432F',RAME='#C8743A',CREMA='#FFF3D6',TAU=Math.PI*2;
  const cl=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,R=(a,b)=>a+Math.random()*(b-a);
  let g=null; const D0={T:0,calm:typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches};
  const P=(f,s=INK,w=4)=>{if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke()}}; // riempi e contorna il tracciato corrente
const el=(x,y,a,b=a,r=0)=>{g.beginPath();g.ellipse(x,y,a,b,r,0,TAU)};
const rr=(x,y,w,h,r)=>{g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else{r=Math.min(r,w/2,h/2);g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}};
const pa=d=>{g.beginPath();const a=d.split(' ');for(let i=0;i<a.length;){const c=a[i++],n=()=>+a[i++];if(c==='M')g.moveTo(n(),n());else if(c==='L')g.lineTo(n(),n());else if(c==='Q')g.quadraticCurveTo(n(),n(),n(),n());else if(c==='C')g.bezierCurveTo(n(),n(),n(),n(),n(),n());else g.closePath()}};
const txt=(s,x,y,z,c=INK,al='center',f='Capra,Georgia,serif')=>{g.font=z+'px '+f;g.textAlign=al;g.textBaseline='middle';g.fillStyle=c;g.fillText(s,x,y)};
const txtO=(s,x,y,z,c,al='center')=>{g.font=z+'px Capra,Georgia,serif';g.textAlign=al;g.textBaseline='middle';g.lineJoin='round';g.strokeStyle=CREMA;g.lineWidth=7;g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)};
const FIG='Fig,system-ui,sans-serif';
function wrap(s,x,y,z,mw,lh,c=INK){g.font='600 '+z+'px '+FIG;g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;let l='',n=0;for(const w of s.split(' ')){if(g.measureText(l+w).width>mw&&l){g.fillText(l.trim(),x,y+n++*lh);l=''}l+=w+' '}g.fillText(l.trim(),x,y+n*lh);return n+1}
  const api={INK,POL,POL2,MAT,RAME,CREMA,TAU,cl,lerp,R,P,el,rr,pa,txt,txtO,wrap,FIG,get g(){return g},set g(v){g=v}};for(const k of Object.keys(D0))api[k]=D0[k];return api;
})();
