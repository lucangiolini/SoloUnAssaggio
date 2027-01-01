/* Solo un assaggio — un ambiente per ogni casa. Ogni funzione riempie tutto il fondo (anche oltre i bordi: x da -300 a 690, y da -300 a 1100).
   Ogni casa = xxxF (parte ferma, disegnata una volta su un canvas fuori schermo) + xxxV (poche cose vive, a ogni fotogramma). */
const Ambienti = (() => {
const{INK,POL,POL2,MAT,RAME,CREMA,TAU,cl,lerp,R,P,el,rr,pa,txt,txtO,wrap,FIG}=D;
const PET='#2F6F73',LEG='#D98B4A';

/* ---------- memoria degli sfondi ---------- */
const tele=new Map(),MAXPX=14e6; // pixel totali tenuti da parte
const svuota=()=>tele.clear();
if(typeof document!=='undefined')document.addEventListener('visibilitychange',()=>{if(!document.hidden)svuota()}); // iOS può buttare i canvas mentre l'app è sullo sfondo
if(typeof document!=='undefined'&&document.fonts){document.fonts.load('20px Capra').then(svuota,()=>{});if(document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',svuota)}
function tela(nome,disegno){const g=D.g,m=g.getTransform(),s=m.a,W=g.canvas.width,H=g.canvas.height;
 if(m.b||m.c||!(s>0)||m.d!==s)return disegno();
 const k=nome+'|'+s+'|'+W+'|'+H,vx=Math.max(-300,-m.e/s),vy=Math.max(-300,-m.f/s),vX=Math.min(690,(W-m.e)/s),vY=Math.min(1100,(H-m.f)/s);if(vX<=vx||vY<=vy)return;
 let t=tele.get(k);
 if(!t||t.x>vx+.01||t.y>vy+.01||t.X<vX-.01||t.Y<vY-.01){ // 16 unità di margine: serve quando la scena trema
  const x=Math.max(-300,vx-16),y=Math.max(-300,vy-16),X=Math.min(690,vX+16),Y=Math.min(1100,vY+16),c=document.createElement('canvas');c.width=Math.ceil((X-x)*s);c.height=Math.ceil((Y-y)*s);
  const o=c.getContext('2d');if(!o)return disegno();o.setTransform(s,0,0,s,-x*s,-y*s);o.lineJoin='round';D.g=o;try{disegno()}finally{D.g=g}
  tele.delete(k);t={c,x,y,X,Y};let n=c.width*c.height;for(const v of tele.values())n+=v.c.width*v.c.height;for(const[q,v]of tele){if(n<=MAXPX)break;n-=v.c.width*v.c.height;tele.delete(q)}tele.set(k,t)}
 g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(t.c,Math.round(m.e+t.x*s),Math.round(m.f+t.y*s));g.restore()}

/* ---------- attrezzi ---------- */
const tinta=(c,y=-300,h=1400)=>{D.g.fillStyle=c;D.g.fillRect(-300,y,990,h)};
const righe=(c,passo,l,y,h,x0=-300)=>{D.g.fillStyle=c;for(let x=x0;x<700;x+=passo)D.g.fillRect(x,y,l,h)};
const piano=(top,sotto,riga,passo=44)=>{tinta(sotto,322,500);if(riga)righe(riga,passo,4,334,500,-290);tinta(top,318,16);tinta(INK,315,4);tinta(INK,333,4)};
const tavole=(c,riga,h=34)=>{tinta(c,-300,640);const g=D.g;for(let y=-296,i=0;y<320;y+=h,i++){g.fillStyle=riga;g.fillRect(-300,y,990,3);for(let x=-300+(i*137)%190;x<700;x+=190)g.fillRect(x,y,3,h)}};
const davanzale=(c=LEG,x=10,w=142)=>{rr(x,256,w,14,5);P(c)};
const dondola=(a,v,f=0)=>D.calm?0:Math.sin(D.T*v+f)*a;
const mira=(st,x,y,n)=>{const t=st&&st.tip||{x:195,y:640},a=Math.atan2(t.y-y,t.x-x);return[Math.cos(a)*n,Math.sin(a)*n]};
function monti(c1,c2,neve){pa('M 10 232 L 52 168 L 78 206 L 104 176 L 160 244 L 160 270 L 10 270 Z');P(c1,INK,3);pa('M 52 168 L 41 186 L 49 183 L 55 190 L 63 184 Z');P(neve,null);pa('M 104 176 L 96 187 L 104 190 L 113 186 Z');P(neve,null);pa('M 0 252 Q 60 226 150 248 L 150 270 L 0 270 Z');P(c2,INK,3)}

/* ---------- 1. Nonna Ida ---------- */
function idaF(){const g=D.g; g.fillStyle='#F4DDA8';g.fillRect(-300,-300,990,1400);
 g.fillStyle='#EFD08F';for(let x=-280;x<700;x+=56)g.fillRect(x,-300,26,640);
 g.fillStyle='#A9562F';g.fillRect(-300,322,990,500);g.fillStyle='#93451F';for(let x=-290;x<700;x+=44)g.fillRect(x,334,4,500);
 g.fillStyle='#D98B4A';g.fillRect(-300,318,990,16);g.fillStyle=INK;g.fillRect(-300,315,990,4);g.fillRect(-300,333,990,4);
 // finestra
 rr(22,120,118,138,10);P('#8FC3CF',INK,5);g.save();rr(22,120,118,138,10);g.clip();
 el(112,150,13);P('#FFF3D6',null);pa('M 10 232 L 52 164 L 78 204 L 104 172 L 160 244 L 160 270 L 10 270 Z');P('#4E7C8C',INK,3);
 pa('M 52 164 L 40 184 L 49 181 L 55 189 L 64 183 Z');P('#FFF9EA',null);pa('M 104 172 L 95 184 L 104 188 L 114 184 Z');P('#FFF9EA',null);
 pa('M 0 250 Q 60 222 150 246 L 150 270 L 0 270 Z');P('#6E9A5B',INK,3);g.restore();
 g.fillStyle=INK;g.fillRect(79,122,4,134);rr(22,120,118,138,10);P(null,INK,5);
 pa('M 16 112 Q 36 168 18 210 L 18 112 Z');P(MAT,INK,3.5);pa('M 146 112 Q 126 168 144 210 L 144 112 Z');P(MAT,INK,3.5);rr(8,106,146,12,6);P('#D98B4A');
 rr(10,256,142,14,5);P('#D98B4A');
 // mensola
 rr(296,150,110,11,4);P('#D98B4A');rr(312,112,28,38,5);P('#DDE3D0');rr(310,104,32,12,4);P(MAT);el(366,136,20,14);P('#FFD766');pa('M 366 136 L 386 128 L 386 142 Z');P('#FFF3D6',INK,3);
}
function idaV(){const g=D.g;for(const[x,r,f]of[[322,15,0],[360,19,1.3]]){g.save();g.translate(x,161);g.rotate(dondola(.045,1.5,f));g.beginPath();g.moveTo(0,0);g.lineTo(0,25);P(null,INK,4);el(0,25+r,r);P(RAME);el(-r*.3,25+r*.7,r*.28);P('#EBA56B',null);g.restore()}}

/* ---------- 2. Zia Pina: un centrino su ogni cosa, e uno in cornice ---------- */
function centrino(x,y,r,k=1){const g=D.g,n=12;g.save();g.translate(x,y);g.scale(1,k);for(let i=0;i<n;i++){const a=i/n*TAU;el(Math.cos(a)*r*.84,Math.sin(a)*r*.84,r*.25);P('#FFFDF5',INK,2.6)}el(0,0,r*.84);P('#FFFDF5',null);for(let i=0;i<n;i++){const a=i/n*TAU;el(Math.cos(a)*r*.84,Math.sin(a)*r*.84,r*.1);P('#DDAFA6',null)}for(let i=0;i<8;i++){const a=i/8*TAU+.2;el(Math.cos(a)*r*.46,Math.sin(a)*r*.46,r*.17,r*.09,a);P('#DDAFA6',null)}el(0,0,r*.15);P('#DDAFA6',null);g.restore()}
function pizzo(x,y,w,n,h=12){const g=D.g,s=w/n;g.beginPath();g.moveTo(x,y);g.lineTo(x+w,y);for(let i=n;i>0;i--)g.quadraticCurveTo(x+s*(i-.5),y+h*2,x+s*(i-1),y);g.closePath();P('#FFFDF5',INK,3);for(let i=0;i<n;i++){el(x+s*(i+.5),y+h*.45,1.9);P('#DDAFA6',null)}}
function pinaF(){const g=D.g;tinta('#F3D0C4');righe('#EFC6B9',84,42,-300,640);
 for(let r=0,y=-286;y<310;y+=46,r++)for(let x=-280+(r%2)*42;x<700;x+=84){if(y>-10&&y<95)continue;el(x+21,y,2.6);P('#D99A8C',null);for(const s of[-1,1]){el(x+21+s*5,y+2,3.2,1.8,s*.5);P('#E3ADA0',null)}}
 piano('#B9745A','#8F5B66','#7C4B57',74);
 for(let i=-4;i<9;i++)pizzo(-4+i*78+4,335,70,5,11);
 // il centrino in cornice
 rr(28,112,108,92,6);P('#C98A3A',INK,5);rr(39,123,86,70,3);P('#7FA59B',INK,3);centrino(82,158,29);
 // mensola del gatto
 davanzale('#B9745A');pizzo(16,270,130,9,9);
 // mensola con la radio
 rr(304,258,110,12,4);P('#B9745A');pizzo(310,270,100,7,9);
 rr(312,200,72,57,9);P('#5E8F86',INK,4.5);el(333,230,14);P('#F7E3BF',INK,3);for(const a of[-6,0,6]){g.beginPath();g.moveTo(324,230+a);g.lineTo(342,230+a);P(null,INK,2)}rr(353,212,24,14,3);P('#FFE7A0',INK,3);el(359,240,4);P(CREMA,INK,2.5);el(372,240,4);P(CREMA,INK,2.5);
 pa('M 318 198 L 378 198 Q 374 220 364 208 Q 356 222 348 208 Q 340 222 332 208 Q 322 220 318 198 Z');P('#FFFDF5',INK,3);
 // vasetto col centrino sopra la radio
 pa('M 338 197 Q 330 184 342 174 L 356 174 Q 368 184 360 197 Z');P('#D9694F',INK,3.5)}
function pinaV(){const g=D.g;g.save();g.translate(349,174);g.rotate(dondola(.06,1.3));pa('M 0 0 Q -2 -14 0 -22');P(null,INK,5);pa('M 0 0 Q -2 -14 0 -22');P(null,'#6E9A5B',2.4);centrino(0,-31,13);g.restore();
 const u=D.calm?.5:.5+.5*Math.sin(D.T*.5);g.beginPath();g.moveTo(357+u*16,214);g.lineTo(357+u*16,224);P(null,MAT,2.6)}

/* ---------- 3. Gino: tutti i sentieri portano al paiolo ---------- */
function gattoMensola(c){davanzale(c);pa('M 24 270 L 24 290 L 40 270 Z');P(c,INK,3.5);pa('M 138 270 L 138 290 L 122 270 Z');P(c,INK,3.5)}
function ginoF(){const g=D.g;tavole('#E6BE86','#D3A569',38);for(const[x,y]of[[20,112],[176,60],[250,290],[360,106],[150,240],[-90,140],[480,210],[580,90]]){el(x,y,6,3.4);P('#CC9C60',null)}
 piano('#C77F45','#8C5632','#774526',52);
 // legna sotto il piano
 for(const[x,y,r]of[[326,392,17],[360,394,18],[394,392,17],[343,363,17],[378,362,17],[428,393,18],[412,363,16],[-10,393,18],[24,393,16],[8,364,16],[-44,393,17],[-28,364,16]]){el(x,y,r);P('#C98A4E',INK,4);el(x,y,r*.68);P('#F0CD92',null);el(x-1,y,r*.38);P(null,'#C98A4E',2.5)}
 // sci incrociati
 for(const s of[-1,1]){g.save();g.translate(342,214);g.rotate(s*.36);rr(-7,-88,14,178,7);P(s<0?MAT:PET,INK,4);g.fillStyle=CREMA;g.fillRect(-5,-58,10,7);g.fillRect(-5,-46,10,4);g.restore()}
 // carta dei sentieri
 pa('M 300 184 L 321 178 L 342 184 L 363 178 L 384 184 L 384 268 L 363 262 L 342 268 L 321 262 L 300 268 Z');P('#F6EBC8',INK,4);
 g.save();pa('M 300 184 L 321 178 L 342 184 L 363 178 L 384 184 L 384 268 L 363 262 L 342 268 L 321 262 L 300 268 Z');g.clip();
 pa('M 296 214 Q 320 188 340 208 Q 362 190 388 210 L 388 170 L 296 170 Z');P('#BBD3A0',null);pa('M 296 274 L 296 246 Q 316 250 322 274 Z');P('#9CC7CE',null);
 for(const x of[321,342,363]){g.beginPath();g.moveTo(x,176);g.lineTo(x,272);P(null,'#DCCB9C',2)}
 g.setLineDash([6,4]);for(const d of['M 306 196 Q 330 200 338 222','M 378 194 Q 352 202 346 222','M 306 240 Q 322 232 332 231','M 380 256 Q 372 236 354 231','M 330 262 Q 346 252 343 240']){pa(d);P(null,MAT,3)}g.setLineDash([]);g.restore();
 pa('M 331 227 Q 332 242 343 242 Q 354 242 355 227 Z');P(RAME,INK,3);el(343,227,13,4);P(POL,INK,2.6);
 for(const[x,y]of[[300,184],[384,184]]){el(x+(x<340?5:-5),y+3,3);P(MAT,INK,2)}
 gattoMensola('#C77F45')}
function ginoV(){const g=D.g;g.save();g.translate(80,270);g.rotate(dondola(.07,1.4));pa('M 0 0 L 0 8');P(null,INK,4);pa('M -10 14 Q 0 2 10 14 Z');P('#8E4A22',INK,3);rr(-10,14,20,22,4);P('#FFE9A8',INK,3);const f=dondola(1.2,9);pa(`M 0 ${20-f} Q 6 27 0 33 Q -6 27 0 ${20-f} Z`);P('#F08A2C',null);rr(-12,35,24,6,3);P('#8E4A22',INK,3);g.restore()}

/* ---------- 4. Il Geometra: quotato anche il gatto ---------- */
function quota(x1,x2,y,s,sfondo){const g=D.g;g.beginPath();g.moveTo(x1,y);g.lineTo(x2,y);for(const x of[x1,x2]){g.moveTo(x,y-6);g.lineTo(x,y+6);g.moveTo(x-4,y+4);g.lineTo(x+4,y-4)}P(null,MAT,2.4);g.font='800 13px '+FIG;const w=g.measureText(s).width+8,x=(x1+x2)/2;g.fillStyle=sfondo;g.fillRect(x-w/2,y-7,w,14);txt(s,x,y+1,'800 13',MAT,'center',FIG)}
function geometraF(){const g=D.g;tinta('#DDE9E4');g.fillStyle='#CFDFD9';for(let x=-298;x<700;x+=28)g.fillRect(x,-300,2,620);for(let y=-294;y<320;y+=28)g.fillRect(-300,y,990,2);
 // pensili
 tinta('#F7EFDC',-300,392);g.fillStyle='#E4D9BE';for(let x=-265;x<700;x+=130)g.fillRect(x-65,-300,3,388);tinta(INK,90,4);tinta('#E4D9BE',82,8);
 piano('#F7EFDC','#7FA59B',null);for(let x=-262;x<700;x+=92){rr(x,346,84,400,3);P('#8DB3A9','#5F877D',3);rr(x+26,356,32,6,3);P(CREMA,INK,2.5)}
 // planimetria della cucina
 g.save();g.translate(81,152);g.rotate(0);rr(-59,-44,118,84,3);P('#3F7C93',INK,4.5);g.strokeStyle='#E9F4F2';g.lineWidth=4;g.strokeRect(-47,-32,70,60);g.fillStyle='#3F7C93';g.fillRect(-20,24,20,8);g.lineWidth=2;g.beginPath();g.arc(-20,28,20,-Math.PI/2,0);g.lineTo(-20,28);g.stroke();g.strokeRect(-47,-32,70,14);el(-12,-25,5);P(null,'#E9F4F2',2);el(0,-2,7);P(null,'#E9F4F2',2);g.beginPath();g.moveTo(33,-32);g.lineTo(33,28);g.moveTo(28,-32);g.lineTo(38,-32);g.moveTo(28,28);g.lineTo(38,28);g.stroke();
 g.save();g.translate(45,-2);g.rotate(-Math.PI/2);txt('3,20',0,1,'700 13','#E9F4F2','center',FIG);g.restore();g.restore();
 for(const[x,y]of[[27,113],[135,113]]){el(x,y,3.4);P(MAT,INK,2.4)}
 davanzale('#F7EFDC');quota(10,98,296,'46 cm','#DDE9E4');g.beginPath();g.moveTo(10,274);g.lineTo(10,290);g.moveTo(98,284);g.lineTo(98,290);P(null,MAT,1.8);
 // progetto della fetta
 rr(302,150,82,96,3);P('#FFFDF5',INK,4.5);g.beginPath();g.moveTo(343,190);g.arc(343,190,25,-.25,Math.PI*1.72);g.closePath();P(POL,INK,3);g.save();g.translate(5,-4);g.beginPath();g.moveTo(343,190);g.arc(343,190,25,Math.PI*1.74,TAU-.27);g.closePath();P(POL2,INK,3);g.restore();g.setLineDash([4,3]);g.beginPath();g.moveTo(310,190);g.lineTo(376,190);g.moveTo(343,158);g.lineTo(343,222);P(null,MAT,2);g.setLineDash([]);txt('sc. 1:1',343,233,'800 13',INK,'center',FIG);
 // barattoli in ordine di altezza
 rr(300,306,120,10,2);P('#F7EFDC',INK,4);[[306,18],[328,26],[350,34],[372,42]].forEach(([x,h],i)=>{rr(x,305-h,18,h,3);P(['#E9B44C','#D9694F','#8C6BA0','#5E8F86'][i],INK,3.4);rr(x+1,301-h,16,6,2);P(CREMA,INK,2.6)})}
function geometraV(st){const g=D.g;rr(319,138,48,11,2);P(POL,INK,3);rr(331,140,24,7,3.5);P('#C9F08A',INK,2);const a=st&&st.gatto||0,b=dondola(3.2,.9)+(D.calm?0:a*4);el(343+cl(b,-7,7),143.5,3.4,2.3);P('#FFFDF5',INK,1.6)}

/* ---------- 5. Berta: la mucca guarda il cucchiaio ---------- */
function paglia(x,y,w,n){const g=D.g;g.lineCap='round';g.beginPath();for(let i=0;i<n;i++){const a=x+w*((i*.618)%1),b=((i*37)%20)-10;g.moveTo(a,y);g.lineTo(a+b,y-5-(i*13)%11)}P(null,'#C98F2B',3);g.lineCap='butt'}
function balla(x,y,w,h){const g=D.g;rr(x,y,w,h,7);P('#EFC258',INK,4.5);g.save();rr(x+2,y+2,w-4,h-4,6);g.clip();g.lineCap='round';g.beginPath();for(let i=0;i<w*h/110;i++){const a=x+w*((i*.618)%1),b=y+h*((i*.37+.1)%1);g.moveTo(a,b);g.lineTo(a+9,b+((i*7)%7)-3)}P(null,'#D69D34',2.6);g.lineCap='butt';g.restore();for(const k of[.24,.76]){g.beginPath();g.moveTo(x+w*k,y);g.lineTo(x+w*k,y+h);P(null,MAT,3.5)}}
function bertaF(){const g=D.g;tinta('#DDB98C',-300,640);righe('#CFA676',48,4,-300,640,-292);for(const[x,y]of[[16,104],[172,300],[262,104],[118,222],[-60,200],[470,140],[560,260]]){el(x,y,3.6,6.5);P('#C4986A',null)}
 piano('#A9713F','#845231','#6F4226',62);
 // cartello
 pa('M 46 126 L 81 106 L 116 126');P(null,INK,3.5);el(81,106,4);P(MAT,INK,3);
 rr(22,125,118,74,5);P(CREMA,INK,4.5);txt('GIORNI SENZA',81,141,'800 13',INK,'center',FIG);txt('FURTI',81,156,'800 13',INK,'center',FIG);rr(64,166,34,26,4);P(INK,null);txt('0',81,180,20,POL2);
 // ripiano di fieno del gatto
 balla(4,256,146,58);
 // finestrone della mucca
 rr(300,186,140,130,5);P('#5B3A2C',INK,5);
 // fieno a terra
 for(const[x,w]of[[-300,290],[312,100],[430,260]]){pa(`M ${x} 420 Q ${x+w*.2} 376 ${x+w*.5} 382 Q ${x+w*.8} 372 ${x+w} 420 Z`);P('#EFC258',INK,4);paglia(x+w*.15,396,w*.7,Math.round(w/9))}
 paglia(6,256,20,4);paglia(106,256,40,9)}
function bertaV(st){const g=D.g,T=D.T,[dx,dy]=mira(st,354,232,3.6),bl=!D.calm&&T%4.3<.13,m=D.calm?0:Math.sin(T*3.2)*2.6,or=dondola(.16,1.1);
 g.save();rr(302,188,136,126,4);g.clip();
 pa('M 316 330 Q 306 262 352 250 Q 404 258 400 330 Z');P('#FFF6E4',INK,4.5);
 for(const s of[-1,1]){g.save();g.translate(354+s*27,214);g.rotate(s*(.25+or*(s>0?1:.3)));el(s*13,0,15,8);P('#8A5A3C',INK,4);g.restore();pa(`M ${354+s*17} 204 Q ${354+s*25} 198 ${354+s*23} 189`);P(null,INK,11);pa(`M ${354+s*17} 204 Q ${354+s*25} 198 ${354+s*23} 189`);P(null,'#F0DFB8',4.5)}
 pa('M 326 214 Q 328 196 354 196 Q 380 196 382 214 Q 384 244 374 262 L 334 262 Q 324 244 326 214 Z');P('#FFF6E4',INK,4.5);
 pa('M 357 198 Q 380 198 380 216 Q 381 234 374 241 Q 360 240 357 222 Z');P('#8A5A3C',null);
 for(const s of[-1,1]){const x=354+s*13;if(bl){g.beginPath();g.moveTo(x-7,225);g.lineTo(x+7,225);P(null,INK,3.5)}else{el(x,224,7.6);P('#fff',INK,3);el(x+dx,224+dy,3.7);P(INK,null)}}
 el(354+m,263,27,17);P('#F0A899',INK,4.5);el(345+m,258,3.2,4.4);P(INK,null);el(363+m,258,3.2,4.4);P(INK,null);pa(`M ${343+m} 271 Q ${354+m*2} ${275+Math.abs(m)} ${365+m} 270`);P(null,INK,3);
 g.restore();
 pa(`M ${372+m} 270 L ${388+m*2} 277`);P(null,INK,6);pa(`M ${372+m} 270 L ${388+m*2} 277`);P(null,'#EFC258',2.8);
 rr(296,290,150,25,3);P('#B98250',INK,4.5);el(310,302,2.6);P(INK,null);el(376,302,2.6);P(INK,null)}

/* ---------- 6. I consuoceri: anche gli sposini guardano altrove ---------- */
function festone(x,y,w,cal){const cols=[MAT,CREMA,PET,POL2],n=6;const g=D.g;pa(`M ${x} ${y} Q ${x+w/2} ${y+cal*2} ${x+w} ${y}`);P(null,INK,3.5);for(let i=0;i<n;i++){const u=(i+.5)/n,X=x+w*u,Y=y+cal*4*u*(1-u);g.beginPath();g.moveTo(X-9,Y-1);g.lineTo(X+9,Y-1);g.lineTo(X,Y+18);g.closePath();P(cols[(i+(x>100?2:0))%4],INK,3)}}
function sposiF(){const g=D.g;tinta('#F6E3D3');righe('#F1D8C6',98,49,-300,640,-251);
 // boiserie
 for(let x=-287;x<700;x+=98){rr(x,176,72,122,4);P(null,'#E3BFA9',3.5)}
 piano('#FFF9EA','#D99C8B',null);for(let i=-7;i<16;i++){const x=i*48-4;pa(`M ${x} 336 Q ${x+24} 372 ${x+48} 336 Z`);P('#FFF3E6',INK,3.5);el(x,339,5);P(MAT,INK,2.6)}
 for(let x=-304;x<640;x+=134)festone(x-3,98,134,13);for(let x=-307;x<700;x+=134){el(x,98,6.5);P(POL,INK,3)}
 davanzale('#FFF9EA',6,104);for(let i=0;i<4;i++){pa(`M ${10+i*24} 271 Q ${22+i*24} 290 ${34+i*24} 271 Z`);P('#EFA99A',INK,3)}
 // torta
 rr(333,301,64,14,4);P('#C9D5D1',INK,4);rr(338,272,54,29,5);P('#FFF9EA',INK,4);rr(345,246,40,26,5);P('#FFF9EA',INK,4);rr(352,224,26,22,5);P('#FFF9EA',INK,4);
 for(const[x,y,w,n]of[[338,273,54,4],[345,247,40,3],[352,225,26,2]])for(let i=0;i<n;i++){el(x+w/n*(i+.5),y+4,w/n*.4,5);P('#EFA99A',null)}
 // gli sposini, uno di qua e una di là
 pa('M 350 224 Q 349 204 356 203 Q 364 204 364 224 Z');P('#3E4A50',INK,3);el(355,194,7.5);P('#F6C29B',INK,3);pa('M 348 191 Q 355 181 362.5 191 Z');P('#6B3E26',INK,2.5);el(350.6,195,1.5);P(INK,null);
 pa('M 364 224 Q 366 204 374 203 Q 382 205 385 224 Z');P('#FFFDF5',INK,3);pa('M 373 185 Q 360 188 363 214 L 374 208 Z');P('#FFFDF5',INK,2.5);el(375,194,7.5);P('#F6C29B',INK,3);pa('M 367 192 Q 374 181 382 190 Z');P(POL,INK,2.5);el(379.4,195,1.5);P(INK,null)}
function sposiV(){const g=D.g;for(const[x,y,c,f]of[[190,218,MAT,0],[206,236,POL,1.7]]){const d=dondola(3,1,f);pa(`M ${x+d} ${y} Q ${x-4} ${y+40} 198 316`);P(null,INK,2.5);el(x+d,y-4,13,16);P(c,INK,3.8);pa(`M ${x+d-4} ${y+15} L ${x+d+4} ${y+15} L ${x+d} ${y+10} Z`);P(c,INK,2.6);el(x+d-4,y-10,2.6,4,.4);P('rgba(255,255,255,.65)',null)}}

/* ---------- 7. Fulvio: milleseicento metri sopra il mare ---------- */
function bombola(x,y,w,h,c){const g=D.g;rr(x+w/2-5,y-13,10,14,2);P('#8C979B',INK,3.5);rr(x+w/2-3,y-19,17,8,3);P('#3E4A50',INK,3);pa(`M ${x} ${y+h} L ${x} ${y+13} Q ${x} ${y} ${x+w/2} ${y} Q ${x+w} ${y} ${x+w} ${y+13} L ${x+w} ${y+h} Z`);P(c,INK,4);rr(x+4,y+15,4,h-30,2);P('rgba(255,255,255,.55)',null);rr(x-1,y+h-11,w+2,12,3);P('#3E4A50',INK,3.5)}
function pesce(x,y,k,c,c2){const g=D.g;g.save();g.translate(x,y);g.scale(k,Math.abs(k));pa('M 13 0 L 25 -9 L 22 0 L 25 9 Z');P(c2,INK,3);el(0,0,16,10);P(c,INK,3.4);pa('M -3 -9 Q 3 0 -3 9');P(null,c2,3);el(-9,-2,2.3);P(INK,null);g.restore()}
function fulvioF(){const g=D.g;tinta('#CFE4DE',-300,640);righe('#C0D9D2',40,4,-300,640,-290);
 piano('#C98A4E','#47777C','#3B676C',56);
 // oblò sulle montagne
 el(81,186,62);P('#C98A4E',INK,5);g.save();el(81,186,48);P('#9FD0D8',INK,4);el(81,186,46);g.clip();g.translate(0,6);monti('#5B8795','#3F7C93','#FFF9EA');g.restore();el(81,186,48);P(null,INK,4);
 for(let i=0;i<8;i++){const a=i/8*TAU+.39;el(81+Math.cos(a)*55,186+Math.sin(a)*55,2.8);P(INK,null)}
 davanzale('#C98A4E');
 rr(8,283,112,28,4);P(CREMA,INK,4);txt('Profondità: 0 m',64,298,'800 13',INK,'center',FIG);
 // muta appesa, in posa
 g.beginPath();g.moveTo(326,192);g.quadraticCurveTo(326,186,331,187);P(null,INK,3.5);
 pa('M 318 196 L 334 196 Q 344 198 347 210 L 352 246 L 343 249 L 338 224 L 337 262 L 338 308 L 328 308 L 326 270 L 324 308 L 314 308 L 315 262 L 314 224 L 309 249 L 300 246 L 305 210 Q 308 198 318 196 Z');P('#3E4A50',INK,4);pa('M 307 212 L 304 236');P(null,POL,3.4);pa('M 345 212 L 348 236');P(null,POL,3.4);pa('M 326 200 L 326 246');P(null,'#8C979B',2.6);
 // bombole
 bombola(354,224,21,91,'#C9D5D1');bombola(379,214,22,101,POL)}
function fulvioV(){const g=D.g;for(const[x,l,c,c2,k,f]of[[48,54,'#F08A2C',CREMA,.95,0],[88,34,POL2,MAT,-.9,1.4],[116,66,'#D9694F',POL2,.72,2.6]]){const a=dondola(.1,1.1,f),X=x+Math.sin(a)*l,Y=112+Math.cos(a)*l;g.beginPath();g.moveTo(x,112);g.lineTo(X,Y);P(null,INK,2.2);pesce(X,Y+6,k,c,c2)}rr(28,107,108,8,4);P('#C98A4E',INK,3.5)}

/* ---------- 8. La Bisnonna: di famiglia si controlla così ---------- */
const AVE=[[322,210,20,25,0],[366,206,19,24,1],[344,274,21,26,2]];
function supremaF(){const g=D.g;tavole('#AE98AC','#9C859B',40);
 // alone della lucerna
 const a=g.createRadialGradient(222,250,20,222,250,230);a.addColorStop(0,'rgba(255,214,120,.55)');a.addColorStop(1,'rgba(255,214,120,0)');g.fillStyle=a;g.fillRect(-60,0,560,320);
 piano('#8B5A4A','#4E3A52','#40304A',60);
 // notte
 rr(22,120,118,138,10);P('#232C57',INK,5);g.save();rr(22,120,118,138,10);g.clip();el(112,148,14);P('#FFF0C4',null);el(118,143,12.5);P('#232C57',null);
 pa('M 10 262 L 46 204 L 66 226 L 98 190 L 150 262 Z');P('#3B4880',INK,3);pa('M 98 190 L 87 204 L 96 202 L 102 209 L 110 205 Z');P('#DDE5F5',null);pa('M 46 204 L 38 217 L 46 215 L 54 213 Z');P('#DDE5F5',null);
 for(const[x,y,r]of[[24,250,20],[58,256,24],[98,252,22],[134,248,18]]){el(x,y,r,r*.55);P('#8E9CCB',null)}g.restore();
 g.fillStyle=INK;g.fillRect(79,122,4,134);rr(22,120,118,138,10);P(null,INK,5);rr(12,106,138,12,6);P('#8B5A4A');davanzale('#8B5A4A');
 // ritratti
 for(const[x,y,w,h,k]of AVE){el(x,y,w+5,h+5);P(['#D9A23A','#C8743A','#E2B650'][k],INK,4);g.save();el(x,y,w-1,h-1);P(['#7F9C8C','#A8705F','#6B7FA0'][k],INK,3);el(x,y,w-2,h-2);g.clip();
  pa(`M ${x-22} ${y+34} Q ${x-16} ${y+13} ${x} ${y+13} Q ${x+16} ${y+13} ${x+22} ${y+34} Z`);P(['#3F4A63','#5A2C38','#2E2530'][k],INK,3);
  el(x,y-15,7,6);P('#EDE8DF',INK,2.6);el(x,y-1,13.5,14);P('#EDE8DF',INK,3);pa(`M ${x-10.5} ${y-1} Q ${x-9} ${y-8} ${x} ${y-9} Q ${x+9} ${y-8} ${x+10.5} ${y-1} Q ${x+10} ${y+12} ${x} ${y+12.500} Q ${x-10} ${y+12} ${x-10.5} ${y-1} Z`);P('#F2C19C',INK,2.2);
  for(const s of[-1,1]){el(x+s*4.6,y,3.7);P('#fff',INK,1.7);g.beginPath();g.moveTo(x+s*9,y-6.5);g.lineTo(x+s*2,y-3.6);P(null,'#8F867A',2.4)}
  pa(`M ${x-3.5} ${y+8} Q ${x} ${y+6.2} ${x+3.5} ${y+8}`);P(null,INK,1.9);g.restore()}}
function supremaV(st){const g=D.g,T=D.T;for(const[x,y,f]of[[38,136,0],[62,150,1.7],[92,132,3.1],[40,172,4.4],[68,186,5.2],[124,176,2.2],[96,168,.8]]){const r=D.calm?1.6:1.3+.8*Math.sin(T*1.6+f);el(x,y,Math.max(.6,r));P('#FFF0C4',null)}
 // le antenate seguono il cucchiaio; quando la Bisnonna si volta, fanno finta di niente
 const zitte=st&&st.turn>.5;for(const[x,y]of AVE){const[dx,dy]=zitte?[0,-1.5]:mira(st,x,y,1.7);for(const s of[-1,1]){el(x+s*4.6+dx,y+dy,1.7);P(INK,null)}}}

function gatto(st){const g=D.g,T=D.T,calm=D.calm;const a=st.gatto,sl=Math.sin(T*2)*1.2;g.save();g.translate(52,256);
 pa('M 28 -8 Q 48 -4 44 14 Q 42 24 34 20');P(null,INK,11);pa('M 28 -8 Q 48 -4 44 14 Q 42 24 34 20');P(null,'#8C7B70',5);
 g.beginPath();g.ellipse(4,-13+sl*.3,30,15+sl*.5,0,0,TAU);P('#8C7B70');
 g.translate(-16,-18-a*8);const e=6+a*6;g.beginPath();g.moveTo(-14,-4);g.lineTo(-13,-12-e);g.lineTo(-3,-12);g.lineTo(4,-12);g.lineTo(13,-12-e);g.lineTo(14,-4);g.quadraticCurveTo(14,11,0,11);g.quadraticCurveTo(-14,11,-14,-4);g.closePath();P('#8C7B70');
 if(a>.4){for(const x of[-6,6]){el(x,-2,4.6);P('#FFE36B',INK,2);el(x,-2,1.8,3.4);P(INK,null)}}else{for(const x of[-6,6]){g.beginPath();g.arc(x,-3,3.4,.2,Math.PI-.2);P(null,INK,2.4)}}
 el(0,4,2);P('#E98C7A',null);g.restore()}
/* Cambio di guardia a metà partita: si riconosce da sé (stesso st, guardia diversa). La cucina nuova si apre a cerchio sopra la vecchia,
   e chi c'era prima viene spinto fuori. Dura mezzo secondo, tutto dietro il paiolo. */
const cambio={st:null,g:null,da:null,t:-9},casette={};
function giro(nome,st){if(!st||st.fantasma||!st.ev)return 0;if(cambio.st!==st){cambio.st=st;cambio.da=null;cambio.t=-9}else if(cambio.g!==nome){cambio.da=cambio.g;cambio.t=D.T}cambio.g=nome;
 const u=(D.T-cambio.t)/.5;return cambio.da&&u<1&&!D.calm?u:0}
const casa=(nome,f,v)=>casette[nome]=st=>{const u=st&&(st.guardia===nome)?giro(nome,st):0;if(!(u>0||cambio.t===D.T&&cambio.st===st&&cambio.da&&!D.calm)){tela(nome,f);v(st);return}
 const g=D.g,da=cambio.da,vs=Object.assign(Object.create(st),{fantasma:true,guardia:da,fase:'guarda',turn:0,sus:0,nt:0,preso:null,conSpecchio:false,regola:null,rumore:0}),r=30+u*u*520;casette[da](vs);
 if(typeof ArteGuardie!=='undefined'){g.save();g.translate(222+u*300,400-Math.sin(Math.min(1,u*1.4)*Math.PI)*46);g.rotate(u*1.1);ArteGuardie[da](vs,0,222);g.restore()}
 g.save();el(222,214,r);g.clip();tela(nome,f);v(st);g.restore();el(222,214,r);P(null,INK,20);P(null,POL2,10)};
return{cambio,ida:casa('ida',idaF,idaV),pina:casa('pina',pinaF,pinaV),gino:casa('gino',ginoF,ginoV),geometra:casa('geometra',geometraF,geometraV),berta:casa('berta',bertaF,bertaV),sposi:casa('sposi',sposiF,sposiV),fulvio:casa('fulvio',fulvioF,fulvioV),suprema:casa('suprema',supremaF,supremaV),gatto,tela,svuota};
})();
