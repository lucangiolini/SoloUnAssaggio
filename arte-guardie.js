/* Solo un assaggio — le otto guardie. Ogni funzione disegna il personaggio davanti ai fornelli, di spalle (st.turn=0) o voltato (st.turn=1).
   Origine già spostata in (x,400): i piedi stanno sotto il paiolo, la testa a circa y=-186. quale: 0/1 per gli sposi.
   Attrezzi comuni in alto (posa, testa, braccia, occhi, sopracciglia, bocca...), un personaggio per funzione sotto. */
const ArteGuardie = (() => {
const{INK,POL,POL2,MAT,RAME,CREMA,TAU,cl,lerp,R,P,el,rr,pa,txt,txtO,wrap,FIG}=D;
const PELLE='#F6C29B',PELLE2='#F0B58E',ROSSORE='#EE8C6C',PI=Math.PI;

/* ---------- attrezzi comuni ---------- */
const lati=f=>{f(-1);f(1)};
const tubo=(d,col,a=31,b=22)=>{pa(d);P(null,INK,a);P(null,col,b)}; // manica, tubo, cinghia: contorno e riempimento
// Manica con la spalla tonda: il contorno gira attorno all'attacco e il colore si fonde col busto, senza spigoli fuori sagoma.
const arto=(d,col,a=31,b=22)=>{const[,X,Y]=d.split(' '),x=+X,y=+Y;el(x,y,a/2);P(INK,null);tubo(d,col,a,b);D.g.lineCap='round';pa(`M ${x} ${y} L ${x-(x<0?-7:7)} ${y+6}`);P(null,col,b);D.g.lineCap='butt'};
/* Beccato: nei 1,5 s di st.ferma la guardia viene addosso finché la faccia riempie lo schermo, da dietro il paiolo. Se era l'ultimo cucchiaio resta lì. */
const inFaccia=st=>!!st.preso||st.fine==='persa'&&st.vite<=0&&!!st.tot&&st.tot.beccato>0;
const ZOOM={};
function avvicina(st,x0){const z=ZOOM[x0]||(ZOOM[x0]={v:0,T:0}),dt=cl(D.T-z.T,0,.1);z.T=D.T;if(st.fantasma)return 0;
 if(inFaccia(st)){const t=st.preso?cl((1.5-st.ferma)/.3,0,1):1,u=t-1;z.v=D.calm?t:1+2.7*u*u*u+1.7*u*u;return z.v+(st.preso?cl(1.2-st.ferma,0,1.2)*.05:.06)}
 if(z.st!==st)z.v=0;z.st=st;z.v=z.v<.01?0:z.v*Math.exp(-dt*11);return z.v}
/* Cambio di guardia: lo sfondo si apre a cerchio (ambienti.js) e chi arriva entra a modo suo, sempre dietro il paiolo. */
const ENTRA={ida:[0,250,0,1],pina:[0,270,0,1],gino:[-330,0,-.25,0],geometra:[300,0,0,0],berta:[0,-430,.3,1],sposi:[-260,0,-.2,0],fulvio:[0,-460,0,0],suprema:[0,240,0,1]};
function entrata(st,x0){const c=typeof Ambienti!=='undefined'&&Ambienti.cambio;if(!c||c.st!==st||st.fantasma||D.calm)return null;const t=D.T-c.t-.16;if(t>1.1||t<-.3)return null;
 const[X,Y,r,molla]=ENTRA[st.guardia]||ENTRA.ida,d=st.guardia==='sposi'&&x0>200?-1:1,u=cl(t/.34,0,1)-1,e=molla?1+2.7*u*u*u+1.7*u*u:1+u*u*u,q=t>.3?Math.exp(-(t-.3)*8)*Math.cos((t-.3)*24)*.13:0;
 return{t,x:X*d*(1-e),y:Y*(1-e),r:r*d*(1-e),q}}
// raggi e sbuffi alle spalle di chi è appena arrivato
function sbuffo(t,y){const g=D.g,k=(t-.26)/.55;if(k<=0||k>=1)return;const e=1-Math.pow(1-k,3);g.globalAlpha=1-k*k;g.lineCap='round';
 for(const[c,w]of[[INK,13],[POL2,7]]){g.beginPath();for(let i=0;i<14;i++){const a=i/14*TAU+.1,A=70+e*26,B=A+(i%2?26:42)*(1-k*.6),C=Math.cos(a),S=Math.sin(a);g.moveTo(C*A,y+S*A);g.lineTo(C*B,y+S*B)}g.strokeStyle=c;g.lineWidth=w;g.stroke()}
 lati(s=>{for(let i=0;i<3;i++){el(s*(60+e*(36+i*22)),-6-i*13-e*12,(17-i*3)*(1-k*.5));P(CREMA,INK,3.5)}});g.lineCap='butt';g.globalAlpha=1}
// Applica la posa (giro su sé stessi, dondolio, starnuto, crescita) e restituisce tutto ciò che serve sapere. Va chiusa con chiudi().
function posa(st,x0,o={}){const g=D.g,fase=o.fase||st.fase,t=st.turn,front=t>.5,sx=Math.max(.3,Math.abs(1-2*t)),sing=fase==='via'&&!inFaccia(st),preso=inFaccia(st)&&front,nt=o.fase?D.T:st.nt,b=nt/st.beat();
 const p={g,st,fase,nt,front,sx,sing,preso,b,onda:sing&&!st.preso?Math.sin(b*PI):0,c:sing?Math.sin(b*TAU):0,sus:front?st.sus:0,happy:front&&st.bluffato&&!st.preso,
  px:cl((st.tip.x-x0)/60,-1,1)*4,py:st.bluff>.4||st.fili.length||!st.home?4:2,bravo:preso?(st.preso?Math.min(1,(1.5-st.ferma)*8):1):0,pelle:preso?ROSSORE:PELLE};
 const Z=avvicina(st,x0),bob=Math.abs(p.onda)*(o.bob??5),k=(1+(o.cresce??.1)*p.bravo*(1-Z))*(1+(o.avanti??.035)*p.sus);
 const E=entrata(st,x0);if(E)sbuffo(E.t,o.y??-186);
 g.save();if(Z){const S=1+Z*(o.z??1.15),my=o.y??-186;
  if(o.altro){g.translate((x0<200?-1:1)*Z*120,Z*30)} // l'altro consuocero si fa da parte
  else{g.translate((195-x0)*Z,lerp(0,-162-my*S,Math.min(Z,1)));g.scale(S,S);if(!D.calm&&st.preso)g.rotate(Math.sin(D.T*34)*.012*Z)}}
 if(E){g.translate(E.x,E.y);g.rotate(E.r);g.scale(1+E.q,1-E.q)}
g.scale(sx*k,(1+(1-sx)*.05)*k);g.translate(0,-bob);
 if(sing)g.rotate(Math.sin(b*PI)*(o.dondolo??.025));if(fase==='finta')g.rotate(nt>.18&&nt<.4?.12:-.05);return p}
const chiudi=p=>{p.g.lineCap='butt';p.g.restore()};
// Sposta l'origine al centro della testa. Ascolta = si inclina; ripensa = scuote piano il capo.
function testa(p,y=-186,k=1,verso=1){const g=p.g;g.translate(0,y);if(k!==1)g.scale(k,k);
 if(p.fase==='sente')g.rotate(verso*.13*Math.min(1,p.nt*9));else if(p.fase==='ripensa')g.rotate(-.09+Math.sin(p.nt*9)*.05);}
function bracciaDietro(p,col,o={}){const{x=48,y=-126,gx=80,gy=-100,mx=52,my=-64,a=31,b=22}=o;lati(s=>{if(s<0||p.fase!=='ripensa'||!o.gratta){arto(`M ${s*x} ${y} Q ${s*gx} ${gy} ${s*mx} ${my+s*p.c*6}`,col,a,b)}})}
function braccioFianco(s,col,o={}){const{x=50,y=-128,gx=98,gy=-84,mx=52,my=-52,a=31,b=22,mano=12,pelle=PELLE2}=o;arto(`M ${s*x} ${y} Q ${s*gx} ${gy} ${s*mx} ${my}`,col,a,b);if(mano){el(s*mx,my,mano);P(pelle)}}
function fiocco(w,y,col=CREMA,k=1){pa(`M ${-w-2} ${y} L ${w+2} ${y}`);P(null,INK,17*k);pa(`M ${-w} ${y} L ${w} ${y}`);P(null,col,9*k);
 el(-17*k,y-8,17*k,10*k,.4);P(col);el(17*k,y-8,17*k,10*k,-.4);P(col);el(0,y-2,7*k);P(col);lati(s=>tubo(`M ${s*6*k} ${y+6} L ${s*16*k} ${y+44*k}`,col,12*k,5*k))}
function grembiule(col,y=-78,sp=26,w=36){pa(`M ${-w+4} 30 L ${-w} ${y} Q 0 ${y+12} ${w} ${y} L ${w-4} 30 Z`);P(col,INK,4);lati(s=>{pa(`M ${s*(w-2)} ${y} L ${s*sp} -142`);P(null,INK,4)})}
const orecchie=(x,y,a=9,b=11)=>lati(s=>{el(s*x,y,a,b);P(PELLE2)});
const guance=(x,y,c='#EE9478',a=8,b=6)=>lati(s=>{el(s*x,y,a,b);P(c,null)});
// Occhi: le palpebre calano col sospetto. q = lenti quadrate; pup = pupilla su misura.
function occhi(p,{d=17,y=3,r=14.5,q=0,bianco='#FFFDF5',pal=PELLE,w=3.6,pr=5.4,pup,ciglia,chiudi:ch=.62}={}){const g=p.g,st=p.st,lw=st.lv>=3?w+1.4:w;
 const forma=s=>q?rr(s*d-r,y-r*.86,r*2,r*1.72,q):el(s*d,y,r);
 lati(s=>{forma(s);P(bianco,null);
  if(p.happy){g.beginPath();g.arc(s*d,y+3,r*.5,PI+.3,-.3);g.lineCap='round';P(null,INK,4)}
  else{g.save();forma(s);g.clip();const X=s*d+p.px*r/14.5,Y=y+p.py*r/14.5;
   if(pup)pup(X,Y);else{el(X,Y,p.preso?pr*.63:pr);P(INK,null)}
   if(p.sus>.02&&!p.preso){const h=y-r+r*2*(p.sus*ch*.75);g.fillStyle=pal;g.fillRect(s*d-r,y-r-2,r*2,h-y+r+2);pa(`M ${s*d-r} ${h} L ${s*d+r} ${h}`);P(null,INK,3.4)}
   g.restore()}
  forma(s);P(null,INK,lw);
  if(ciglia){g.lineCap='round';for(const k of[0,1]){pa(`M ${s*(d+r*.72+k*2)} ${y-r*.72+k*5} L ${s*(d+r+6+k)} ${y-r-3+k*6}`);P(null,INK,3)}}})}
function sopracciglia(p,{a=8,b=31,y=-19,col='#8F867A',w=7}={}){const g=p.g,br=p.preso?9:p.happy?-5:3+p.sus*7;g.lineCap='round';lati(s=>{pa(`M ${s*b} ${y+(p.happy?3:-br*.6)} L ${s*a} ${y+br*.9}`);P(null,col,w)})}
function bocca(p,{y=34,w=10,denti=1,lab=INK,lw=4}={}){const g=p.g;g.lineCap='round';
 if(p.preso){el(0,y+1,w*1.3,w*.85);P('#6E1F18',INK,3.5);if(denti){rr(-w*.8,y-6,w*1.6,5,2);P('#fff',null)}}
 else if(p.happy){g.beginPath();g.arc(0,y-7,w*1.1,.3,PI-.3);P(null,lab,lw)}else{pa(`M ${-w} ${y} Q 0 ${y-3-p.sus*4} ${w} ${y}`);P(null,lab,lw)}}
const naso=(d='M -6 17 Q 0 27 6 17')=>{pa(d);P(null,INK,3.5)};
// Mano che gratta la nuca mentre ci ripensa: si disegna per ultima, a origine del corpo.
function gratta(p,col,o={}){if(p.fase!=='ripensa'||p.front)return;const{x=46,y=-122,gx=104,gy=-150,mx=34,my=-188,a=31,b=22}=o,z=Math.sin(p.nt*22)*4;tubo(`M ${x} ${y} Q ${gx} ${gy} ${mx+z} ${my}`,col,a,b);el(mx-4+z,my-2,a*.42);P(PELLE2)}
function starnuto(p,y=-172,x=-66){if(p.fase!=='finta'||p.nt<.18||p.nt>.5)return;const k=(p.nt-.18)/.32,g=p.g;g.globalAlpha=1-k*.7;for(const[a,l]of[[-.5,20],[0,28],[.5,20]]){const X=x-k*16,c=-Math.cos(a),s=Math.sin(a);g.lineCap='round';pa(`M ${X+c*6} ${y+s*6} L ${X+c*l} ${y+s*l}`);P(null,INK,8);P(null,'#fff',3.4)}g.globalAlpha=1}
// Lo specchio tondo appeso in (78,176) di scena. Spento se la guardia non lo usa; acceso mostra i suoi occhi.
function specchio(st,x0,tinta,extra){const g=D.g,T=D.T,on=st.conSpecchio&&(st.fase==='sente'||st.fase==='guarda'||st.preso),k=on?(st.fase==='sente'?Math.min(1,st.nt*6):1):0,sus=on&&st.fase==='guarda'?st.sus:0;
 g.save();g.translate(-144,-224);pa('M -20 -30 L 0 -58 L 20 -30');P(null,INK,4);el(0,-58,4.5);P(RAME,INK,3);
 if(k){g.globalAlpha=k*.55;el(0,0,55+Math.sin(T*6)*2);P('#FFF6CF',null);g.globalAlpha=1;g.lineCap='round';for(let i=0;i<10;i++){const a=i/10*TAU+.3,c=Math.cos(a),s=Math.sin(a);pa(`M ${c*49} ${s*49} L ${c*(56+k*4)} ${s*(56+k*4)}`);P(null,sus>.5?'#E2452B':'#D99412',4)}}
 el(0,0,41);P('#D98B4A',INK,4.5);el(0,0,33);P(k?'#FFF3D6':'#86AEB6',INK,4);
 g.save();el(0,0,31);g.clip();
 if(k){el(0,8,29,33);P(st.preso?ROSSORE:tinta,INK,3);const px=cl((st.tip.x-78)/100,-.6,1)*3.4,ap=st.fase==='sente'?k*.55:1,br=st.preso?8:2+sus*7;
  lati(s=>{el(s*12,0,10,10*Math.max(.12,ap));P('#FFFDF5',INK,3);if(ap>.4){el(s*12+px,2,st.preso?2.6:4.2);P(INK,null)}pa(`M ${s*23} ${-14-br*.5} L ${s*4} ${-14+br*.8}`);P(null,'#6B5A4C',6)});if(extra)extra(g)}
 else{pa('M -30 14 L 12 -30');P(null,'#B4D2D6',9);pa('M -14 26 L 28 -16');P(null,'#B4D2D6',4)}
 g.restore();g.restore()}

/* ---------- 1. Nonna Ida ---------- */
function ida(st,quale,x0){const p=posa(st,x0,{avanti:0}),{g,front}=p;
 pa('M -58 30 Q -70 -90 -44 -138 Q 0 -160 44 -138 Q 70 -90 58 30 Z');P(MAT,INK,5);
 for(const[x,y]of[[-40,-100],[-48,-50],[42,-104],[48,-55],[-30,-125],[30,-128]]){el(x,y,3.4);P('#D9694F',null)}
 if(front){grembiule(CREMA);lati(s=>braccioFianco(s,MAT))}else{fiocco(58,-52);bracciaDietro(p,MAT)}
 testa(p);const G='#E9E4DA',G2='#BDB6A9';
 if(front){
  el(0,-50,22,18);P(G,INK,5);el(0,0,52,48);P(G,INK,5);orecchie(47,8);
  pa('M -43 -6 Q -30 -30 0 -30 Q 30 -30 43 -6 Q 46 46 0 48 Q -46 46 -43 -6 Z');P(p.pelle,INK,4);pa('M -42 -6 Q -18 -10 0 -32 Q 18 -10 42 -6');P(null,INK,4);
  guance(27,20);occhi(p,{chiudi:0});pa('M -3 2 L 3 2');P(null,INK,4);sopracciglia(p);naso();bocca(p);
 }else{
  orecchie(49,6,8);el(0,0,50,48);P(G,INK,5);
  pa('M -34 24 Q -14 -8 -6 -34');P(null,G2,3.5);pa('M 34 24 Q 14 -8 6 -34');P(null,G2,3.5);pa('M 0 40 Q -2 0 0 -30');P(null,G2,3.5);
  el(0,-30,27,23);P(G,INK,5);g.beginPath();g.arc(0,-30,13,.4,5);P(null,G2,3.5);pa('M -30 -46 L 30 -18');P(null,INK,4);el(-31,-46,4.5);P(MAT,INK,3);
 }
 chiudi(p)}

/* ---------- 2. Zia Pina: un fuso, chignon a due piani con la forchetta, orecchini che ballano ---------- */
function pina(st,quale,x0){const p=posa(st,x0,{bob:7,dondolo:.045}),{g,front}=p,LANA='#3F8077',LANA2='#2F6F73',C='#7A3B2A',C2='#A3573A',sott={x:30,y:-116,a:24,b:15};
 pa('M -36 30 Q -28 -40 -33 -74 Q -38 -112 -28 -126 Q 0 -142 28 -126 Q 38 -112 33 -74 Q 28 -40 36 30 Z');P(LANA,INK,5);
 for(const x of[-18,0,18]){pa(`M ${x*.8} -122 Q ${x*1.1} -80 ${x} -40`);P(null,LANA2,3)}
 if(front){ // braccia conserte, gomiti a punta
  pa('M -33 -46 L 33 -46 L 38 30 L -38 30 Z');P(CREMA,INK,4);
  arto('M 30 -116 L 62 -72 L -14 -66',LANA,24,15);arto('M -30 -116 L -62 -70 L 16 -80',LANA,24,15);el(19,-81,9,8);P(PELLE2);el(-18,-65,8,7);P(PELLE2);
 }else{fiocco(31,-48,CREMA,.8);bracciaDietro(p,LANA,{...sott,gratta:1,gx:86,gy:-96,mx:33,my:-62})}
 rr(-16,-152,32,30,7);P(LANA,INK,4.5);pa('M -14 -138 L 14 -138');P(null,LANA2,3);
 testa(p,-190);const sw=p.sing?Math.sin(p.b*PI-.7)*7:p.front?p.sus*3:0;
 const pendenti=()=>lati(s=>{pa(`M ${s*37} 16 L ${s*38+sw} 32`);P(null,INK,3.5);pa(`M ${s*38+sw} 28 L ${s*38+sw+7} 40 L ${s*38+sw} 51 L ${s*38+sw-7} 40 Z`);P(POL,INK,3.5)});
 const torre=()=>{pa('M 14 -94 L -18 -46');P(null,INK,8);pa('M 14 -94 L -18 -46');P(null,'#DDE3D0',3);el(0,-52,24,19);P(C,INK,5);el(0,-79,16,14);P(C,INK,5);pa('M -14 -55 Q 0 -44 15 -56');P(null,C2,3.5);pa('M -8 -81 Q 0 -73 9 -82');P(null,C2,3.5);
  g.save();g.translate(14,-88);g.rotate(.55);for(const k of[-9,0,9]){pa(`M ${k} -12 L ${k} -27`);P(null,INK,8.5);P(null,'#DDE3D0',3.4)}rr(-13,-14,26,9,4);P('#DDE3D0',INK,3);g.restore()};
 if(front){
  torre();el(0,-6,39,44);P(C,INK,5);orecchie(36,8,7,10);pa('M -33 -8 Q -26 -34 0 -34 Q 26 -34 33 -8 Q 34 26 13 45 Q 0 54 -13 45 Q -34 26 -33 -8 Z');P(p.pelle,INK,4);
  pa('M -33 -8 Q -28 -30 4 -36 Q 30 -30 33 -8 Q 20 -18 4 -28 Q -16 -16 -33 -8 Z');P(C,INK,3.5);guance(22,20,'#EE9478',7,5);pendenti();
  occhi(p,{d:14,y:2,r:10.5,pr:4.6,pal:'#7FB0A6',ciglia:1});sopracciglia(p,{a:5,b:27,y:-16,col:C,w:4});naso('M -2 8 L -6 25 Q 0 30 5 25');
  if(!p.preso){pa(p.happy?'M -9 35 Q 0 45 9 35 Q 0 39 -9 35 Z':'M -8 38 Q 0 31 8 38 Q 0 42 -8 38 Z');P('#C2382F',INK,2.5)}else bocca(p,{y:37,w:8});el(13,31,2);P(INK,null);
 }else{orecchie(37,6,6,10);pendenti();el(0,-3,37,44);P(C,INK,5);for(const s of[-1,1]){pa(`M ${s*24} 24 Q ${s*12} -6 ${s*5} -34`);P(null,C2,3.5)}pa('M 0 36 L 0 -30');P(null,C2,3.5);torre()}
 starnuto(p,8,-50);
 g.translate(0,190);gratta(p,LANA,{...sott,gx:96,gy:-150,mx:26,my:-206});chiudi(p)}

/* ---------- 3. Gino: un armadio a quadri, bretelle, baffi che si vedono anche da dietro ---------- */
function baffi(p,k=1){const g=p.g,w=p.sing?Math.sin(p.b*TAU)*3:0,su=p.happy?-7:p.preso?5:p.sus*4;pa(`M 0 16 Q ${-18*k} 10 ${-34*k} ${24+su} Q ${-48*k} ${30+su} ${-60*k} ${12+su+w} Q ${-58*k} ${44+su} ${-28*k} 40 Q -8 38 0 28 Q 8 38 ${28*k} 40 Q ${58*k} ${44+su} ${60*k} ${12+su-w} Q ${48*k} ${30+su} ${34*k} ${24+su} Q ${18*k} 10 0 16 Z`);P('#A89583',INK,4)}
function gino(st,quale,x0){const E0=entrata(st,x0);if(!E0||E0.t>.1)specchio(st,x0,PELLE,g=>{pa('M 0 12 Q -16 12 -30 26 L -18 34 L 0 22 L 18 34 L 30 26 Q 16 12 0 12 Z');P('#A89583',INK,3)});
 const p=posa(st,x0,{bob:4,dondolo:.02}),{g,front}=p,Q='#C4513B',Q2='rgba(58,32,24,.34)',V='#5B6B4A';
 const corpo=()=>pa('M -72 30 Q -90 -84 -60 -132 Q 0 -164 60 -132 Q 90 -84 72 30 Z');corpo();P(Q,null);g.save();g.clip();
 g.fillStyle=Q2;for(let x=-88;x<90;x+=26)g.fillRect(x,-170,10,200);for(let y=-150;y<30;y+=26)g.fillRect(-95,y,190,10);g.restore();corpo();P(null,INK,5);
 const manica=(d)=>{arto(d,Q,38,29);pa(d);g.save();g.setLineDash([9,13]);P(null,Q2,29);g.restore()};
 pa('M -77 -22 Q 0 -10 77 -22 L 72 34 L -72 34 Z');P(V,INK,4.5);
 if(front){lati(s=>{tubo(`M ${s*40} -18 L ${s*34} -142`,V,17,9);el(s*40,-22,5);P(POL,INK,3)});
  lati(s=>{manica(`M ${s*62} -122 Q ${s*112} -74 ${s*60} -44`);el(s*58,-43,14.5);P(PELLE2)});
 }else{tubo('M -34 -140 L 0 -78 L 34 -140',V,17,9);tubo('M 0 -80 L 0 -16',V,17,9);rr(-9,-92,18,18,4);P('#8E4A22',INK,3.5);
  lati(s=>manica(`M ${s*60} -120 Q ${s*100} -92 ${s*66} -50`.replace('-50',-50+s*p.c*6)))}
 if(st.conSpecchio&&!front&&(p.fase==='sente'||p.fase==='guarda')){testa({...p,fase:''},-184);g.rotate(-.13)}else testa(p,-184);
 const cappello=()=>{pa('M -40 -22 Q -40 -66 -14 -62 Q 0 -54 14 -62 Q 40 -66 40 -22 Z');P(V,INK,5);pa('M -41 -30 Q 0 -18 41 -30 L 41 -19 Q 0 -7 -41 -19 Z');P(MAT,INK,3.5);pa('M -62 -14 Q 0 -32 62 -14 Q 60 -2 46 -8 Q 0 -20 -46 -8 Q -60 -2 -62 -14 Z');P(V,INK,4.5);
  const q=front?1:-1,z=p.c*3;pa(`M ${q*34} -26 Q ${q*40} -62 ${q*62+z} -76 Q ${q*64+z} -48 ${q*40} -24 Z`);P(CREMA,INK,3.5);pa(`M ${q*38} -30 L ${q*58+z} -68`);P(null,INK,2.5)};
 if(front){orecchie(49,8,10,13);pa('M -46 -12 Q -50 50 0 52 Q 50 50 46 -12 Q 0 -34 -46 -12 Z');P(p.pelle,INK,5);guance(32,16);
  occhi(p,{d:17,y:3,r:12,pr:5});g.save();g.translate(0,-7);cappello();g.restore();sopracciglia(p,{a:6,b:31,y:-9,col:'#8C7A69',w:8});
  if(p.preso||p.happy){if(p.preso){el(0,42,13,9);P('#6E1F18',INK,3.5)}else{g.beginPath();g.arc(0,34,11,.3,PI-.3);P(null,INK,4)}}baffi(p,.86);el(0,14,11,9);P('#EE9478',INK,3.5);
 }else{baffi(p,1.1);orecchie(49,8,9,13);el(0,0,46,43);P('#8C7A69',INK,5);for(const x of[-30,-15,0,15,30]){pa(`M ${x} -4 Q ${x*1.08} 14 ${x*.55} 32`);P(null,'#6E5E50',3.5)}
  pa('M -36 46 Q 0 24 36 46 L 30 58 Q 0 42 -30 58 Z');P(Q,INK,4.5);cappello()}
 starnuto(p,14,-72);chiudi(p)}

/* ---------- 4. Il Geometra: tutto ad angolo retto ---------- */
function calcolatrice(p,x,y,r,s,giu){const g=p.g;g.save();g.translate(x,y);g.rotate(r);rr(-24,-32,48,64,6);P('#4A5560',INK,4.5);rr(-19,-27,38,19,3);P(p.preso?'#FF9A7C':'#BFE0A8',INK,3);txt(s,0,-16.5,13,INK,'center',FIG);
 for(let i=0;i<9;i++){rr(-18+(i%3)*13,-3+(i/3|0)*11,10,8,2);P(i===giu?'#fff':i===8?'#E2452B':CREMA,null)}g.restore()}
function geometra(st,quale,x0){const p=posa(st,x0,{bob:3,dondolo:.012}),{g,front}=p,G='#7C8F98',G2='#62757E',C='#4B3A30';
 pa('M -62 30 L -66 -128 Q -64 -138 -52 -140 L 52 -140 Q 64 -138 66 -128 L 62 30 Z');P(G,INK,5);
 const tasto=(p.sing?Math.floor(p.b*2)*5%8:-1);
 if(front){pa('M -24 -142 L 0 -58 L 24 -142 Z');P('#FFFDF5',INK,4);pa('M -7 -136 L 7 -136 L 11 -76 L 0 -60 L -11 -76 Z');P(MAT,INK,3.5);for(const y of[-118,-100,-82]){pa(`M -8 ${y+5} L 9 ${y-5}`);P(null,POL2,3)}
  lati(s=>{pa(`M ${s*24} -142 L ${s*42} -112 L ${s*30} -104 L 0 -54 Z`);P(G2,INK,4)});pa('M 0 -54 L 0 30');P(null,INK,4);
  rr(-50,-98,22,18,3);P(G,INK,3.5);for(const x of[-45,-38]){pa(`M ${x} -98 L ${x} -113`);P(null,INK,6);P(null,x<-40?'#5FA9D0':'#E2452B',2.6)}
  braccioFianco(-1,G,{x:56,gx:104,mx:56});arto('M 56 -126 Q 100 -76 50 -46',G,31,22);calcolatrice(p,34,-62,.08,p.preso?'ERR':p.happy?'OK':'-'+Math.round(18+p.sus*150),-1);el(54,-50,10,12);P(PELLE2);
 }else{pa('M 0 -30 L 0 30');P(null,INK,4);pa('M -62 -128 L -40 -116 L 40 -116 L 62 -128');P(null,G2,4);pa('M -46 -48 L 46 -48');P(null,G2,10);el(-30,-48,3.5);P(INK,null);el(30,-48,3.5);P(INK,null);
  arto('M 54 -124 Q 86 -98 56 -62',G);rr(50,-92,17,20,5);P(RAME,INK,3);
  // metro pieghevole nella tasca, calcolatrice in vista
  arto('M -52 -124 L -84 -84 L -76 -104',G);calcolatrice(p,-82,-128+p.c*2,-.12,String(Math.round(st.grammi||0)),tasto);el(-70,-102,10,9);P(PELLE2);}
 testa(p,-188);const capelli='M -43 -8 L -45 -36 Q -44 -48 -32 -49 L 34 -53 Q 46 -52 45 -40 L 43 -8 ';
 const matita=s=>{g.save();g.translate(s*46,-8);g.rotate(s*.5);rr(-4.5,-34,9,46,2);P(POL,INK,3.5);pa('M -4.5 12 L 0 23 L 4.5 12 Z');P(CREMA,INK,3);rr(-4.5,-40,9,9,2);P('#E98C7A',INK,3);g.restore()};
 if(front){orecchie(45,6,8,11);rr(-42,-40,84,86,14);P(p.pelle,INK,5);pa(capelli+'L 38 -22 L -22 -24 L -34 -12 Z');P(C,INK,4.5);pa('M -22 -45 L -20 -28');P(null,'#75604F',3.5);guance(30,24,'#EE9478',6,4);
  occhi(p,{d:19,y:4,r:15,q:4,pr:5});pa('M -4 2 L 4 2');P(null,INK,4);sopracciglia(p,{a:7,b:33,y:-16,col:C,w:6});naso('M -3 13 L -6 25 L 6 25');bocca(p,{y:36,w:9});matita(1);
 }else{orecchie(45,6,8,11);rr(-13,30,26,24,3);P(PELLE2,INK,4);rr(-42,-44,84,84,14);P(PELLE2,INK,5);pa(capelli+'L 42 20 L 28 30 L -28 30 L -42 20 Z');P(C,INK,4.5);pa('M 22 -50 L 20 -14');P(null,'#75604F',3.5);pa('M -28 18 L 28 18');P(null,'#75604F',3);pa('M -44 2 L -38 2');P(null,INK,4);rr(-26,44,52,12,3);P('#FFFDF5',INK,3.5);matita(-1)}
 starnuto(p,10,-62);chiudi(p)}

/* ---------- 5. Berta: la capra. Le orecchie dicono quanto hai fatto rumore ---------- */
function berta(st,quale,x0){const p=posa(st,x0,{bob:6,dondolo:.035}),{g,front}=p,F='#F2EADB',F2='#CFC2AC',Z='#5A4A44',mano={pelle:Z,mano:13};
 pa('M -56 30 Q -74 -84 -48 -124 L -38 -134 L -26 -134 L -14 -146 L 0 -140 L 14 -146 L 26 -134 L 38 -134 L 48 -124 Q 74 -84 56 30 Z');P(F,INK,5);
 for(const[x,y]of[[-46,-84],[44,-92],[-50,-34],[50,-30],[-22,-112],[20,-106]]){pa(`M ${x-6} ${y} Q ${x} ${y+8} ${x+6} ${y}`);P(null,F2,3.5)}
 if(front){grembiule(MAT);rr(-17,-46,34,24,4);P(CREMA,INK,3);lati(s=>braccioFianco(s,F,mano));
 }else{fiocco(58,-52,MAT);g.save();g.translate(0,-64);g.rotate(p.sing?Math.sin(p.b*TAU)*.35:p.fase==='sente'?0:.1);pa('M -9 4 L -19 -12 L -13 -16 L -19 -32 L -9 -32 L -2 -50 L 6 -34 L 17 -36 L 13 -18 L 20 -12 L 9 4 Z');P('#FFFDF5',INK,4.5);pa('M -4 -10 L -2 -28');P(null,F2,3);pa('M 6 -8 L 6 -20');P(null,F2,3);g.restore();bracciaDietro(p,F)}
 testa(p,-184);const su=p.preso?1:Math.max(st.rumore||0,p.fase==='sente'||p.fase==='guarda'?.85:0),tr=su>.6&&!D.calm?Math.sin(D.T*40)*.05*su:0;
 const corna=()=>lati(s=>{pa(`M ${s*10} -34 Q ${s*12} -74 ${s*44} -82 Q ${s*34} -62 ${s*29} -30 Z`);P('#B59A78',INK,4.5);for(const k of[0,1]){pa(`M ${s*(13+k*5)} ${-48-k*13} L ${s*(27+k*3)} ${-43-k*13}`);P(null,'#8A7152',3)}});
 const orecchi=()=>lati(s=>{g.save();g.translate(s*36,-14);g.rotate(s*(lerp(.55,-.85,su)+tr+(p.sing?p.c*.06*s:0)));pa(`M 0 -11 Q ${s*30} -22 ${s*56} 2 Q ${s*30} 20 0 11 Z`);P(F,INK,4.5);if(front){pa(`M ${s*8} -3 Q ${s*28} -10 ${s*42} 2 Q ${s*26} 9 ${s*8} 5 Z`);P('#E9A48F',null)}g.restore()});
 if(front){orecchi();corna();
  pa('M -12 52 Q -10 76 2 82 Q 12 72 12 52 Z');P(F,INK,4);pa('M 0 58 L 1 72');P(null,F2,3);
  pa('M -40 -16 Q -34 -44 0 -42 Q 34 -44 40 -16 Q 40 10 26 26 Q 28 56 0 56 Q -28 56 -26 26 Q -40 10 -40 -16 Z');P(p.preso?'#F2B49B':F,INK,5);
  pa('M -25 30 Q 0 14 25 30 Q 27 54 0 54 Q -27 54 -25 30 Z');P('#EBC3AC',null);guance(29,14,'#EBB39B',6,5);
  occhi(p,{d:20,y:-6,r:12.5,bianco:'#FFE9A0',pal:F,pup:(x,y)=>{rr(x-6.5,y-(p.preso?1.8:3.2),13,p.preso?3.6:6.4,2.5);P(INK,null)}});sopracciglia(p,{a:9,b:32,y:-25,col:F2,w:7});
  lati(s=>{pa(`M ${s*5} 29 L ${s*11} 26`);P(null,INK,4)});if(p.preso){el(0,44,13,9);P('#6E1F18',INK,3.5);el(0,49,7,4);P('#E9776B',null)}else{pa('M 0 31 L 0 38');P(null,INK,3);bocca(p,{y:43,w:9});if(!p.happy){const m=p.sus>.3?0:Math.sin(D.T*7)*2;pa(`M 9 43 Q 24 ${40+m} 34 ${48+m}`);P(null,INK,6);P(null,POL,2.6)}}
  pa('M -14 -40 Q -12 -22 0 -24 Q 12 -22 14 -40 Q 6 -50 0 -42 Q -8 -50 -14 -40 Z');P(F,INK,3.5);
 }else{corna();orecchi();el(0,2,42,46);P(F,INK,5);pa('M -14 -38 Q -10 -14 0 -18 Q 10 -14 14 -38');P(null,F2,4);for(const[x,y]of[[-18,8],[16,4],[-2,24]]){pa(`M ${x-6} ${y} Q ${x} ${y+8} ${x+6} ${y}`);P(null,F2,3.5)}
  pa('M -32 36 Q 0 54 32 36');P(null,INK,13);P(null,RAME,6)}
 starnuto(p,26,-58);chiudi(p)}

/* ---------- 6. I consuoceri: larghi al massimo 120, ognuno guarda dalla sua parte ---------- */
function sposi(st,quale,x0){const attivo=quale===st.chi,lui=quale===1;
 // quello che non guarda continua a cucinare, scuotendo appena la testa
 const p=posa(st,x0,{fase:attivo||st.fase==='via'?'':'via',altro:!attivo,bob:lui?3:5,cresce:.05,avanti:.02,dondolo:.02});return(lui?suocero:suocera)(p,st)}
function suocera(p,st){const{g,front}=p,A='#C9748C',A2='#E59BAD',b={x:33,y:-124,gx:58,gy:-94,mx:33,my:-62,a:24,b:16};
 pa('M -52 110 Q -50 -10 -34 -58 Q -46 -100 -32 -128 Q 0 -144 32 -128 Q 46 -100 34 -58 Q 50 -10 52 110 Z');P(A,INK,5);
 if(front){pa('M -20 -136 Q 0 -96 20 -136 Z');P(PELLE2,INK,3.5);for(let i=0;i<7;i++){const a=PI*(.12+i*.127);el(Math.cos(a)*21,-136+Math.sin(a)*19,4);P('#FFFDF5',INK,2.2)}pa('M -34 -58 Q 0 -48 34 -58');P(null,INK,11);P(null,CREMA,5);
  lati(s=>braccioFianco(s,A,{...b,x:31,gx:60,gy:-86,mx:30,my:-52,mano:9}));pa('M -40 -44 Q -30 -62 -20 -44');P(null,INK,3.5);rr(-45,-44,30,21,5);P(POL,INK,4);el(-30,-35,3);P(INK,null);
 }else{pa('M 0 -134 L 0 -66');P(null,INK,3);for(const y of[-120,-104,-88]){el(0,y,3);P(A2,INK,2)}fiocco(33,-58,A2,.72);bracciaDietro(p,A,b)}
 testa(p,-182,.84,-1);if(p.sing&&st.fase!=='via')g.rotate(Math.sin(D.T*5)*.05);const C='#D9A65A';
 const capp=()=>{pa('M -32 -30 Q -32 -66 0 -66 Q 32 -66 32 -30 Z');P(A2,INK,5);pa('M -33 -38 Q 0 -26 33 -38');P(null,INK,11);P(null,'#8E3F57',6);pa('M -64 -22 Q -30 -42 0 -36 Q 40 -42 64 -28 Q 44 -14 0 -20 Q -40 -12 -64 -22 Z');P(A2,INK,4.5);
  const s=front?1:-1;pa(`M ${s*24} -40 Q ${s*26} -78 ${s*50} -84 Q ${s*54} -56 ${s*30} -36 Z`);P('#FFFDF5',INK,3.5);for(let i=0;i<5;i++){const a=i/5*TAU;el(s*22+Math.cos(a)*7,-38+Math.sin(a)*7,5.5);P(CREMA,INK,2.5)}el(s*22,-38,4.5);P(POL,INK,2.5)};
 if(front){el(0,4,46,42);P(C,INK,5);pa('M -37 -14 Q 0 -34 37 -14 Q 42 46 0 48 Q -42 46 -37 -14 Z');P(p.pelle,INK,4);guance(25,20);occhi(p,{d:16,y:3,r:12.5,pal:'#A9C6D6',ciglia:1});sopracciglia(p,{a:6,b:28,y:-14,col:'#9C6F35',w:4.5});naso('M -5 18 Q 0 25 5 18');
  if(p.preso)bocca(p,{y:34,w:9});else{pa(p.happy?'M -10 31 Q 0 43 10 31 Q 0 36 -10 31 Z':'M -8 36 Q 0 28 8 36 Q 0 40 -8 36 Z');P('#C2382F',INK,2.5)}capp();lati(s=>{el(s*41,22,5);P('#FFFDF5',INK,3)});
 }else{el(0,4,45,42);P(C,INK,5);for(const s of[-1,1]){pa(`M ${s*30} -8 Q ${s*26} 16 ${s*8} 22`);P(null,'#A9762F',3.5)}el(0,26,22,17);P(C,INK,4.5);g.beginPath();g.arc(0,26,9,.4,5);P(null,'#A9762F',3.5);capp()}
 starnuto(p,8,-52);chiudi(p)}
function suocero(p,st){const{g,front}=p,A='#4D6076',A2='#3B4C60',b={x:36,y:-126,gx:56,gy:-98,mx:39,my:-62,a:26,b:18};
 pa('M -46 110 Q -54 -60 -42 -130 Q 0 -150 42 -130 Q 54 -60 46 110 Z');P(A,INK,5);
 if(front){pa('M -20 -140 L 0 -64 L 20 -140 Z');P('#FFFDF5',INK,4);lati(s=>{pa(`M ${s*20} -142 L ${s*34} -108 L 0 -60 Z`);P(A2,INK,3.5)});pa('M 0 -60 L 0 40');P(null,INK,4);el(0,-46,3.5);P(POL,INK,2);
  pa('M 0 -128 L -17 -138 L -17 -116 Z');P(MAT,INK,3.5);pa('M 0 -128 L 17 -138 L 17 -116 Z');P(MAT,INK,3.5);el(0,-127,5);P(MAT,INK,3);
  arto('M 36 -122 Q 62 -66 34 -62 L -16 -60',A,26,18);arto('M -36 -122 Q -62 -78 -34 -74 L 12 -78',A,26,18);el(17,-79,9);P(PELLE2);
  for(let i=0;i<5;i++){const a=i/5*TAU;el(27+Math.cos(a)*6.5,-106+Math.sin(a)*6.5,5);P('#FFFDF5',INK,2.4)}el(27,-106,4);P(POL,INK,2.4);
 }else{pa('M 0 -46 L 0 60');P(null,INK,3.5);pa('M -30 -56 L 30 -56');P(null,A2,8);el(-20,-56,3);P(POL,INK,2);el(20,-56,3);P(POL,INK,2);bracciaDietro(p,A,b);rr(-22,-150,44,18,5);P('#FFFDF5',INK,4)}
 testa(p,-190,.84);if(p.sing&&st.fase!=='via')g.rotate(Math.sin(D.T*5)*-.05);const C='#7B6A5E';
 if(front){lati(s=>{el(s*43,-2,14,19);P(C,INK,4.5)});orecchie(46,8,8,11);pa('M -41 -6 Q -40 -52 0 -52 Q 40 -52 41 -6 Q 46 48 0 50 Q -46 48 -41 -6 Z');P(p.pelle,INK,5);pa('M -20 -36 Q -10 -45 2 -45');P(null,'#FFE3C9',5);guance(29,20);occhi(p,{d:17,y:2,r:12});sopracciglia(p,{a:5,b:32,y:-17,col:C,w:10});el(0,19,10,9);P('#EE9478',INK,3.5);bocca(p,{y:37,w:11});
 }else{orecchie(47,6,8,11);el(0,-2,44,48);P(PELLE2,INK,5);pa('M -44 -8 Q -46 42 0 44 Q 46 42 44 -8 Q 34 12 0 12 Q -34 12 -44 -8 Z');P(C,INK,4.5);for(const x of[-24,-8,8,24]){pa(`M ${x} 22 L ${x*.9} 34`);P(null,'#5E5047',3.5)}pa('M -18 -34 Q -6 -42 8 -38');P(null,'#FFE3C9',6);
  for(const x of[-9,0,9]){pa(`M ${x} -48 Q ${x+6} -62 ${x+13+p.c*2} -58`);P(null,INK,3)}}
 starnuto(p,12,-52);chiudi(p)}

/* ---------- 7. Fulvio: muta stagna, maschera e rebreather. Nemmeno una bolla ---------- */
function corrugato(d,a=20,b=12){const g=D.g;pa(d);P(null,INK,a);P(null,'#6F7C88',b);g.save();g.setLineDash([3,6]);P(null,'#3E4954',b);g.restore()}
function fulvio(st,quale,x0){const p=posa(st,x0,{bob:3,dondolo:.02}),{g,front}=p,M='#52657A',M2='#3E4F62',N='#39424C',T=D.T;
 if(front){lati(s=>{rr(s*47-13,-140,26,110,12);P(s<0?'#E8E4DA':'#6E9A5B',INK,4.5)})}
 pa('M -60 30 Q -74 -88 -46 -134 Q 0 -156 46 -134 Q 74 -88 60 30 Z');P(M,INK,5);lati(s=>{pa(`M ${s*62} -40 Q ${s*64} -90 ${s*50} -116 L ${s*40} -106 Q ${s*50} -70 ${s*50} 30 L ${s*60} 30 Z`);P(MAT,null)});pa('M -60 30 Q -74 -88 -46 -134 Q 0 -156 46 -134 Q 74 -88 60 30');P(null,INK,5);
 const col={x:50,a:31,b:22};
 if(front){
  lati(s=>{pa(`M ${s*12} -128 Q ${s*44} -130 ${s*42} -76 Q ${s*36} -54 ${s*14} -66 Z`);P(N,INK,4)});pa('M -60 -42 L 60 -42');P(null,INK,15);P(null,POL,7);rr(-11,-52,22,20,4);P('#DDE3D0',INK,4);
  corrugato('M -30 -112 Q -36 -82 -6 -84');corrugato('M 30 -112 Q 36 -82 6 -84');rr(-13,-95,26,20,6);P('#DDE3D0',INK,4);el(0,-85,5);P(INK,null);
  braccioFianco(-1,M,{...col,pelle:N});const alza=p.happy||p.preso;if(!alza)braccioFianco(1,M,{...col,mano:0});else arto('M 46 -122 Q 112 -76 84 -142',M);
  if(p.happy){ // il segno di OK: tutto bene, quota polenta
   for(const[a,b]of[[88,-191],[101,-184],[109,-172]]){g.lineCap='round';pa(`M 86 -160 L ${a} ${b}`);P(null,INK,14);P(null,'#A3B6C2',7)}g.lineCap='butt';el(84,-154,13);P('#A3B6C2');el(69,-164,9);P(null,INK,13);P(null,'#A3B6C2',6)
  }else if(p.preso){ // torcia puntata in faccia al ladro
   g.globalAlpha=.5;el(84,-160,40+Math.sin(T*9)*2);P('#FFF6CF',null);g.globalAlpha=1;g.lineCap='round';for(let i=0;i<9;i++){const a=i/9*TAU;pa(`M ${84+Math.cos(a)*29} ${-160+Math.sin(a)*29} L ${84+Math.cos(a)*40} ${-160+Math.sin(a)*40}`);P(null,'#D99412',4)}g.lineCap='butt';el(84,-146,13);P(N);el(84,-160,19);P(N,INK,4);el(84,-160,12);P('#FFFDF5',POL,4)
  }else{g.save();g.translate(53,-50);g.rotate(.5);rr(-9,-8,18,34,5);P(POL,INK,4);rr(-12,20,24,13,4);P(N,INK,4);g.restore();el(53,-52,12);P(N)}
  if(!alza){rr(60,-88,23,19,5);P('#DDE3D0',INK,3.5);el(71.5,-78.5,5.5);P('#8FE388',INK,2.5)}
 }else{
  bracciaDietro(p,M,{...col,gx:84});
  lati(s=>{rr(s*45-12,-122,24,100,11);P(s<0?'#6E9A5B':'#E8E4DA',INK,4.5);rr(s*45-7,-24,14,13,3);P('#DDE3D0',INK,3.5);el(s*45,-7,7);P(N,INK,3.5)});
  rr(-34,-136,68,122,15);P(POL,INK,5);rr(-25,-124,50,22,7);P('#D99412',null);txt('CCR',0,-112,17,INK);pa('M -36 -84 L 36 -84');P(null,INK,11);pa('M -36 -40 L 36 -40');P(null,INK,11);rr(-9,-90,18,12,3);P('#DDE3D0',INK,3);rr(-9,-46,18,12,3);P('#DDE3D0',INK,3);
  el(0,-62,9);P(p.sing&&Math.floor(p.b)%2?'#8FE388':'#5E9A58',INK,3.5)}
 testa(p,-188);
 if(!front){corrugato('M -24 56 Q -70 50 -42 2',21,13);corrugato('M 24 56 Q 70 50 42 2',21,13)}
 el(0,0,49,49);P(M2,INK,5);pa('M -30 -30 Q -20 -40 -6 -42');P(null,'#6F859C',5);
 if(front){pa('M -33 -6 Q -30 -26 0 -26 Q 30 -26 33 -6 Q 36 40 0 42 Q -36 40 -33 -6 Z');P(p.pelle,INK,4);pa('M -49 0 L -36 0');P(null,INK,11);pa('M 49 0 L 36 0');P(null,INK,11);
  const vetro=()=>pa('M -38 -16 Q -38 -24 -28 -24 L 28 -24 Q 38 -24 38 -16 L 36 8 Q 34 18 22 18 L 13 18 Q 9 18 7 10 Q 0 2 -7 10 Q -9 18 -13 18 L -22 18 Q -34 18 -36 8 Z');
  vetro();P('#BFE3E6',INK,11);vetro();P('#BFE3E6',POL,4);g.save();vetro();g.clip();
  g.save();g.translate(0,0);occhi(p,{d:18,y:-2,r:10.5,pr:4.6,pal:'#8FC3CF',w:3});sopracciglia(p,{a:5,b:30,y:-15,col:INK,w:5});g.restore();
  // riflesso sul vetro: lampo diagonale e, in basso, il paiolo che sta guardando
  const u=(T*.22)%1,X=-70+u*190;g.globalAlpha=.6;pa(`M ${X} 24 L ${X+24} -30`);P(null,'#fff',9);pa(`M ${X+14} 24 L ${X+38} -30`);P(null,'#fff',3);g.globalAlpha=.85;lati(s=>{el(s*24-p.px,18,11,6);P(POL,RAME,3)});g.globalAlpha=1;g.restore();vetro();P(null,INK,2.5);
  pa('M -8 10 Q 0 30 8 10');P(N,INK,3.5);bocca(p,{y:33,w:8});
 }else{pa('M -48 -4 Q 0 8 48 -4');P(null,INK,15);P(null,N,7);rr(-15,-8,30,20,5);P(N,INK,4);txt('F',0,3,14,CREMA);pa('M 0 -46 L 0 -12');P(null,'#2F3C4B',3.5)}
 starnuto(p,20,-64);chiudi(p)}

/* ---------- 8. La Bisnonna: minuscola. L'ombra no ---------- */
function suprema(st,quale,x0){const g0=D.g;if(st.regola==='specchio')specchio(st,x0,'#EBB48E',()=>{lati(s=>{el(s*13,0,13);P(null,INK,4.5)});pa('M -6 22 Q 0 19 6 22');P(null,INK,3)});
 { // l'ombra sul muro cresce col sospetto
  const o=st.turn>.5?(st.preso?1:.35+st.sus*.65):0;if(o){const k=1+o*.45;g0.save();g0.globalAlpha=.1+.2*o;g0.scale(k,k);g0.translate(0,-22);pa('M -84 60 Q -66 -96 -40 -112 Q -56 -150 -38 -178 Q -18 -206 0 -214 Q 18 -206 38 -178 Q 56 -150 40 -112 Q 66 -96 84 60 Z');P(INK,null);g0.restore()}}
 const p=posa(st,x0,{bob:4,dondolo:.05,cresce:.16,y:-118,z:1.5}),{g,front}=p,S='#40363C',S2='#6A5A62',G='#F4F0E8',Y=-118;
 // il mestolo-scettro batte il tempo
 const colpo=p.sing?Math.abs(Math.cos(p.b*PI))*9:p.preso?16:0;g.save();g.translate(front?-70:-66,-colpo);if(p.preso)g.rotate(Math.sin(D.T*26)*(D.calm?0:.05));tubo('M 0 40 L 0 -168','#D98B4A',13,6);el(0,-184,18,23);P('#D98B4A',INK,4.5);el(0,-182,10,14);P('#B56F35',null);g.restore();
 pa('M -62 34 Q -60 -40 -30 -84 Q 0 -102 30 -84 Q 60 -40 62 34 Z');P(S,INK,5);
 for(let i=-4;i<5;i++){pa(`M ${i*13} 4 L ${i*13.6} 20`);P(null,S2,3.5)}pa('M -60 2 Q 0 14 60 2');P(null,S2,4);
 if(front){pa('M -30 -84 L 0 -30 L 30 -84');P(null,S2,5);el(0,-34,7);P(POL,INK,3.5);
  // medaglie di mestoli
  for(const[x,y,c]of[[25,-44,MAT],[41,-27,'#2F6F73'],[-26,-44,POL]]){pa(`M ${x-6} ${y-9} L ${x+6} ${y-9} L ${x+5} ${y+3} L ${x-5} ${y+3} Z`);P(c,INK,2.8);const z=p.preso?Math.sin(D.T*30+x)*2:0;tubo(`M ${x+z*.3} ${y+4} L ${x+z} ${y+13}`,POL2,7,2.6);el(x+z,y+18,6.5,7.5);P(POL2,INK,3)}
  tubo('M -44 -48 Q -66 -46 -70 -28',S,25,17);el(-70,-30-colpo*.4,10);P(PELLE2);
 }else{pa('M -34 -74 Q 0 -44 34 -74');P(null,S2,4);pa('M -44 -46 Q 0 -8 44 -46');P(null,S2,4);tubo('M -42 -50 Q -66 -50 -66 -28',S,25,17);el(-66,-30-colpo*.4,10);P(PELLE2);if(p.fase!=='ripensa')tubo(`M 42 -50 Q 64 -40 50 ${-18+p.c*5}`,S,25,17)}
 testa(p,Y,.94);
 const mestolini=()=>lati(s=>{tubo(`M ${s*-8} -42 L ${s*24} -74`,'#D98B4A',9,3.6);el(s*28,-78,8,9,s*.7);P('#D98B4A',INK,3.5)});
 if(front){mestolini();el(0,-46,18,15);P(G,INK,4.5);el(0,0,47,42);P(G,INK,5);if(p.preso)lati(s=>{for(const k of[0,1,2]){pa(`M ${s*44} ${-16+k*13} L ${s*62} ${-26+k*16}`);P(null,INK,8);P(null,G,3)}});orecchie(44,8,8,12);
  pa('M -40 -4 Q -28 -28 0 -28 Q 28 -28 40 -4 Q 44 42 0 46 Q -44 42 -40 -4 Z');P(p.preso?ROSSORE:'#EBB48E',INK,4);pa('M -40 -4 Q -16 -10 0 -30 Q 16 -10 40 -4');P(null,INK,4);
  lati(s=>{pa(`M ${s*32} 25 Q ${s*26} 29 ${s*23} 36`);P(null,'#C98560',3)});
  occhi(p,{d:22,y:4,r:20.5,pr:8,pal:'#EBB48E',w:5.5,ciglia:0});pa('M -2 2 L 2 2');P(null,INK,5);lati(s=>{g.globalAlpha=.9;pa(`M ${s*22-12} 0 Q ${s*22-10} -9 ${s*22-3} -11`);P(null,'#fff',4);g.globalAlpha=1});sopracciglia(p,{a:7,b:38,y:-22,col:'#CFC8BC',w:8});naso('M -5 20 Q 0 31 5 20');
  if(p.preso){el(0,37,13,7);P('#6E1F18',INK,3.5);rr(2,31,6,6,1.5);P('#fff',null)}else bocca(p,{y:37,w:8});
 }else{orecchie(45,6,8,12);el(0,0,46,42);P(G,INK,5);for(const s of[-1,1]){pa(`M ${s*30} 20 Q ${s*14} -8 ${s*6} -30`);P(null,'#C9C2B5',3.5)}pa('M -46 2 Q -50 6 -46 10');P(null,INK,4);mestolini();el(0,-34,20,17);P(G,INK,4.5);g.beginPath();g.arc(0,-34,9,.4,5);P(null,'#C9C2B5',3.5)}
 starnuto(p,20,-84);g.scale(1/.94,1/.94);g.translate(0,-Y);gratta(p,S,{x:34,y:-62,gx:92,gy:-84,mx:28,my:-128,a:25,b:17});chiudi(p)}

return{ida,pina,gino,geometra,berta,sposi,fulvio,suprema};
})();
