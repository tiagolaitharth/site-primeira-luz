import {passeio} from "./passeio.js";import {luzes} from "./luzes.js";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,su=t=>t*t*(3-2*t),r=(u,a,b)=>cl((u-a)/(b-a)),tela=$('canvas'),h1=$('h1');
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,ZOOM=.2,DUR=3900;
// roteiro, em telas de rolagem: abertura e chegada, laje passa, disparada, chegada ao topo, sala, quarto, céu
const HERO=4.2,LAJE=[4.62,5.85],DISP=6.02,TOPO=[6.1,8.4],ENTRA=[9.25,11.3],SALA=[11.4,15.2],TETO=[15.75,17.3],DESCE=[23.3,24.7],SAI=[24.8,26.1],BAIXA=[24.9,31.3],CHEGA=[30.7,31.8],VOA=[32.2,33.5],FOLHAS=[32.45,34.5],SOBE=[33.1,35.5],POR=[35.1,37.2],NOITE=[36.3,37.8],CEU=[39.3,40.4],CORTE=32.1;let FIM=50.5,MQ=null;
for(const t of $$('h2:not(.fr)')){t.setAttribute('aria-label',[...t.children].map(s=>s.textContent).join(' '));for(const s of t.children){s.ariaHidden=true;s.innerHTML=[...s.textContent].map(c=>c==' '?' ':`<b>${c}</b>`).join('')}}
const l1=[...h1.querySelectorAll('b')],s1=l1.map(()=>Math.random()),T2=$$('h2:not(.fr)').map(e=>{const l=[...e.querySelectorAll('b')];return{e,l,a:+e.dataset.a,b:+e.dataset.b,s:l.map((_,i)=>i/l.length*.75+Math.random()*.25)}});
const folga=new Promise(ok=>{const i=()=>setTimeout(ok,900);document.readyState==='complete'?i():addEventListener('load',i)}),foto=async s=>(await folga,fetch('filme/'+s+'.webp?v=5')).then(r=>r.blob()).then(b=>createImageBitmap(b)).then(b=>{FILA.push(b);return b}),FILA=[];let laje=null,ceu=null,teto=null;
// planta: cada parte tem a posição na imagem de 941 px e o momento em que a luz dela acende
const PL={noite:[52,407],s1:[89,407,18.05],s2:[352,407,0],s3:[585,407,18.35],sala:[53,786,19.4],var:[52,1056,20.8]},CAM=[[16,490,655,2.1],[17.75,474,770,1.06],[19,466,790,1.04],[19.6,464,910,1.1],[20.5,480,930,1.08],[21,470,1000,1.05],[21.7,470,985,1.03],[22.2,470,866,1],[23.2,470,866,1.02],[24.2,470,1215,2.3]];
let lerdo=false,md=16,ma=0;const dt0=a=>{md+=(Math.min(120,a-(ma||a))-md)*.12;ma=a;return md}; // aparelho lento: a luz é redesenhada quadro sim, quadro não
let lg0=innerWidth,BR=$('.barra').offsetHeight,pulo=false,u=0,p=0,F=null,Z=null,ult='',t0=0,cx=null,baixo=null,mudou=true,rapido=false,espera=16,firme=null,pede=false,dy=0,B=0,tb=0;
// a foto da abertura tem céu a mais; a caixa diz onde o quadro do vídeo encaixa nela
function caixa(W,H){const L=Z.L,x0=L>1000?110:0,k=su(cl(p/ZOOM)),s0=Math.max(W/L,H/1972)*1.008,s1=Math.max(W/941,H/1672),s=mix(s0,s1,k),
 xa=(W-L*s0)*.6+x0*s0,xb=(W-941*s1)*mix(.72,.5,su(cl((p-ZOOM)/.5))),ya=H-1672*s0+4+Math.max(0,1972*s0-H)*.85,yb=(H-1672*s1)/2;return[mix(xa,xb,k),mix(ya,yb,k)+dy*1672*s,941*s,1672*s,s,x0]}
