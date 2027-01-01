/* Solo un assaggio — la scena comune: paiolo, pezzi, fili, cucchiaio, ladro, segnali, HUD. */
const Scena = (() => {
const{INK,POL,POL2,MAT,RAME,CREMA,TAU,cl,lerp,R,P,el,rr,pa,txt,txtO,wrap,FIG}=D;
const COL={polenta:POL2,toma:'#FFF6DC',fontina:'#FFC06A',burro:'#FFF27A',crosta:'#C98A3A'},OMBRA={polenta:'#E9A91F',toma:'#E3D2A6',fontina:'#EE9338',burro:'#E6CF45',crosta:'#94591F'};
const dominante=st=>{let m=0,t='polenta';for(const k in st.comp)if(st.comp[k]>m){m=st.comp[k];t=k}return t};
const PESO={polenta:1,toma:1,fontina:1.1,burro:.7,crosta:1.9},peso=st=>{let s=0;for(const k in st.comp)s+=st.comp[k]*(PESO[k]||1);return s};
// memoria del disegno: molle, fili appena rotti, gocce. Si azzera a ogni partita, non tocca mai la logica
let M={};const mem=st=>{const v=st.vero||st;if(M.st!==v)M={st:v,T:D.T,dt:0,b:0,bv:0,n:0,pos:[],rotti:[],gocce:[],barba:[],nb:0,car:0,comp:{},boc:0,mast:0,masT:1,ing:null,cola:0,giro:0,liv:null,sw:0,sv:0,tk:0,pop:0,foto:null};return M};
const caso=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)}; // dado fisso: briciole e fili sempre allo stesso posto
// beccato all'ultimo cucchiaio: il nucleo azzera tutto, ma la figuraccia resta in scena finché non arriva la schermata di fine
const persa=st=>st.fine==='persa'&&st.vite<=0&&!!st.tot&&st.tot.beccato>0;
const vista=st=>{const m=mem(st);if(st.preso){if(!m.foto)m.foto={preso:st.preso,tip:{x:st.tip.x,y:st.tip.y},fili:st.fili.slice(),carico:st.carico,comp:{...st.comp},ax:st.ax,home:st.home,inPot:st.inPot,vx:0,duck:0}}else if(!persa(st))m.foto=null;
 return m.foto&&!st.preso?Object.assign(Object.create(st),m.foto,{vero:st}):st};
const livello=st=>mem(st).liv||0,GIU=30,giu=st=>livello(st)*GIU;
/* pezzi: ciascuno ha sagoma e colore suoi — toma cubo bianco con crosta grigia, fontina fetta arancio con buccia rossa, burro panetto nella carta azzurra, crosta tozza e bruciacchiata */
function pezzo(t,x,y,k=1,q=0){const g=D.g;g.save();g.translate(x,y);g.rotate(q);g.scale(k,k);g.lineJoin='round';
 if(t==='toma'){pa('M -18 -5 L -8 -15 L 19 -13 L 18 5 L 8 13 L -18 10 Z');P('#FFF9E8',INK,3.4);pa('M -18 -5 L -8 -15 L 19 -13 L 9 -3 Z');P('#A79C8A',INK,3);pa('M 9 -3 L 8 12');P(null,'#E3D2A6',2.5);for(const[a,b,r]of[[-10,3,2.3],[-1,6,1.7],[2,0,1.4]]){el(a,b,r);P('#DDCB9E',null)}}
 if(t==='fontina'){pa('M -24 8 L 10 -15 Q 26 -4 20 12 Z');P('#FFB24D',INK,3.4);pa('M 10 -14 Q 25 -4 19 11');P(null,'#B03A22',6.5);pa('M -17 6 L 8 -10');P(null,'#FFD08A',3);for(const[a,b,r]of[[-3,3,3],[7,-3,2.3],[9,6,2]]){el(a,b,r);P('#E0812A',null)}}
 if(t==='burro'){el(0,8,23,7);P('#FFF9B8',null);rr(-18,-10,34,18,4);P('#FFF07A',INK,3.4);rr(0,-12,19,21,3);P('#4F9CC8',INK,3);pa('M 7 -11 L 7 8');P(null,'#CFE9F5',3);pa('M -13 -5 L -5 -5');P(null,'#FFFDE0',3)}
 if(t==='crosta'){pa('M -22 4 L -17 -9 L -7 -6 L -1 -14 L 9 -8 L 19 -9 L 22 3 L 12 11 L 1 7 L -11 12 Z');P('#A9621F',INK,3.6);pa('M -15 -2 L -6 2 L 2 -5 L 10 1 L 16 -3');P(null,'#5E3110',3);el(-9,6,2);P('#E0A04C',null);el(8,6,2);P('#E0A04C',null)}
 g.restore()}
