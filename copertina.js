/* Solo un assaggio — la copertina: il ladro, quattro fili, la Nonna. Copertina.disegna(g) riempie x -300..690, y -300..1100 (coordinate 390×760).
   Liberi: y 30-150 per il titolo, y 540-760 per i pulsanti (lì c'è solo il rame del paiolo). Copertina.ladro(g) serve anche alle icone. */
const Copertina = (() => {
const{INK,POL,POL2,MAT,RAME,CREMA,TAU,cl,lerp,R,P,el,rr,pa,txt,txtO,wrap,FIG}=D;
const NX=224,NY=156,NK=1.1;const PET='#2F6F73',PELLE='#F6C29B',PELLE2='#F0B58E',GRIGIO='#E9E4DA',LEG='#D98B4A';
// quattro fili: arrivo sul paiolo, pancia, spessore
const FILI=[[196,524,9,8.5],[247,527,13,10],[299,521,15,9],[348,509,15,7.5]],BOCCA=[110,430],LUI=[100,396];

function sfondo(){const g=D.g;g.fillStyle='#FFD978';g.fillRect(-300,-300,990,1400);
 // raggi larghi e chiari dietro la Nonna
 g.fillStyle='#FFE39A';for(let i=0;i<18;i++){const a=(i-.25)/18*TAU,b=(i+.25)/18*TAU;g.beginPath();g.moveTo(236,290);g.lineTo(236+Math.cos(a)*1300,290+Math.sin(a)*1300);g.lineTo(236+Math.cos(b)*1300,290+Math.sin(b)*1300);g.closePath();g.fill()}}
function banco(){const g=D.g;g.fillStyle='#54403A';g.fillRect(-300,560,990,560);g.fillStyle='#6D564D';g.fillRect(-300,540,990,22);g.fillStyle=INK;g.fillRect(-300,536,990,5);g.fillRect(-300,560,990,5)}

function nonna(){const g=D.g;
 // spalle e vestito
 pa('M -14 620 Q -2 384 128 356 L 336 356 Q 462 384 476 620 Z');P(MAT,INK,6);
 for(const[x,y]of[[34,470],[62,424],[100,386],[366,392],[402,430],[428,478],[22,520],[440,524],[392,500],[80,470]]){el(x,y,5);P('#D9694F',null)}
 pa('M 150 356 L 130 620 L 340 620 L 316 356 Z');P(CREMA,INK,5);
 // crocchia, testa
 g.save();g.translate(NX,NY);g.scale(NK,NK);g.translate(-236,-157);
 el(236,188,42,31);P(GRIGIO,INK,6);g.beginPath();g.arc(236,188,20,.5,5.2);P(null,'#BDB6A9',4.5);pa('M 186 168 L 288 204');P(null,INK,6);el(185,167,7);P(MAT,INK,4);
 el(236,278,104,92);P(GRIGIO,INK,6);
 for(const s of[-1,1]){el(236+s*97,294,17,21);P(PELLE2,INK,5);el(236+s*99,319,5);P(POL,INK,3.5)}
 pa('M 148 268 Q 174 222 236 220 Q 298 222 324 268 Q 334 368 236 374 Q 138 368 148 268 Z');P(PELLE,INK,5);
 pa('M 151 266 Q 200 258 236 218 Q 272 258 321 266');P(null,INK,5);
 for(const s of[-1,1]){el(236+s*58,320,16,11);P('#EE9478',null);pa(`M ${236+s*76} 292 L ${236+s*84} 288`);P(null,'#C98668',3);pa(`M ${236+s*76} 299 L ${236+s*85} 299`);P(null,'#C98668',3)}
 for(const s of[-1,1]){el(236+s*35,286,28);P('#FFFDF5',INK,6)}pa('M 228 282 Q 236 276 244 282');P(null,INK,6);
 pa('M 224 312 Q 236 332 248 312');P(null,INK,5);
 // bocca: una riga, e basta
 pa('M 212 346 Q 236 336 262 347');P(null,INK,5.5);pa('M 207 349 L 211 343');P(null,INK,4);g.restore()}

function mestolo(){const g=D.g;g.save();g.translate(360,420);g.rotate(.05);rr(-8,-176,16,230,7);P(LEG,INK,5.5);el(0,-206,29,38);P(LEG,INK,6);el(-3,-204,17,25);P('#BE7336',null);g.restore();
 // manica e pugno
 pa('M 330 560 Q 306 480 336 440 L 380 448 Q 440 500 430 580 Z');P(MAT,INK,6);pa('M 330 452 L 384 460 L 382 440 L 334 432 Z');P('#D9694F',INK,5);
 for(let i=0;i<4;i++){rr(335,374+i*16,50,18,9);P(PELLE2,INK,4.5)}el(347,372,11,16,.5);P(PELLE2,INK,4.5)}

// il ladro di tre quarti verso il paiolo; origine al centro della testa. Gli occhi si disegnano a parte
function ladro(g0,nudo){const v=D.g;if(g0)D.g=g0;const g=D.g;
 if(!nudo){pa('M -92 150 Q -88 66 -36 46 L 40 46 Q 84 66 92 150 Z');P(PET,INK,5.5)}
 el(-53,8,9,13);P(PELLE2);el(53,8,9,13);P(PELLE2);el(0,8,52,54);P(PELLE,INK,5);
 pa('M -51 8 Q -50 64 0 68 Q 50 64 51 8 Q 42 20 26 9 Q 2 -1 -22 9 Q -40 22 -51 8 Z');P('#6B3E26',INK,4);
 pa('M -54 -8 Q -54 -58 0 -60 Q 54 -58 54 -8 Z');P(POL,INK,5);for(const d of['M -28 -52 Q -34 -30 -32 -14','M 0 -58 L 0 -14','M 28 -52 Q 34 -30 32 -14']){pa(d);P(null,'#D99412',4)}
 rr(-58,-20,116,17,8);P(CREMA,INK,4.5);el(0,-64,12);P(CREMA,INK,4.5);
 for(const s of[-1,1]){el(4+s*18,3,12);P('#fff',INK,3.6)}
 el(7,16,8.5,6.5);P('#EE9478',INK,3);
 // guance piene
 el(-25,29,13,11);P(PELLE,INK,3);el(41,29,11,11);P(PELLE,INK,3);el(10,34,16,12);P('#6E1F18',INK,3.6);D.g=v}
function pupille(x,y,k=1){const t=D.T%5.2,b=!D.calm&&t<.12;for(const s of[-1,1]){const X=x+(4+s*18)*k;if(b){el(X,y+3*k,12*k);P(PELLE,INK,3.6*k);D.g.beginPath();D.g.moveTo(X-9*k,y+3*k);D.g.lineTo(X+9*k,y+3*k);P(null,INK,4*k)}else{el(X+4.5*k,y-2.5*k,4.7*k);P(INK,null)}}}

function paiolo(){const g=D.g;
 for(const s of[-1,1]){el(195+s*212,520,16,26);P('#8E4A22',INK,6)}
 pa('M -8 508 Q 2 850 96 876 L 294 876 Q 388 850 398 508 Z');P(RAME,INK,6);
 pa('M 16 580 Q 26 790 84 850');P(null,'#E0935A',12);
 el(195,508,203,38);P('#8E4A22',INK,6);el(195,513,188,29);P(POL,INK,4);
 g.save();el(195,513,186,27);g.clip();for(const[x,y,a,b,c]of[[70,516,26,6,0],[128,530,20,5,1],[168,498,22,4,0],[236,533,30,6,0],[352,520,20,5,1],[300,530,14,4,0],[92,500,16,4,1]]){el(x,y,a,b);P(c?'#FFF0B8':POL2,null)}g.restore()}
function toma(x,y,q){const g=D.g;g.save();g.translate(x,y);g.rotate(q);rr(-19,-10,38,19,4);P('#FFF6DC',INK,3.4);rr(-19,-10,38,7,3);P('#B9AD97',INK,2.8);el(-7,4,2.2);P('#E8D7A8',null);el(6,3,2.6);P('#E8D7A8',null);g.restore()}
function mani(){for(const[x,y]of[[40,489],[150,481]]){for(let i=0;i<4;i++){el(x-16+i*11,y+4+(i%3?2:0),7,11);P(PELLE2,INK,3.8)}}}

function fili(bx,by,lista,k=1,giu=0){ // giu: larghezza alla bocca quando i fili sono tesi a ventaglio (icone)
 const g=D.g;g.lineCap='round';
 // dal basso della bocca parte il filo piu' vicino, dall'alto il piu' lontano; ognuno fa la sua pancia
 const via=([x,y,pancia,w],i,lw,c)=>{const d=pancia*k+(D.calm?0:Math.sin(D.T*1.7+i*.9)*3*k),a=bx+(i%2?2:-1)*k,b=by+(4.5-i*3)*k;g.beginPath();if(giu){const q=bx+(i/(lista.length-1)-.5)*giu;g.moveTo(q,by);g.bezierCurveTo(lerp(q,x,.3),lerp(by,y,.45),lerp(q,x,.72),lerp(by,y,.8),x,y)}else{g.moveTo(a,b);g.bezierCurveTo(lerp(a,x,.3),lerp(b,y,.3)+d,lerp(a,x,.7),lerp(b,y,.7)+d*1.2,x,y)}P(null,c,lw)};
 lista.forEach((f,i)=>{el(f[0],f[1]+2*k,(f[3]+6)*k,5.5*k);P(POL2,INK,3*k);via(f,i,(f[3]+7)*k,INK)});
 lista.forEach((f,i)=>{el(f[0],f[1]+2*k,(f[3]+4)*k,4*k);P(POL2,null);via(f,i,f[3]*k,i%2?'#FFF6CF':POL2)});g.lineCap='butt'}

function fermo(){const g=D.g;sfondo();nonna();mestolo();banco();g.save();g.translate(LUI[0],LUI[1]);ladro();g.restore();paiolo();mani();toma(74,520,-.12);toma(146,531,.1)}
// basso (facoltativo): y logica a cui comincia il menu. Sugli schermi corti la scena si stringe per far vedere l'arrivo dei fili
function disegna(g,basso=548){const prima=D.g;D.g=g;g.save();g.lineJoin='round';const T=D.T,z=cl((basso-150)/398,.7,1);
 if(z<1){g.fillStyle='#FFD978';g.fillRect(-300,-300,990,1400);g.fillStyle='#54403A';g.fillRect(-300,lerp(150,560,z),990,1100);g.translate(195,150);g.scale(z,z);g.translate(-195,-150)}
 if(typeof Ambienti!=='undefined'&&Ambienti.tela)Ambienti.tela('copertina',fermo);else fermo();
 // la Nonna ha già visto: guarda i fili, poi lui
 const u=D.calm?0:cl(Math.sin(T*.55)*5,-1,1)*.5+.5,px=lerp(-13,-10,u),py=lerp(12,9,u);
 g.save();g.translate(NX,NY);g.scale(NK,NK);g.translate(-236,-157);
 for(const s of[-1,1]){const x=236+s*35;el(x+px,286+py,9.5);P(INK,null);el(x+px+3,286+py-3.5,2.6);P('#FFFDF5',null)}
 const so=D.calm?0:Math.max(0,Math.sin(T*.55-1))*5;g.lineCap='round';for(const s of[-1,1]){g.beginPath();g.moveTo(236+s*66,242-(s>0?so:0));g.lineTo(236+s*17,261-(s>0?so*.4:0));P(null,INK,15);P(null,'#8F867A',8)}g.lineCap='butt';g.restore();
 pupille(LUI[0],LUI[1]);
 // gocciolina di sudore
 if(!D.calm){const q=(T*.38)%1;if(q<.7){const y=380+q*46;g.globalAlpha=cl((.7-q)*5,0,1);pa(`M 38 ${y-10} Q 46 ${y+2} 38 ${y+4} Q 30 ${y+2} 38 ${y-10} Z`);P('#9FD0D8',INK,2.8);g.globalAlpha=1}}
 // vapore
 for(let i=0;i<3;i++){const q=D.calm?.5:(T*.2+i/3)%1,x=262+i*34,y=488-q*70;g.globalAlpha=.42*Math.sin(q*Math.PI);g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+14,y-12,x-14,y-24,x,y-38);P(null,'#fff',7)}g.globalAlpha=1;
 fili(BOCCA[0],BOCCA[1],FILI);
 g.restore();D.g=prima}
return{disegna,ladro,fili,pupille};
})();