const largo=()=>innerWidth/$('.h').clientHeight>.5;// a foto da abertura vem primeiro; o resto só é baixado depois que ela aparece
const pausa=(ms=0)=>new Promise(ok=>setTimeout(ok,ms)),abriu=new Promise(ok=>{const i=()=>requestAnimationFrame(()=>setTimeout(ok,250));document.readyState==='complete'?i():addEventListener('load',i)});
async function prepara(){await abriu;baixo=largo();Z=await luzes(baixo,'2');espera=Z.leve?4:16;mudou=true}
await Promise.all([document.fonts.load('400 27px "Bodoni Moda"'),prepara()]);
F=await passeio(tela,['fachada','subida','entrada','sala'],'4','filme',(W,H)=>caixa(W,H).slice(0,4),(C,W,H)=>{C.globalAlpha=1;if(p<ZOOM&&espera<9){const[x,y,,,s,x0]=cx=caixa(W,H);C.imageSmoothingQuality=Z.leve?'low':'high';C.drawImage(p>.03&&firme?firme:Z.cv,x-x0*s,y-300*s,Z.L*s,1972*s);C.globalAlpha=Math.max(Z.leve?0:.004,cl((p-ZOOM+.08)/.08))}},folga);await pausa();
F.baixar.then(()=>$('.esp').style.opacity=0);foto('laje').then(b=>{laje=b;mudou=true});for(const k in PL)foto('planta-'+k).then(b=>{PL[k].b=b;PL[k].v=0;mudou=true});foto('teto').then(b=>{teto=b;mudou=true});foto('ceu').then(b=>{ceu=b;mudou=true});
window.F=F;window.Z=Z;window.est=()=>({u,B});const C=tela.getContext('2d');
// número do andar e preço giram como painel de elevador
const rolo=n=>'<span aria-hidden="true"><span>'+n.map(k=>`<i>${k}</i>`).join('')+'</span></span>',num=$('.and .num'),pre=$('.pre b'),valor=n=>'R$ '+(Math.round((1450000+270000*(n-1)/14)/10000)*10000).toLocaleString('pt-BR');
num.innerHTML=rolo([...Array(15)].map((_,i)=>i+1))+'<small class="oa"><u>º</u>andar</small>';num.setAttribute('role','img');pre.setAttribute('role','img');
pre.innerHTML=[...valor(1)].map(c=>/\d/.test(c)?'<span class="d"><span>'+[0,1,2,3,4,5,6,7,8,9].map(k=>`<i>${k}</i>`).join('')+'</span></span>':c).join('');let nA=0;const mede=()=>[...num.querySelectorAll('i')].map(i=>{const g=document.createRange();g.selectNodeContents(i);return Math.ceil(g.getBoundingClientRect().width)+1});await document.fonts.load('400 104px "Bodoni Moda"','0123456789');let lar=mede();
function andar(n){if(n===nA)return;nA=n;num.setAttribute('aria-label',n+'º andar');num.querySelector('span>span').style.transform=`translateY(${1-n}em)`;num.firstElementChild.style.width=lar[n-1]+'px';const v=valor(n),d=v.replace(/\D/g,'');pre.setAttribute('aria-label',v);pre.querySelectorAll('.d>span').forEach((x,i)=>x.style.transform=`translateY(${-1.25*d[i]}em)`)}
await pausa();andar(1);await pausa();
// metragem conta de zero a 118 quando a casa inteira está acesa
const MT=$$('.met').map(e=>{const n=+e.dataset.n,b=e.firstElementChild;b.innerHTML=`<b style="font-weight:400"></b><small>${n>99?'m²':'km'}</small>`;return{e,n,b:b.firstElementChild,a:+e.dataset.a,z:+e.dataset.b,t:-1}});
// vista e bairro: a câmera desce do 15º ao 1º, sai pela varanda, atravessa as folhas e voa sobre o lago; o sol se põe, a noite cai e as luzes acendem
const BA={},LZ=[];for(const k of['dia','sol','brilho','varanda'])foto('bairro-'+k).then(b=>{BA[k]={b,t:0,l:0};mudou=true});
for(const k of['copas','arvore-sol','sol-luz'])foto(k).then(b=>{BA[k]={b,t:0,l:0};mudou=true});
const altura=u=>{const z=r(u,...BAIXA);return 15-14*mix(z,su(z),.45)};
// galhos que se afastam para os lados enquanto a câmera passa entre eles
function galhos(cx,cy,x,y,s,k,ab,o,vira){if(o<=0)return;C.save();C.globalAlpha=o;if(vira){C.translate(2*cx,0);C.scale(-1,1)}
 for(const[n,l]of[['esq',-1],['dir',1],['moldura',0]]){const b=BA['galho-'+n];if(!b)continue;C.save();C.translate(cx+l*ab*620*s*k**.5,cy-Math.abs(l)*ab*60*s);C.rotate(l*ab*.38);C.scale(k,k);C.drawImage(b.b,x-cx,y-cy,941*s,b.b.height*s);C.restore()}C.restore()}