function paiolo(st0){const st=vista(st0),g=D.g,T=D.T,calm=D.calm,m=mem(st);m.dt=cl(T-m.T,0,.05);m.T=T;
 // scende già mentre si pesca: quello che sta sul cucchiaio nel paiolo non c'è più
 const vuoto=cl((st.pieno||0)+(st.carico>0&&st.pesoG&&st.P&&(st.P.grammi||!st.P.durata)?st.pesoG()/(st.P.grammi||1000)*.8:0),0,1);m.liv=m.liv==null?vuoto:m.liv+(vuoto-m.liv)*(1-Math.exp(-m.dt*7));
 rr(-60,508,510,300,8);P('#54403A',INK,5);rr(-60,496,510,20,4);P('#6D564D',INK,5);
 rr(28,540,78,64,8);P('#6D564D');rr(284,540,78,64,8);P('#6D564D');for(const x of[44,300]){el(x+23,572,15);P('#F08A2C',INK,4);el(x+23,574,7+Math.sin(T*9+x)*1.5);P(POL2,null)}
 pa('M 66 446 Q 70 520 122 526 L 268 526 Q 320 520 324 446 Z');P(RAME,INK,5);pa('M 82 466 Q 86 508 122 514');P(null,'#EBA56B',7);
 for(const s of[-1,1]){el(195+s*134,452,10,15);P('#8E4A22')}
 el(195,446,132,36);P('#8E4A22',INK,5);
 // la polenta cala davvero: resta la crosta sulla parete
 const u0=livello(st),dy=giu(st),rx=122-u0*20,ry=29-u0*8;g.save();g.beginPath();g.ellipse(195,446,129.5,33.5,0,0,Math.PI);g.lineTo(40,300);g.lineTo(350,300);g.closePath();g.clip(); // il bordo davanti nasconde il fondo
 if(u0>.04){el(195,448,122,29);P('#D89B2B',null);el(195,449+dy*.55,lerp(122,rx,.55),lerp(29,ry,.5));P('#7A3D1A',null);for(let i=0;i<5;i++){const a=Math.PI*(1.12+i*.19);el(195+Math.cos(a)*116,449+Math.sin(a)*25,7+i%2*4,3+u0*5);P('#D89B2B',null)}}
 el(195,449+dy,rx,ry);P(POL,INK,3);
 if(u0>.45){g.globalAlpha=cl((u0-.45)*2.2,0,1);g.lineCap='round';for(let i=0;i<4;i++){const x=128+i*42,y=446+dy+(i%2)*9;g.beginPath();g.moveTo(x-15,y+2);g.quadraticCurveTo(x,y-5,x+17,y+1);P(null,'#8E4A22',5+u0*3);g.strokeStyle='#C8743A';g.lineWidth=2;g.stroke()}g.lineCap='butt';g.globalAlpha=1} // si gratta il rame
 g.save();el(195,449+dy,rx-2,ry-2);g.clip();
 for(let i=0;i<8;i++){const a=i*2.4+T*.12,x=195+Math.cos(a)*(28+i*11),y=449+dy+Math.sin(a)*(5+i*2.3);el(x,y,15-i%3*3,5-i%3);P(i%2?POL2:'#FFF0B8',null)}
 // scia della mescolata
 const vx=st.vx||0;if(st.inPot){m.giro+=(cl(Math.abs(vx)/260,0,1)-m.giro)*.2;if(m.giro>.06){g.globalAlpha=m.giro;g.lineCap='round';const d=vx>0?-1:1;for(let i=0;i<3;i++){const r=26+i*15;g.beginPath();g.ellipse(st.tip.x+d*6,450+dy,r,r*.3,0,d>0?-1:Math.PI-1,d>0?1:Math.PI+1);P(null,i%2?'#FFF0B8':'#D99412',4-i*.6)}g.globalAlpha=1;g.lineCap='butt'}}else m.giro*=.9;
 // sobbolle: la bolla gonfia, tira la pelle, scoppia
 for(let i=0;i<6;i++){const per=1.7+i*.33,ph=T/per+i*.37,n=Math.floor(ph),u=ph-n,a=(n*2.399+i*1.7),x=195+Math.cos(a)*rx*(.35+i%3*.22),y=450+dy+Math.sin(a)*ry*.55,r=5+(n+i)%3*2.5;
  if(u<.62){const k=u/.62;el(x,y+1,r*k+3,(r*k+3)*.42);P('#D99412',null);g.beginPath();g.ellipse(x,y,r*k,r*k*.95,0,Math.PI,TAU);g.ellipse(x,y,r*k,r*k*.34,0,0,Math.PI);P(POL2,'#C98410',2.2);if(k>.4){el(x-r*.3*k,y-r*.5*k,r*.2,r*.13,-.5);P('#FFFBE8',null)}}
  else if(u<.82){const k=(u-.62)/.2;g.globalAlpha=1-k;el(x,y,r+k*9,(r+k*9)*.36);P(null,'#C98410',3);if(!calm)for(const s of[-1,0,1]){el(x+s*(5+k*9),y-6-Math.sin(k*Math.PI)*9,2.2);P(POL2,'#C98410',1.5)}g.globalAlpha=1}}
 g.restore();g.save();g.beginPath();g.ellipse(195,449+dy,rx-2,ry-2,0,0,Math.PI);g.lineTo(197-rx,405);g.lineTo(193+rx,405);g.closePath();g.clip(); // i pezzi sporgono sopra il bordo lontano, non sotto quello vicino
 for(const z of st.pezzi){if(z.attesa>0)continue;const so=st.sopra===z,y=448+dy*.95+Math.sin(z.s)*(8-u0*3)+Math.sin(T*1.6+z.s)*1.5-(so?3:0),k=(.58+.5*cl(z.q/2.6,0,1))*(so?1.1:1),q=Math.sin(T*.8+z.s)*.2;
  el(z.x,y+9*k,23*k,7*k);P('#D99412',null);pezzo(z.tipo,z.x,y,k,q);
  g.beginPath();g.ellipse(z.x,y+12*k,26*k,7*k,0,0,TAU);P(POL,null);g.beginPath();g.ellipse(z.x,y+12*k,22*k,6.5*k,0,Math.PI*1.08,Math.PI*1.92);P(null,'#FFF0B8',2.4); // mezzo affondato
  if(so){el(z.x,y,29*k+5,15*k+5);P(null,'#fff',3)}}
 if(st.inPot){el(st.tip.x,450+dy,30+Math.sin(T*8)*3,10);P(null,'#D99412',3);el(st.tip.x,450+dy,18,6);P(null,'#FFF0B8',3)}
 g.restore();g.restore();
 g.lineCap='round';for(let i=0;i<3;i++){const u=(T*.25+i/3)%1;g.globalAlpha=.4*Math.sin(u*Math.PI);g.beginPath();const x=100+i*20,y=425-u*70;g.moveTo(x,y);g.bezierCurveTo(x+14,y-12,x-14,y-24,x,y-38);P(null,'#fff',7);g.globalAlpha=1}g.lineCap='butt';
}
// dove sta davvero la conca: fuori dal paiolo il peso la tira giù, piega il manico e fa tremare la mano
const trema=st=>D.calm||st.inPot&&st.carico<7?0:cl(((st.carico||0)-5.5)/6.5,0,1);
// beccato: ladro da una parte e cucchiaio dall'altra, così nella figuraccia si vedono tutti e due
const scosta=(st,m)=>{const a=st.preso&&!st.inPot?Math.min(1,(m.sco=(m.sco||0)+m.dt*.5)*12)*cl((st.carico||0)/4,0,1):(m.sco=0);return a*(st.tip.x<=205?1:-1)};
function conca(st){const m=mem(st),s0=st.preso?scosta(st,m):0,b=m.b,p=st.inPot?.25:1,c=st.carico||0,t=trema(st),T=D.T,cala=c>4?(c-4)*7.4*cl((st.tip.y-545)/75,0,1):0; // vicino alla bocca la montagna si regge più in basso: la faccia si deve vedere
 return{b:b*p,x:st.tip.x-s0*30-Math.min(b,8)*1.5*p-cl((st.vx||0)*.012,-7,7)+Math.sin(T*47)*t*2.6,y:st.tip.y+b*2.1*p+cala+Math.sin(T*61+1)*t*2+giu(st)*.7*cl((500-st.tip.y)/40,0,1),q:-.06*Math.min(b,7-cl(c-5,0,3))*p+cl((st.vx||0)*.0007,-.35,.35)*(1-cl((c-5)*.1,0,.6))}}
