// Passeio por quadros: baixa tudo comprimido e mantém abertos só os quadros perto da rolagem.
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export async function passeio(tela,ordem,v='1',pasta='passeio',caixa=null,fundo=null,folga=null){
 const C=tela.getContext('2d',{alpha:false}),X=await(await fetch(pasta+'/indice.json?v='+v)).json(),Q=[],ini={},ab=new Map(),abrindo=new Set();let ult=0,dir=1,W=0,H=0,sujo=false,pedido=[0,0,0];
 for(const n of ordem){ini[n]=[Q.length,X[n].length];X[n].forEach(()=>Q.push(null))}
 let chegou;const primeiro=new Promise(ok=>chegou=ok); // o primeiro filme já veio inteiro
 // os filmes são baixados e separados em quadros fora da linha principal, para não pesar na rolagem
 const baixar=(async()=>{await folga;const u=URL.createObjectURL(new Blob([`onmessage=async({data:[L]})=>{try{for(const[n,url,T]of L){const r=(await fetch(url)).body.getReader();let k=0,falta=T[0],pes=[],lote=[];
  for(;;){const{done,value}=await r.read();if(done)break;let o=0;while(o<value.length&&k<T.length){const q=Math.min(falta,value.length-o);pes.push(value.slice(o,o+q));o+=q;falta-=q;if(!falta){lote.push([k,new Blob(pes,{type:'image/webp'})]);pes=[];falta=T[++k]}}if(lote.length>5||k>=T.length&&lote.length){postMessage([n,lote]);lote=[]}}
  if(lote.length)postMessage([n,lote])}postMessage(0)}catch(e){postMessage(String(e))}}`],{type:'text/javascript'})),w=new Worker(u);
  await new Promise((ok,nao)=>{w.onerror=nao;w.onmessage=({data:d})=>{if(!d)return ok();if(typeof d==='string')return nao(d);if(d[0]!==ordem[0])chegou();let perto=false;for(const[k,b]of d[1]){const j=ini[d[0]][0]+k;Q[j]=b;if(Math.abs(j-ult)<15)perto=true}if(perto)cuida(ult)};w.postMessage([ordem.map(n=>[n,new URL(`${pasta}/${n}.bin?v=${v}`,location.href).href,X[n]])])});w.terminate();URL.revokeObjectURL(u)})();
 function cuida(i){const L=[];for(let k=0;k<=14;k++){L.push(i+k*dir);if(k&&k<6)L.push(i-k*dir)}
  for(const j of L){if(abrindo.size>=4)break;if(!Q[j]||ab.has(j)||abrindo.has(j))continue;abrindo.add(j);createImageBitmap(Q[j]).then(b=>{abrindo.delete(j);if(Math.abs(j-ult)>22&&Math.abs(j-pedido[1])>22)b.close();else ab.set(j,b);if(Math.abs(j-ult)<4||Math.abs(j-pedido[1])<4)sujo=true;cuida(ult)},()=>abrindo.delete(j))}
  for(const[j,b]of ab)if(Math.abs(j-ult)>22&&Math.abs(j-pedido[1])>22){b.close();ab.delete(j)}}
 const perto=i=>{for(let k=0;k<22;k++){if(ab.has(i-k))return ab.get(i-k);if(ab.has(i+k))return ab.get(i+k)}};
 function poe(b,o){if(!b||o<=0)return;if(caixa){C.drawImage(b,...caixa(tela.width,tela.height));return}const s=Math.max(tela.width/b.width,tela.height/b.height),w=b.width*s,h=b.height*s;C.globalAlpha=o;C.drawImage(b,(tela.width-w)/2,(tela.height-h)/2,w,h);C.globalAlpha=1}
 // i: quadro atual; j e m: segundo quadro e quanto ele já cobre o primeiro
 function mostra(i,j,m,w,h){const d=Math.min(devicePixelRatio,2);if(w!==W||h!==H){W=w;H=h;tela.width=Math.round(w*d);tela.height=Math.round(h*d);C.imageSmoothingQuality='high'}
  if(m>0)cuidaPar(j);if(i!==ult)dir=i>ult?1:-1;ult=i;pedido=[i,j,m];cuida(i);if(fundo)fundo(C,tela.width,tela.height);poe(perto(i),1);if(m>0)poe(perto(j),m)}
 function cuidaPar(j){if(Q[j]&&!ab.has(j)&&!abrindo.has(j)){abrindo.add(j);createImageBitmap(Q[j]).then(b=>{abrindo.delete(j);ab.set(j,b);sujo=true})}}
 return{mostra,ini,baixar,primeiro,quadro:(n,t)=>ini[n][0]+Math.round(cl(t)*(ini[n][1]-1)),novo(){const s=sujo;sujo=false;return s},abertos:()=>ab.size,tem:i=>!!perto(i)}
}