let VF=0,CT=false,nCT='';const FR=$$('.fr'),FA=[[14.35,15.55],[16.75,99]],so3d=()=>document.documentElement.classList.contains('so3d');
// última dobra: frases do plantão e contato
function final(um,al){FR.forEach((e,i)=>e.classList.toggle('on',um>=FA[i][0]&&um<FA[i][1]));const c=MQ?um>17.35:so3d()&&al>CORTE+.6;if(c!==CT){CT=c;$('.f').inert=c;$('.ct').classList.toggle('on',c);$('.sb').classList.toggle('on',c);FR[1].style.setProperty('--s',(document.documentElement.classList.contains('baixa')?92:104)-$('.ct').offsetHeight-44+'px');FR[1].classList.toggle('sobe',c)}}
function pecas(W,H,b){
 if(FILA.length){C.globalAlpha=.004;C.drawImage(FILA.shift(),0,0,2,2);C.globalAlpha=1;mudou=true} // leva uma imagem por vez à placa de vídeo, antes da hora
 // desenhadas por cima do quadro do vídeo
 const s=Math.max(W/941,H/1672),x=(W-941*s)/2,y=(H-1672*s)/2,sombra=yy=>{const g=C.createLinearGradient(0,yy,0,yy+70*s);g.addColorStop(0,'#05060cb0');g.addColorStop(1,'#05060c00');C.fillStyle=g;C.fillRect(0,yy,W,70*s)};
 const l=su(r(u,...LAJE));if(laje&&l>0&&b<.5){const c=Math.pow(b/.5,2)*1900*s,fica=1-r(b,.28,.46),Y=y+(l-1)*1672*s+c;if(b<.02){C.drawImage(laje,x,Y,941*s,1672*s);if(l<1)sombra(Y+1671*s)}else{const n=7,v=b*300*s;for(let i=0;i<n;i++){C.globalAlpha=fica/(i+1);C.drawImage(laje,x,Y-i*v/n,941*s,1672*s)}C.globalAlpha=1}}
 if(u>TETO[0]&&teto&&PL.noite.b){const v=su(r(u,...TETO)),ht=teto.height*W/941,Y=-ht+v*(H+ht+4),lim=u>=TETO[1]?H:Y+2;
  if(lim>0){C.save();C.beginPath();C.rect(0,0,W,Math.min(H,lim));C.clip();C.fillStyle='#0a1022';C.fillRect(0,0,W,H);
   let i=1;while(i<CAM.length-1&&CAM[i][0]<u)i++;const a=CAM[i-1],d=CAM[i],g=su(r(u,a[0],d[0])),e0=Math.min(W*.915/845,H*.56/925),e=e0*Math.exp(mix(Math.log(a[3]),Math.log(d[3]),g)),px=W/2-mix(a[1],d[1],g)*e,D=W/innerWidth,py0=H*.425-mix(a[2],d[2],g)*e,sob=H-(196+BR)*D-1290*e,so=62*D-407*e,py=mix(py0,sob<so?(sob+so)/2:cl(py0,so,sob),su(r(u,16.7,17.75)))-su(r(u,...DESCE))*H*.5; // a casa fica entre o nome e a frase
  
   for(const k in PL){const o=PL[k];if(!o.b||k!=='noite'&&!(o.l>0))continue;C.globalAlpha=k==='noite'?1:o.l;C.drawImage(o.b,px+o[0]*e,py+o[1]*e,o.b.width*e,o.b.height*e)}
   C.globalAlpha=1;C.restore()}
  if(u<TETO[1]){C.drawImage(teto,0,Y,W,ht);sombra(Y+ht-1)}}
 if(u>DESCE[0]&&BA.dia&&BA.varanda){const v=su(r(u,...DESCE)),hc=200*W/941,Y0=(1-v)*(H+hc),desl=su(r(u,...CEU))*H*.5,av=r(u,VOA[0],39.5),z=mix(1,1.32,av*(2-av))*s,px=W/2-470*z,yh=H*.5,py=yh-836*z+Y0+desl,pl=(b,Z=z,X=px,Yy=py)=>C.drawImage(b,X,Yy,941*Z,1672*Z);
  if(Y0>0&&teto){C.drawImage(teto,0,0,941,200,0,Y0-hc,W,hc);sombra(Y0-1)}
  C.save();C.beginPath();C.rect(0,Math.max(0,Y0),W,H);C.clip();const n=su(r(u,...NOITE)),po=r(u,...POR),f=VF||altura(u),fv=u<SOBE[0]?f:1+14*su(r(u,...SOBE)),h=mix(.12,1,(fv-1)/14),cc=mix(.82,1,h);
  // o horizonte fica parado; quanto mais baixa a câmera, mais o lago achata
  const chao=b=>{if(h>.9999)return pl(b);const w=b.width;C.drawImage(b,0,0,w,774,px,py,941*z,774*z+1);C.drawImage(b,0,774,w,78,px,py+774*z,941*z,78*cc*z+1);C.drawImage(b,0,852,w,820,px,py+(774+78*cc)*z,941*z,820*h*z)};
  if(n<1){if(h<.9999){C.fillStyle='#11170b';C.fillRect(0,py+900*z,W,H)}chao(BA.dia.b)}
  if(n<1&&BA.sol){C.save();C.beginPath();C.rect(0,0,W,py+777*z);C.clip();C.globalCompositeOperation='lighter';C.globalAlpha=1-r(po,.8,1);pl(BA.sol.b,z,px,py+su(po)*62*z);C.restore();if(BA.brilho){C.globalCompositeOperation='lighter';C.globalAlpha=1-su(r(po,.35,.95));chao(BA.brilho.b);C.globalCompositeOperation='source-over';C.globalAlpha=1}}
  if(n>0&&BA.noite){C.globalAlpha=n;pl(BA.noite.b);C.globalCompositeOperation='lighter';for(const[k]of LZ)if(BA[k]&&BA[k].l>0){C.globalAlpha=BA[k].l;pl(BA[k].b)}C.globalCompositeOperation='source-over';C.globalAlpha=1}
  const cp=fv>8?mix(826,1540,Math.pow((fv-8)/7,.8)):mix(800,826,(fv-1)/7);if(BA.copas&&cp<1530)C.drawImage(BA.copas.b,px,py+cp*z,941*z,BA.copas.b.height*z);
  const fg=r(u,...FOLHAS),ta=mix(-135,1560,Math.pow(cl((f-1)/6.2),.9));
  if(BA['arvore-sol']&&ta<1500&&fg<1){const b=BA['arvore-sol'].b,X=W/2-470*s,Y=yh-836*s,A=[941*s,b.height*s],cx=W/2+4*s,cy=Y+764*s;
   if(fg<=0)C.drawImage(b,X,Y+ta*s,...A);else{const g2=r(fg,.1,1),g1=r(fg,0,.8);galhos(cx,cy,X,Y+(ta-60)*s,s,1.05*Math.exp(1.55*Math.pow(g2,1.7)),su(r(g2,.22,.95)),su(r(fg,.02,.16))*(1-r(g2,.86,1)),true);galhos(cx,cy,X,Y+ta*s,s,Math.exp(1.6*Math.pow(g1,1.5)),su(r(g1,.08,.85)),1-r(g1,.82,1))}
   // a luz do sol fica no horizonte e atravessa as folhas, que se movem na frente dela
   const o=su(1-cl((f-1)/1.6));if(o>0&&BA['sol-luz']){C.globalCompositeOperation='lighter';C.globalAlpha=o;C.drawImage(BA['sol-luz'].b,X+236*s,Y+565*s,500*s,470*s);C.globalCompositeOperation='source-over';C.globalAlpha=1}
   if(f<4){const a=(1-r(f,2,4))*(1-r(fg,0,.45));if(a>0){const y1=Y+780*s,g=C.createLinearGradient(0,Y,0,y1);g.addColorStop(0,`rgba(8,12,8,${.72*a})`);g.addColorStop(.75,`rgba(8,12,8,${.55*a})`);g.addColorStop(1,'rgba(8,12,8,0)');C.fillStyle=g;C.fillRect(0,0,W,y1)}}}
  // varanda: fica para trás no 15º, volta no 1º e fica para trás de novo na saída
  const g=VF?0:u<28?r(u,...SAI):u<VOA[0]?1-r(u,...CHEGA):r(u,...VOA);if(g<1){C.globalAlpha=1-r(g,.82,1);const Z=s*Math.exp(Math.log(2.7)*g*g*(1.6-.6*g));pl(BA.varanda.b,Z,W/2-470*Z,yh-836*Z+Y0)}C.globalAlpha=1;C.restore()}
 const c=su(r(u,...CEU));if(ceu&&c>0){const Y=y+(c-1)*1672*s;C.drawImage(ceu,x,Y-6*s,941*s,1678*s);if(c<1)sombra(Y+1671*s)}}