function fili(st0){const st=vista(st0),g=D.g,T=D.T,calm=D.calm,m=mem(st),F=st.fili||[],tip=dominante(st),ch=COL[tip],ay=452+giu(st);
 // un filo in meno rispetto al fotogramma prima: è scattato
 if(!st.inPot&&F.length<m.n&&m.n-F.length<3&&m.pos.length&&!st.preso)for(let i=F.length;i<m.n;i++)if(m.pos[i]){m.rotti.push({t:0,p:m.pos[i],c:m.ch,l:!F.length});if(st.tip.y>560)appendi(m,m.ch)}
 m.n=F.length;m.ch=ch;
 if(!st.inPot&&F.length){const c=conca(st),x=c.x,y=c.y+1,n=F.length,tanti=cl((n-4)/8,0,1),ax=st.ax*.5+97.5,len=Math.hypot(st.tip.x-195,st.tip.y-446),tira=cl(len/186,0,1),sag=Math.max(3,58-len*.28);m.pos=[];
  const forma=(f,i)=>{const last=i===n-1,v=cl(f.v,0,1),al=last&&v<.5?(.5-v)*2:0,a=ax+f.o*1.7,h1=caso(i+3),b=x+f.o*(.45+st.carico*.05+tanti*.35),sv=(calm?.15:1)*(1-tira*.65)*(1.5+n*.75),w=Math.sin(T*14*f.s+f.o)*(3-tira)*(calm?.3:1)-(st.vx||0)*.03+(calm?0:Math.sin(T*75)*al*3.5),x1=a+w+f.o*.5,y1=ay+(y-ay)*.35+sag*(n>4?.1+h1:.5),x2=b+w-f.o*.3,y2=ay+(y-ay)*.7+sag*(n>4?.3+h1*1.1:.7),L=[],N=12;
   for(let k=0;k<=N;k++){const u=k/N,z=1-u,X=z*z*z*a+3*z*z*u*x1+3*z*u*u*x2+u*u*u*b+Math.sin(T*(8+h1*4)+i*1.3-u*6.5)*sv*Math.sin(u*Math.PI),Y=z*z*z*ay+3*z*z*u*y1+3*z*u*u*y2+u*u*u*y,e=Math.abs(2*u-1),h=(.9+2*v)*(1-tanti*.3)*(1-.35*tira*(1-e))+Math.pow(e,4)*(3.4+2*v);L.push([X,Y,h])}
   m.pos[i]=L;return L};
  const giro=(L,o)=>{g.beginPath();for(let k=0;k<L.length;k++)k?g.lineTo(L[k][0]-L[k][2]-o,L[k][1]):g.moveTo(L[k][0]-L[k][2]-o,L[k][1]);for(let k=L.length-1;k>=0;k--)g.lineTo(L[k][0]+L[k][2]+o,L[k][1]);g.closePath()};
  const LL=F.map(forma);g.lineJoin='round';
  for(const L of LL){giro(L,0);g.strokeStyle=INK;g.lineWidth=5.5-tanti*1.5;g.stroke()}
  LL.forEach((L,i)=>{const f=F[i],v=f.v;giro(L,.2);g.fillStyle=v<.4&&i===n-1?'#FFFBE8':ch;g.fill();if(v>.5){g.beginPath();for(let k=2;k<11;k++)g.lineTo(L[k][0]-L[k][2]*.35,L[k][1]);P(null,tip==='toma'?'#fff':'#FFF6CF',1.8)}
   const k=(T*.55*f.s+i*.3)%1,q=L[Math.round(k*12)];if(v>.25){el(q[0],q[1],q[2]+1.3,q[2]+3);P(ch,INK,1.8);el(q[0],q[1]-1,q[2],q[2]+2);P(ch,null)}});
  el(ax,ay+2,12+Math.min(n,9)*5,5.5);P(COL.polenta,null);el(ax,ay+1,7+Math.min(n,10)*4,3.4);P(ch,null)}
 // i monconi scattano indietro e si arricciano
 if(m.rotti.length){g.lineCap='round';for(const r of m.rotti){r.t+=m.dt;const k=Math.min(1,r.t/.34),e=1-Math.pow(1-k,3),L=r.p,A=L[0],B=L[12],C=L[6],c=conca(st);g.globalAlpha=1-k*k*k;
   for(const[S,d]of[[A,-1],[[c.x,c.y+4],1]]){if(d>0&&!st.carico)continue;const X=lerp(C[0],S[0]+d*15,e),Y=lerp(C[1],S[1]-d*2+(d>0?14:-10),e),s=Math.sin(k*9)*16*(1-k);g.beginPath();g.moveTo(S[0],S[1]);g.bezierCurveTo(S[0]+s,lerp(S[1],Y,.4),X-s+d*12*e,lerp(S[1],Y,.9),X,Y);P(null,INK,8-k*2);g.strokeStyle=r.c;g.lineWidth=4-k;g.stroke()}
   if(k<.6)for(let i=0;i<5;i++){const a=i*1.257+.4,q=6+k*26;g.beginPath();g.moveTo(C[0]+Math.cos(a)*q,C[1]+Math.sin(a)*q);g.lineTo(C[0]+Math.cos(a)*(q+8),C[1]+Math.sin(a)*(q+8));P(null,r.l?MAT:CREMA,3.5)}
   g.globalAlpha=1}m.rotti=m.rotti.filter(r=>r.t<.34);g.lineCap='butt'}}
