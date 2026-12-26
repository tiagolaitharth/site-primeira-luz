// O prédio acende apartamento por apartamento. 0 a 14: ala esquerda (1º ao 15º), 15 a 29: ala direita, 30: portaria e jardim.
// as imagens são abertas fora da linha principal, para a página não travar na abertura
const carrega=async u=>createImageBitmap(await(await fetch(u)).blob(),{colorSpaceConversion:'none',premultiplyAlpha:'none'}),pausa=()=>new Promise(ok=>setTimeout(ok));
// aparelho sem placa de vídeo: o prédio acende inteiro, em poucos passos
function simples(cv,on,off,L,H){const g=cv.getContext('2d',{alpha:false});let t=0,k=-1;const pinta=a=>{g.globalAlpha=1;g.drawImage(off,0,0,cv.width,cv.height);if(a>0){g.globalAlpha=a;g.drawImage(on,0,0,cv.width,cv.height)}};pinta(0);
 return{leve:true,cv,L,H,comeca(agora,dur){t=agora+dur*.15},passo(agora){if(!t)return false;const n=Math.max(0,Math.min(5,Math.floor((agora-t)/420)));if(n===k)return false;k=n;pinta(n/5);return true},troca(){},tudo(agora){t=agora-9e3},qual:()=>-1,acesas:()=>k>4?30:0}}
export async function luzes(baixo,v='1'){
 const q=baixo?'-baixo':'',[on,off,id]=await Promise.all([`predio-noite${q}.webp`,`predio-apagado${q}.webp`,`luzes${q}.png?v=${v}`].map(carrega)),L=on.width,H=on.height,nit=Math.min(1,Math.max(innerWidth/941,innerHeight/1672)*Math.min(devicePixelRatio,2)*1.02),
 cv=document.createElement('canvas');cv.width=Math.round(L*nit);cv.height=Math.round(H*nit);const g=cv.getContext('webgl2',{alpha:false,preserveDrawingBuffer:true,failIfMajorPerformanceCaveat:true});if(!g)return simples(cv,on,off,L,H);
 const s=(t,c)=>{const o=g.createShader(t);g.shaderSource(o,c);g.compileShader(o);return o},P=g.createProgram();
 g.attachShader(P,s(g.VERTEX_SHADER,`#version 300 es
in vec2 a;out vec2 u;void main(){u=vec2(a.x,1.-a.y);gl_Position=vec4(a*2.-1.,0,1);}`));
 g.attachShader(P,s(g.FRAGMENT_SHADER,`#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform sampler2D A,B,C;uniform float l[31];uniform vec2 t;
float z(vec2 d){return l[min(30,int(texture(C,u+d*t).r*31.875+.5))];}
void main(){float k=(z(vec2(0))*2.+z(vec2(3,0))+z(vec2(-3,0))+z(vec2(0,3))+z(vec2(0,-3)))/6.;vec3 a=texture(A,u).rgb,b=texture(B,u).rgb;o=vec4(mix(b,a,k),1);}`));
 g.linkProgram(P);g.useProgram(P);const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),g.STATIC_DRAW);const a=g.getAttribLocation(P,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);
 await pausa();for(const[i,m]of[on,off,id].entries()){g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,m);const f=i==2?g.NEAREST:g.LINEAR;for(const[k,w]of[[g.TEXTURE_MIN_FILTER,f],[g.TEXTURE_MAG_FILTER,f],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,w);g.uniform1i(g.getUniformLocation(P,'ABC'[i]),i);await pausa()}
 g.uniform2f(g.getUniformLocation(P,'t'),1/L,1/H);const loc=g.getUniformLocation(P,'l'),n=new Float32Array(31),alvo=new Float32Array(31),t0=new Float64Array(31).fill(1e15);let x=null;const mapa=()=>{if(!x){const c=document.createElement('canvas');c.width=L;c.height=H;x=c.getContext('2d',{willReadFrequently:true});x.drawImage(id,0,0)}return x};
 // cada luz pisca uma vez antes de firmar, como lâmpada de verdade
 const curva=t=>t<=0?0:t<.07?t/.07*.75:t<.15?.75-(t-.07)/.08*.5:Math.min(1,.25+(t-.15)/.4*.75);let ini=0,ocioso=0,fim=false;
 function pinta(){g.uniform1fv(loc,n);g.drawArrays(g.TRIANGLE_STRIP,0,4)}pinta();
 return{cv,L,H,
  comeca(agora,dur){ini=agora;alvo.fill(1);t0[30]=agora+250;const o=[...Array(30).keys()].map(i=>[i,(i%15)/15*.62+Math.random()*.38]).sort((a,b)=>a[1]-b[1]);o.forEach(([i],k)=>t0[i]=agora+650+Math.pow(k/29,.8)*(dur-1100));ocioso=agora+dur+2600},
  passo(agora,calmo){let mexeu=false;if(!ini)return false;
   if(calmo&&agora>ocioso){ocioso=agora+1700+Math.random()*1800;const ap=[...Array(30).keys()].filter(i=>!alvo[i]),i=ap.length>3||(ap.length&&Math.random()<.45)?ap[Math.random()*ap.length|0]:Math.random()*30|0;this.troca(i,agora)}
   for(let i=0;i<31;i++){const w=alvo[i]?curva((agora-t0[i])/1000):Math.max(0,1-(agora-t0[i])/260);if(Math.abs(w-n[i])>.002){n[i]=w;mexeu=true}}if(mexeu)pinta();return mexeu},
  troca(i,agora){alvo[i]=alvo[i]?0:1;t0[i]=agora},tudo(agora){for(let i=0;i<31;i++){if(!alvo[i]||t0[i]>agora){alvo[i]=1;t0[i]=agora+Math.random()*120}}ocioso=agora+3000},
  qual(px,py){if(px<0||py<0||px>=L||py>=H)return-1;const i=Math.round(mapa().getImageData(px|0,py|0,1,1).data[0]/8);return i<30?i:-1},acesas:()=>alvo.reduce((a,b)=>a+b,0)}
}