const zona=(e,o)=>e.classList.toggle('on',o);
function q(agora){const c=$('.cena'),al=cl(-c.getBoundingClientRect().top/(c.offsetHeight-innerHeight))*FIM,a1=MQ&&MQ.u>.002&&!pulo?CORTE:Math.min(al,CORTE);if(MQ)MQ.passo(al>CORTE&&(u>CORTE-.02||pulo)?al-CORTE:0,Math.min(50,agora-(tb||agora)),pulo&&(al<CORTE||u<CORTE-.02),calmo);VF=MQ?MQ.vf:0;const um=MQ?MQ.u:0,g=um>.002?CORTE+um:u;{const d=a1-u,len=!pulo&&!calmo&&u>24.7&&u<35.5,t=Math.min(50,agora-(tb||agora))/16.7,mx=Math.max(.03,Math.abs(d)*.012)*t;u+=len?cl(d*.085*t,-mx,mx):d*(calmo?1:.14)}if(pulo&&al>CORTE&&MQ)u=CORTE;if(Math.abs(a1-u)<.0015){u=a1;if(!MQ||al<=CORTE||Math.abs(al-CORTE-um)<.01)pulo=false}p=cl(u/HERO);
 if(espera>0&&--espera===0){t0=performance.now()-(calmo||p>.03?9e3:0);Z.comeca(t0,DUR)}if(espera)mudou=true;if(espera===3)tela.classList.add('on');const T=espera?0:(agora-t0)/1000;if(p>.03&&!rapido){rapido=true;Z.tudo(agora)}if(p<.01)rapido=false;
 const luz=p<ZOOM&&(lerdo=dt0(agora)>24?!lerdo:false,!lerdo)&&Z.passo(agora,p<.01&&!calmo);if(luz)firme=null;else if(!firme&&p>.03&&!pede){pede=true;createImageBitmap(Z.cv).then(b=>{firme=b;pede=false})}
 l1.forEach((b,i)=>b.classList.toggle('a',p<.025+s1[i]*.09&&(T>.7+i/l1.length*2.3+s1[i]*.5||p>.004)));
 // a disparada entre os andares anda pelo relógio: nunca para no borrão
 const dt=Math.min(50,agora-(tb||agora)),quer=u>DISP?1:0;tb=agora;if(B!==quer){const v=calmo||Math.abs(u-a1)>3?1:dt/1550;B=cl(B+(quer?v:-v))}
 for(const t of T2){const o=g>t.a&&g<t.b;t.l.forEach((b,i)=>b.classList.toggle('a',g>t.a+t.s[i]*.32));t.e.style.visibility=g>t.a-.06&&g<t.b+.5?'visible':'hidden';t.e.classList.toggle('sai',!o)}
 final(um,al);zona($('.f'),(T>3||p>.004)&&!CT);zona($('.som'),u>3.4&&u<16.4||u>23.3);$('.h').classList.toggle('leve',u>24.5);$('.h').classList.toggle('fim',u>3.7&&u<9.3||u>11.7&&u<15.95||VF>0);
 for(const k in PL)if(k!=='noite'){const o=PL[k],on=u>o[2]&&u>TETO[0]-1;o.t=cl((o.t||0)+(on?dt/750:-dt/300));if(calmo)o.t=on?1:0;const x=o.t,l=!on?x*x:x<.12?x/.12*.75:x<.3?mix(.75,.2,(x-.12)/.18):mix(.2,1,su((x-.3)/.7));if(l!==o.l){o.l=l;mudou=true}}
 for(const[k,a]of LZ){const o=BA[k];if(!o)continue;const on=u>a;o.t=calmo?+on:cl(o.t+(on?dt/900:-dt/300));const x=o.t,l=!on?x*x:x<.12?x/.12*.75:x<.3?mix(.75,.2,(x-.12)/.18):mix(.2,1,su((x-.3)/.7));if(l!==o.l){o.l=l;mudou=true}}
 for(const m of MT){const on=u>m.a&&u<m.z,t0=m.t;zona(m.e,on);m.t=on?cl(Math.max(0,m.t)+(calmo?1:dt/1100)):u<m.a-1||u>m.z+1?-1:m.t;if(m.t!==t0&&on){const v=m.n*(1-Math.pow(1-m.t,3));m.b.textContent=m.n>99?Math.round(v):v.toFixed(1).replace('.',',')}}
 {const e=$('.lin'),k=Math.round(altura(u));zona(e,g>24.6&&g<32.4);if(e.dataset.n!=k){e.dataset.n=k;e.children[0].textContent=k+'º andar';e.children[1].textContent=valor(k)}}
 zona($('.and'),u>5.1&&u<9.35);andar(u<5.45?1:u<5.75?2:B<1?Math.round(mix(3,13,su(B))):13+Math.min(2,Math.floor(r(u,...TOPO)*2.4)));
 const W=innerWidth,H=$('.h').clientHeight,k=su(B),chave=[u.toFixed(4),VF.toFixed(3),B,innerWidth,H].join();
 h1.style.visibility=p>.13||g>CORTE?'hidden':'';if(um>=1.05)for(const e of $$('.et'))zona(e,false);
 if((chave!==ult||luz||mudou||F.novo())&&(um<1.05||VF)){ult=chave;mudou=false;
  const n=F.quadro('subida',mix(0,88/134,k)+(1-88/134)*(B<1?0:su(r(u,...TOPO)))),i=u<=LAJE[1]||B===0?F.quadro('fachada',(p-ZOOM)/(.88-ZOOM)):u<ENTRA[0]?n:u<SALA[0]?F.quadro('entrada',r(u,...ENTRA)):F.quadro('sala',r(u,...SALA));
  dy=u<=LAJE[1]||B===0?su(r(u,...LAJE)):u>CEU[0]?su(r(u,...CEU)):0;C.imageSmoothingQuality='high';F.mostra(i,0,0,W,H);C.globalAlpha=1;C.imageSmoothingQuality=u>TETO[0]?'low':'high';pecas(tela.width,tela.height,B);
  const s=Math.max(W/941,H/1672),x=(W-941*s)/2,y=(H-1672*s)/2;for(const e of $$('.et')){const[a,b]=e.dataset.u.split(',');zona(e,B===1&&u>+a&&u<+b);e.style.transform=`translate(${x+e.dataset.x*s}px,${y+e.dataset.y*s}px)`}}
 requestAnimationFrame(q)}