const POSTI=[[0,-.62],[-.5,-.3],[.5,-.34],[-.05,-.12],[.28,-.86],[-1.02,-.72],[1.02,-.86],[-.2,-1.5],[.62,-1.5],[.04,-2]];
// gli gnocconi che si ammucchiano oltre la quinta tacca: uno per tacca, così si contano a occhio. [x, y, raggio]
const GNOCCHI=[[-.6,-.78,.5],[.62,-.9,.5],[.02,-1.2,.54],[-.98,-.42,.38],[-.36,-1.55,.42],[.42,-1.62,.38],[.02,-1.96,.36]];
// il boccone, origine sulla conca. on = respiro, sw = quanto la cima resta indietro
function mucchio(c,comp,on,sw,pop){const g=D.g,cb=c<=5?c:5+(c-5)*.5,r=8+cb*4.4,w=r+4,h=r*1.15,tip=dominante({comp});g.save();const z=1+pop*.14;g.scale(z,1/Math.sqrt(z)+pop*.1);if(sw)g.transform(1,0,sw,1,0,0);
 const lobo=()=>pa(`M ${-w} 3 Q ${-w-1} ${-h*.75+on} ${-w*.42} ${-h*.82+on} Q ${-w*.1} ${-h*1.32+on} ${w*.36} ${-h*.9+on} Q ${w+2} ${-h*.72+on} ${w} 3 Q ${w*.5} ${10+cb*1.6} 0 ${8+cb} Q ${-w*.6} ${12+cb*1.4} ${-w} 3 Z`);
 const su=[];if(c>5)GNOCCHI.forEach(([a,e,q],i)=>{const k=cl(c-5-i,0,1);if(k>.05)su.push([a*w*.92,e*h*.95+on*(1-e*.3)+(1-k)*12,r*q*(.45+.55*k),i])});
 if(su.length){g.beginPath();for(const[x,y,q]of su){g.moveTo(x+q,y);g.arc(x,y,q,0,TAU)}P(null,INK,8);}
 lobo();P(COL.polenta,INK,su.length?8:4);
 for(const[x,y,q,i]of su.slice().reverse()){const t=i%3===1&&tip!=='polenta'?tip:'polenta';el(x,y,q);P(COL[t],null);g.beginPath();g.arc(x,y,q*.86,.25,PIG*.8);P(null,OMBRA[t],q*.22);el(x-q*.35,y-q*.42,q*.26,q*.16,-.5);P('#FFFBE8',null)}
 lobo();P(COL.polenta,null);g.save();lobo();g.clip();g.beginPath();g.ellipse(0,8+cb,w,7+cb*.8,0,0,TAU);P(OMBRA.polenta,null);
 if(tip!=='polenta'){pa(`M ${-w} ${-h*.25} Q ${-w*.5} ${h*.1} ${-w*.2} ${-h*.2} Q ${w*.2} ${h*.25} ${w*.45} ${-h*.15} Q ${w*.8} 0 ${w+3} ${-h*.35} L ${w+3} ${-h*1.6} L ${-w-3} ${-h*1.6} Z`);P(COL[tip],null);pa(`M ${-w} ${-h*.25} Q ${-w*.5} ${h*.1} ${-w*.2} ${-h*.2} Q ${w*.2} ${h*.25} ${w*.45} ${-h*.15} Q ${w*.8} 0 ${w+3} ${-h*.35}`);P(null,OMBRA[tip],2.5)}
 el(-w*.45,-h*.55+on,r*.24,r*.14,-.5);P('#FFFBE8',null);g.restore();
 // che cosa c'è sopra si vede: un pezzetto per ogni etto, e sulla montagna sporgono
 const max=c<=5?5:Math.min(10,Math.floor(c)),sc=.36+Math.min(c,4)*.05+Math.max(0,c-4)*.035;let n=0;for(const k of['crosta','fontina','toma','burro']){const q=Math.min(c>5?5:3,Math.round((comp[k]||0)*(.8+cl(c-5,0,7)*.08)));for(let i=0;i<q&&n<max;i++,n++){const[a,e]=POSTI[n];pezzo(k,a*w*.92,e*h+on,sc,(n-1)*.5+(n>4?a*.5:0))}}
 g.restore()}