requestAnimationFrame(q);
addEventListener('resize',()=>{mudou=true;lar=mede();num.firstElementChild.style.width=lar[nA-1]+'px';if(innerWidth!==lg0){lg0=innerWidth;document.documentElement.classList.toggle('baixa',matchMedia('(max-height:720px)').matches)}BR=$('.barra').offsetHeight;if(baixo!==largo())prepara()});
// tocar em um apartamento apaga ou acende a luz dele
$('.h').addEventListener('click',e=>{if(e.target.closest('button')||p>.03||!cx)return;const d=tela.width/innerWidth,[x,y,,,s,x0]=cx,i=Z.qual((e.clientX*d-x)/s+x0,(e.clientY*d-y)/s+300);if(i>=0)Z.troca(i,performance.now())});
const vai=x=>{pulo=true;scrollTo(0,x/FIM*($('.cena').offsetHeight-innerHeight))};for(const e of['wheel','touchstart'])addEventListener(e,()=>pulo=false,{passive:true});$('.t button').onclick=()=>$('#menu').showModal();// ZAP: número da corretora com DDI e DDD; vazio na demonstração, abre só o aviso
const ZAP='';let recado='';const recebe=d=>{$('.f .b').textContent=d?`Visitar o ${d.n}º andar`:'Agendar visita';recado=d?`Olá, Helena! Quero visitar o ${d.n}º andar do Primeira Luz, de ${d.v}. Que dia tem horário?`:'Olá, Helena! Quero marcar uma visita ao Primeira Luz. Que dia tem horário?'};recebe();
$('.f .b').onclick=$('.zap').onclick=()=>{if(ZAP)return open('https://wa.me/'+ZAP+'?text='+encodeURIComponent(recado),'_blank','noopener');$('#real').textContent='Em um projeto real, o WhatsApp da corretora abre com esta mensagem pronta:';$('#escolha').textContent=recado;$('#visita').showModal()};
$('.rota').onclick=()=>{$('#real').textContent='Em um projeto real, aqui abre o mapa com o caminho até o plantão.';$('#escolha').textContent='';$('#visita').showModal()};
$$('.x').forEach(b=>b.onclick=()=>b.closest('dialog').close());$$('nav button').forEach(b=>b.onclick=()=>{$('#menu').close();vai(+b.dataset.u)});window.vai=vai;$('.mq').addEventListener('andar',e=>recebe(e.detail));window.estm=()=>MQ&&MQ.est();
// a maquete só é montada depois dos vídeos e da abertura, com a página parada, ou quando a visita se aproxima dela
const calma=()=>new Promise(ok=>{let y=scrollY,n=0;const i=setInterval(()=>{n=scrollY===y?n+1:0;y=scrollY;if(u>.02&&n>2||u>21){clearInterval(i);ok()}},200)});
Promise.race([F.primeiro,F.baixar]).then(calma).then(()=>import('./maquete.js')).then(m=>m.maquete($('.mq'))).then(m=>{MQ=m;window.pronto=true}).catch(e=>{console.warn('Sem 3D neste aparelho',e);FIM=CORTE+1.2;document.documentElement.classList.add('so3d');$$('nav button').slice(-3,-1).forEach(b=>b.remove());$$('nav button').at(-1).dataset.u=FIM});