const PIG=Math.PI;
// un filo resta appeso alla barba: al massimo nove, il più vecchio cede il posto
function appendi(m,c){const i=m.nb++,a=caso(i+40);m.barba.push({x:-44+((i*37)%89),l:15+a*26,c:c||POL2,f:a*9,t:0});if(m.barba.length>9)m.barba.shift()}
let riposo=0;function cucchiaio(st0){const st=vista(st0),g=D.g,T=D.T,calm=D.calm,m=mem(st),p=st.inPot,c=st.carico||0;
 // molla del manico e della cima del mucchio
 const W=Math.min(7,peso(st))+Math.max(0,c-5)*.85+cl(-(st.vy||0)*.002,-1,1),dt=m.dt||0;m.bv+=((W-m.b)*190-m.bv*13)*dt;m.b=cl(m.b+m.bv*dt,-1,15);
 const sv=cl((st.vx||0)*.0011,-.32,.32)*cl(c/5,0,1.3);m.sv+=((sv-m.sw)*120-m.sv*7)*dt;m.sw=cl(m.sw+m.sv*dt,-.5,.5);
 const tk=Math.floor(c+.001);if(tk>m.tk)m.pop=1;m.tk=tk;m.pop*=Math.exp(-dt*11);
 riposo+=((st.home&&!c&&!(st.fili||[]).length?1:0)-riposo)*.3;const K=conca(st),tr=trema(st),x=K.x+riposo*88,y=K.y+riposo*(18+(st.duck||0)*70),tx=Math.sin(T*53)*tr*3,hx=st.tip.x+34+riposo*88+tx-(st.preso?scosta(st,m)*22:0),hy=st.tip.y+92+riposo*(18+(st.duck||0)*70)+Math.sin(T*44)*tr*2.4,b=K.b;g.lineCap='round';
 // braccio
 g.beginPath();g.moveTo(hx,hy);g.quadraticCurveTo(hx+58,hy+40,330,800);P(null,INK,42);g.strokeStyle='#2F6F73';g.lineWidth=33;g.stroke();
 // oltre le otto tacche una mano non basta
 const due=cl((c-7.6)*2,0,1);if(due>0){const X=hx-8,Y=hy+22+(1-due)*120;g.beginPath();g.moveTo(X,Y);g.quadraticCurveTo(X-96,Y+36,40,810);P(null,INK,42);g.strokeStyle='#2F6F73';g.lineWidth=33;g.stroke()}
 const man=()=>{g.beginPath();g.moveTo(x+4,y+8);g.bezierCurveTo(x+8+b*4.2,y+30,hx+b*4.6,hy-34,hx+5,hy+14)};man();P(null,INK,13);g.strokeStyle='#D98B4A';g.lineWidth=6;g.stroke();
 if(b>3.2&&!p){g.globalAlpha=cl((b-3.2)/1.5,0,1);const qx=(x+hx)/2+b*3.3+12,qy=(y+hy)/2;for(const s of b>8?[-1,1,3]:[-1,1]){g.beginPath();g.arc(qx-6+(calm?0:Math.sin(T*40)),qy+s*3,9+s*3+3,-.6,.6);P(null,CREMA,2.6)}g.globalAlpha=1} // il manico geme
 g.save();if(p){g.beginPath();g.rect(-300,-300,990,300+453+giu(st));g.clip()}
 g.translate(x,y);g.rotate(K.q);el(0,0,20+Math.max(0,c-5)*2,15,.25);P('#D98B4A',INK,4);
 if(c>.1){const cb=c<=5?c:5+(c-5)*.5,w=12+cb*4.4,tip=dominante(st),on=calm?0:Math.sin(T*9)*Math.min(c,6)*.25-cl((m.bv||0)*.04,-5,5);
  // colature: lingue che si allungano, e la goccia che si stacca
  if(!p){const nn=c>7?4:c>3?3:c>1.4?2:1;for(let i=0;i<nn;i++){const u=(T*(.55+i*.13)+i*.41)%1,X=(i===0?-.55:i===1?.5:i===2?0:.82)*w,l=5+u*(8+c*2.6);pa(`M ${X-5} 2 Q ${X-4} ${l+4} ${X} ${8+l} Q ${X+4} ${l+4} ${X+5} 2 Z`);P(COL[i&1?'polenta':tip],INK,3)}
   m.cola+=dt*(.5+c*.45);if(m.cola>1){m.cola=0;m.gocce.push({x:x+R(-.6,.6)*w,y:y+14+c*3,v:20,c:COL[tip]})}}
  mucchio(c,st.comp,on,m.sw,calm?0:m.pop)}
 g.restore();
 // va giù tutto insieme: il mucchio sparisce nella bocca in un attimo
 if(m.ing){const k=m.ing.t/.15;if(k<1&&!c){g.save();g.translate(lerp(m.ing.x,195,k),lerp(m.ing.y,656,k));const z=1-k*.75;g.scale(z,z*(1+k*.5));mucchio(m.ing.c,m.ing.comp,0,0,0);g.restore()}}
 if(c>2.2&&!p){g.globalAlpha=.55;for(let i=0;i<2;i++){const u=(T*.7+i*.5)%1,X=x-8+i*15,Y=y-c*(c>5?9:5)-16-u*20;g.globalAlpha=.5*Math.sin(u*Math.PI);g.beginPath();g.moveTo(X,Y);g.quadraticCurveTo(X+6,Y-6,X,Y-13);P(null,'#fff',4)}g.globalAlpha=1}
 for(const d of m.gocce){d.v+=700*dt;d.y+=d.v*dt;el(d.x,d.y,3.4,3.4+d.v*.009);P(d.c,INK,2.2)}m.gocce=m.gocce.filter(d=>d.y<(p?440:716));
 if(due>0){const X=hx-8,Y=hy+22+(1-due)*120;el(X,Y,16,14,-.3);P('#F0B58E');for(let i=0;i<3;i++){el(X+9-i*2,Y-7+i*7,8,5.2,-.25);P('#F0B58E',INK,3)}}
 el(hx,hy,17,15,.3);P('#F0B58E');for(let i=0;i<3;i++){el(hx-10+i*3,hy-8+i*8,8,5.4,.25);P('#F0B58E',INK,3)}
 if(tr>.15){g.globalAlpha=Math.min(1,tr*2);for(const s of[-1,1])for(const k of[0,1]){g.beginPath();g.arc(hx,hy,25+k*8,(s>0?0:Math.PI)-.35,(s>0?0:Math.PI)+.35);P(null,CREMA,3)}g.globalAlpha=1}
 rr(hx+6,hy+5,24,17,7);P(CREMA,INK,3.5);g.lineCap='butt'}
// quel che resta addosso: una briciola ogni 55 g, una macchia ogni 170, poi tocca a berretto e maglia
const SPORCO=Array.from({length:26},(_,i)=>{const a=.25+caso(i)*2.64,r=.42+caso(i+60)*.5;return[Math.cos(a)*47*r,14+Math.sin(a)*48*r,caso(i+9)*3,3+caso(i+5)*2.4]}),MACCHIE=[[-20,49,9],[26,42,11],[2,58,10],[-38,27,8],[40,20,8],[-4,24,7]];
function ladro(st0){const st=vista(st0),g=D.g,T=D.T,calm=D.calm,m=mem(st),dt=m.dt||0,c=st.carico||0,F=(st.fili||[]).length,sh=!!st.preso,dopo=sh?cl(1.5-(st0.ferma>0&&!persa(st0)?st0.ferma:0),0,1.5):0;
 if((st.mastica||0)>.6&&m.car>0){m.boc=m.car;m.mast=m.masT=.7+m.car*.17;m.ing={t:0,c:m.car,comp:m.comp,x:st.tip.x,y:st.tip.y+Math.max(0,m.car-4)*7};const n=Math.min(4,Math.round(m.car/2.6));for(let i=0;i<n;i++)appendi(m,COL[dominante({comp:m.comp})]);m.car=0}
 if(c>0){m.car=c;m.comp={...st.comp}}else m.car=st.mastica?0:m.car*.5;
 if(m.ing){m.ing.t+=dt;if(m.ing.t>.3)m.ing=null}
 const visto0=st.fase==='guarda'&&!sh&&(st.vede?st.vede():true);if(!visto0&&!sh)m.mast=Math.max(0,m.mast-dt); // sotto lo sguardo non mastica: guance piene e faccia d'angelo
 const mth=st.home&&c>0||!!m.ing&&m.ing.t<.15,w=st.fase!=='via',visto=visto0,fuori=!st.home||F>0;
 const finge=visto&&st.inPot&&st.stir>90&&st.sus<.4,angelo=visto&&!fuori,panico=visto&&fuori&&!finge,allerta=!sh&&!visto&&(st.fase==='sente'||st.fase==='ripensa')&&fuori;
 const apre=!sh&&!panico&&!finge&&!allerta&&c>0&&!st.inPot?cl((st.tip.y-500)/110,0,1):0,ma=m.mast>0&&!mth&&apre<.25,sforzo=!sh&&!visto&&!allerta&&!ma&&fuori&&F>0;
 const avido=st.inPot&&!visto&&!sh&&!allerta?cl((c-1.5)/8,0,1):0,uh=Math.min(1,Math.max(c,m.ing?m.ing.c:0)/12); // uh: quanto deve spalancare
 const tt=m.masT-m.mast,gola=ma?cl(m.boc/4,.25,2.5)*cl(m.mast*3.2,0,1)*(1+(calm?0:Math.exp(-tt*7)*Math.sin(tt*26)*.25)):0,fiato=allerta?Math.min(1,st.nt*9):0,cot=allerta?cl(st.nt/(st.ndur||1),0,1):0;
 const rit=gola>1.3?19:26,fermo=visto||sh,tr=calm?0:panico?R(-1.6,1.6):avido>.65?R(-1,1)*avido*1.5:st.fame>.8?R(-1,1)*1.2:0;
 g.save();g.translate(195+tr+(sh?scosta(st,m)*50:0),617+(st.duck||0)*88+(allerta?5*fiato:0)-avido*5+(ma&&!fermo?Math.sin(T*rit)*(1+Math.min(gola,1.6)*1.6):0));if(finge&&!calm)g.rotate(Math.sin(T*3.2)*.045);
 const gr=st.grammi||0;
 // corpo
 pa('M -74 130 Q -72 60 -34 52 L 34 52 Q 72 60 74 130 Z');P('#2F6F73',INK,5);if(gr>700)for(const[a,b,q,s]of[[-50,84,7,700],[49,80,6,1000],[-58,98,5,1400],[36,70,5,1800]])if(gr>s){el(a,b,q,q*.8);P(POL2,INK,2.4)}
 el(-53,8,9,12);P('#F0B58E');el(53,8,9,12);P('#F0B58E');
 el(0,8,52,54);P(panico?'#FBD9BC':'#F6C29B',INK,5);if(cot>0||sh){g.globalAlpha=sh?.28:cot*.55;el(0,8,49,51);P('#E0483A',null);g.globalAlpha=1}
 // barba: scende con la mascella, si allarga con la bocca piena
 const J=(mth?1:apre)*uh*17,B=Math.min(gola*9,20)+fiato*3;pa(`M -51 8 Q ${-52-B} ${56+J*.6} 0 ${66+J} Q ${52+B} ${56+J*.6} 51 8 Q 40 22 24 8 Q 0 -2 -24 8 Q -40 22 -51 8 Z`);P('#6B3E26',INK,4);
 // i fili rimasti appesi sbandierano a ogni mossa
 if(m.barba.length){g.lineCap='round';const ve=calm?0:cl((st.vx||0)*-.035,-16,16);const L=m.barba.map((f,i)=>{f.t+=dt;const u=Math.min(1,f.t*6),a=f.x,b=20+Math.sqrt(Math.max(0,1-a*a/2500))*40+J*.8,s=Math.sin(T*(3+i%3)+f.f)*(calm?1:5)+ve+(ma&&!fermo?Math.sin(T*rit+f.f)*3:0),l=f.l*u+(calm?0:Math.sin(T*2.3+f.f)*2);return[a,b,s,l,f.c]});
  const via=()=>{for(const[a,b,s,l]of L){g.moveTo(a,b);g.bezierCurveTo(a-s*.3,b+l*.4,a+s,b+l*.6,a+s*1.3,b+l)}};
  g.beginPath();via();P(null,INK,7);for(const[a,b,s,l,k]of L){el(a+s*1.3,b+l,3.6,4.6);P(k,INK,2.4);g.beginPath();g.moveTo(a,b);g.bezierCurveTo(a-s*.3,b+l*.4,a+s,b+l*.6,a+s*1.3,b+l);P(null,k,3.4)}g.lineCap='butt'}
 const nm=Math.min(6,Math.floor(gr/170));for(let i=0;i<nm;i++){const[a,b,r]=MACCHIE[i];el(a,b+J*.5,r,r*.66,a*.02);P(i%2?POL2:POL,INK,2);el(a-r*.3,b+J*.5-r*.2,r*.3,r*.16);P('#FFF6CF',null)}
 const nb=Math.min(SPORCO.length,Math.max(Math.floor(gr/55),Math.min(4,st.tot?st.tot.bocconi:0)));for(let i=0;i<nb;i++){const[a,b,q,r]=SPORCO[i];el(a,b+J*.5,r,r*.72,q);P(i%3?POL2:CREMA,INK,1.8)}
 if(gola){const q=fermo?0:Math.sin(T*rit)*2.5,G=Math.min(gola,2.5);for(const s of[-1,1]){const X=s*(27+G*8),Y=25-Math.max(0,G-1.1)*3;el(X,Y,12+G*10+s*q,10+G*9);P('#F6C29B',INK,3.6);el(X+s*(2+G),Y+2,6+G*5,4+G*4);P('#EE9478',null);if(G>1.5){el(X-s*-3,Y-G*5,4,2.4,s*.5);P('#FFE9D6',null)}}}
 else if(fiato)for(const s of[-1,1]){el(s*35,26,(13+cot*5)*fiato,(12+cot*4)*fiato);P('#F0A184',INK,3.6);el(s*37,27,7,5);P('#E0705A',null)}
 // berretto
 const su=(sh?(dopo<.5?15:5):panico?6:avido*4+J*.3+Math.max(0,gola-1.4)*5);g.save();g.translate(0,-su);if(finge)g.rotate(-.05);
 pa('M -54 -8 Q -54 -58 0 -60 Q 54 -58 54 -8 Z');P(POL,INK,5);pa('M -28 -52 Q -34 -30 -32 -14');P(null,'#D99412',4);pa('M 0 -58 L 0 -14');P(null,'#D99412',4);pa('M 28 -52 Q 34 -30 32 -14');P(null,'#D99412',4);
 rr(-58,-20,116,17,8);P(CREMA,INK,4.5);el(0,-64,12);P(CREMA,INK,4.5);
 if(gr>900){pa('M 12 -61 Q 30 -62 38 -50 Q 44 -36 36 -34 Q 31 -36 30 -42 Q 24 -28 19 -36 Q 18 -46 12 -48 Z');P(POL2,INK,2.8);if(gr>1500){pa('M -46 -22 Q -48 2 -41 3 Q -35 2 -36 -10 Q -32 -4 -29 -10 L -28 -22 Z');P('#FFF6DC',INK,2.6)}}
 // aureola di formaggio: chi, io?
 if(angelo||finge){const k=angelo?cl((st.duck||0)*2,0,1):1,Y=-92+(calm?0:Math.sin(T*3)*3);g.globalAlpha=k;el(0,Y,27,8);P(null,INK,9);P(null,POL2,4.5);g.globalAlpha=1}
 g.restore();
 // occhi
 let lx=w?2:cl((st.tip.x-195)/40,-3,3),ly=w?-5:cl((st.tip.y-620)/30,-5,4);if(finge||angelo){lx=Math.sin(T*(angelo?2.6:1.7))>0?5:-5;ly=angelo?-5:-3}if(avido){lx=cl((st.tip.x-195)/30,-4,4);ly=-5}if(sh){lx=0;ly=dopo<.5?0:-4}
 const bat=!calm&&!panico&&!sh&&!avido&&!fiato&&(T%3.7)<.11,pianto=sh&&dopo>=.5;g.lineCap='round';
 for(const s of[-1,1]){const X=s*(18+avido*2+(mth?uh*2:0));
  if(ma&&!fermo&&!allerta){g.beginPath();if(gola>.85){g.moveTo(X+s*8,-2);g.lineTo(X-s*5,4);g.lineTo(X+s*8,10)}else g.arc(X,6,8,Math.PI+.2,-.2);P(null,INK,4.2)}
  else if(bat){g.beginPath();g.moveTo(X-8,3);g.lineTo(X+8,3);P(null,INK,4.2)}
  else{const r=sh?(dopo<.5?15:12.5):panico?13:angelo?13:allerta?12.5:w?10.5:9.8+avido*5.4+(mth?uh*3:0);el(X,2,r);P('#fff',INK,3.6);
   const q=sh?(dopo<.5?2.2:5):panico?2.5:allerta?3:4.6+avido*3.6;el(X+lx,2+ly*.7,angelo?7.5:q);P(INK,null);if(avido>.35||angelo||pianto){el(X+lx-2.4,ly*.7-.8,1.4+avido*1.6);P('#fff',null);if(avido>.6||angelo){el(X+lx+2.6,ly*.7+4.4,1.5);P(avido?POL2:'#fff',null)}}
   if(finge){g.save();el(X,2,r-1.6);g.clip();g.fillStyle='#E8AE86';g.fillRect(X-15,-14,30,13);g.restore();g.beginPath();g.moveTo(X-r,-1);g.lineTo(X+r,-1);P(null,INK,3.4)}
   if(pianto){g.beginPath();g.ellipse(X,2+r-3,r-3,4.5,0,0,Math.PI);P('#9AD4EA',null)}
  }}
 // sopracciglia: raccontano da sole
 const sop=(a,b,e,f)=>{g.beginPath();g.moveTo(-28,a);g.lineTo(-9,b);P(null,INK,8.5);g.strokeStyle='#6B3E26';g.lineWidth=5;g.stroke();g.beginPath();g.moveTo(9,e);g.lineTo(28,f);P(null,INK,8.5);g.strokeStyle='#6B3E26';g.lineWidth=5;g.stroke()};
 if(pianto)sop(-8,-23,-23,-8);else if(sh||panico)sop(-14,-21,-21,-14);else if(finge)sop(-13,-13,-22,-24);else if(angelo)sop(-17,-21,-21,-17);else if(avido>.25)sop(-16-avido*7,-10-avido*2,-10-avido*2,-16-avido*7);else if(sforzo)sop(-14,-9,-9,-14);else if(allerta)sop(-14,-20,-20,-14);
 el(0,13,8,6);P('#EE9478',INK,3);
 const dr=(X,Y,k)=>{pa(`M ${X} ${Y-8*k} Q ${X+6*k} ${Y+1} ${X} ${Y+5*k} Q ${X-6*k} ${Y+1} ${X} ${Y-8*k} Z`);P('#9AD4EA',INK,2.4)};
 if(panico||finge&&st.sus>.12||allerta)for(const s of[-1,1]){const u=(T*1.3+(s>0?.5:0))%1;g.globalAlpha=1-u*u;dr(s*(47+u*4+fiato*8),-6+u*26,1);g.globalAlpha=1}
 if(pianto)for(const s of[-1,1])for(let i=0;i<4;i++){const u=(T*1.5+i/4+(s>0?.12:0))%1;g.globalAlpha=1-u*u*u;dr(s*(28+u*52),2-Math.sin(u*Math.PI)*24+u*40,1.25);g.globalAlpha=1} // a fontana
 // bocca
 if(sh){if(!pianto){el(0,36,15,14);P('#6E1F18',INK,3.5);el(0,44,8,5);P('#E2756A',null)}
  else{const q=calm?0:Math.sin(T*24)*1.6;pa(`M -21 ${45+q} Q -18 23 0 23 Q 18 23 21 ${45-q} Q 11 ${38+q} 0 ${41-q} Q -11 ${38-q} -21 ${45+q} Z`);P('#6E1F18',INK,3.8);rr(-9,25,18,5,2);P('#fff',null)}}
 else if(panico){rr(-17,25,34,14,6);P('#FFFDF5',INK,3.6);pa('M -16 32 L 16 32');P(null,INK,2.4);for(const X of[-8,0,8]){g.beginPath();g.moveTo(X,26);g.lineTo(X,38);P(null,INK,2.4)}}
 else if(finge){el(-7,32,5.5,5);P('#6E1F18',INK,3.4);for(let i=0;i<2;i++){const u=(T*.8+i*.5)%1,X=-24-u*44,Y=26-u*30+Math.sin(u*9)*3;g.globalAlpha=Math.sin(u*Math.PI);el(X,Y,5,4,-.3);P(CREMA,INK,2.4);g.beginPath();g.moveTo(X+4,Y);g.lineTo(X+4,Y-14);g.lineTo(X+10,Y-10);P(null,CREMA,3);g.globalAlpha=1}}
 else if(allerta){pa('M -7 33 L 7 33');P(null,INK,8);P(null,'#E98C7A',3.6);for(const s of[-1,1]){pa(`M ${s*9} 29 L ${s*12} 33 L ${s*9} 37`);P(null,INK,2.6)}} // labbra cucite
 else if(mth||apre>.05){const a=mth?1:apre;el(0,32+J*.5,8+a*(11+uh*17),4+a*(10+uh*17));P('#6E1F18',INK,3.6);if(a>.5){el(0,37+a*2+J*1.25,6+a*4+uh*9,3+a*2+uh*4);P('#E2756A',null);if(uh>.35){rr(-9-uh*5,32-a*(8+uh*12)-uh*3,18+uh*10,6,2);P('#FFFDF5',INK,2)}}if(a>.3&&c>1.5&&!mth){const u=(T*1.1)%1;dr(-9,42+u*13,.7)}}
 else if(ma){const q=fermo?0:Math.sin(T*rit)*2;g.beginPath();if(gola>1.5){g.ellipse(0,33,5+q*.5,4-q*.4,0,0,TAU);P('#6E1F18',INK,3)}else{g.moveTo(-9,33+q);g.quadraticCurveTo(0,30-q,9,33+q);P(null,CREMA,4)}if(gola>.6){el(10,38,3,4);P(POL2,INK,2)}}
 else if(avido>.12){const A=avido,q=calm?0:Math.sin(T*11)*2*A; // ghigno che si allarga, lingua che penzola, bava
  pa(`M ${-11-A*13} ${29-A*4} Q 0 ${34+A*2} ${11+A*13} ${29-A*4} Q ${8+A*8} ${37+A*15} 0 ${37+A*16} Q ${-8-A*8} ${37+A*15} ${-11-A*13} ${29-A*4} Z`);P('#6E1F18',INK,3.6);
  pa(`M 2 ${35+A*6} L ${13+A*3} ${34+A*3} Q ${17+A*5+q} ${44+A*20} ${9+A*2+q} ${46+A*22} Q ${1+q} ${46+A*20} 2 ${35+A*6} Z`);P('#E2756A',INK,2.8);if(A>.3)for(let i=0;i<(A>.7?2:1);i++){const u=(T*1.2+i*.5)%1;dr(i?-15:11+q,46+A*22*(1-i)+u*18,.55+A*.35)}}
 else if(w&&!visto){el(0,32,5.5,5.5);P('#6E1F18',INK,3)}
 else if(st.inPot&&!visto){pa('M -11 31 Q 0 37 12 28');P(null,CREMA,4);g.beginPath();g.ellipse(8,33,4.5,6,-.3,-.2,Math.PI);P('#E2756A',INK,2.5)} // lingua fuori: concentrazione
 else if(visto){pa('M -9 33 L 9 33');P(null,CREMA,4)}
 else{pa('M -12 30 Q 0 41 14 28');P(null,CREMA,4)}
 g.lineCap='butt';g.restore()}
function tavolo(){const g=D.g;
 g.fillStyle='#fff7e6';g.fillRect(-300,722,990,500);g.fillStyle='#CF5A43';for(let y=0;y<9;y++)for(let x=-10;x<25;x++)if((x+y)%2)g.fillRect(x*28-1,722+y*28,28,28);
 g.fillStyle=INK;g.fillRect(-300,719,990,5);
}
function fumetto(s,x,y){const g=D.g;g.font='700 16px '+FIG;const w=g.measureText(s).width+28;x=cl(x,8+w/2,382-w/2);rr(x-w/2,y-20,w,40,16);P('#FFFDF5',INK,4);pa(`M ${x+w/2-40} ${y+18} L ${x+w/2-10} ${y+36} L ${x+w/2-20} ${y+18}`);P('#FFFDF5',INK,4);g.fillStyle='#FFFDF5';g.fillRect(x+w/2-41,y+12,26,6);g.textAlign='center';g.textBaseline='middle';g.fillStyle=INK;g.fillText(s,x,y+1)}
return{COL,dominante,pezzo,paiolo,fili,cucchiaio,ladro,tavolo,fumetto};
})();
