/* Cổng thế giới: danh sách bên trái, một cổng xoáy bên phải. Thêm thế giới mới = thêm một dòng vào CG. */
{
const hm=document.querySelector('#hm'),$=s=>hm.querySelector(s),ho=$('#ho'),nen=$('#nen'),cx=$('#xoay'),qc=$('#qc');
/* a: màu viền; g: gradient tên (sáng, đậm); mau: ba màu xoáy; f: tên file ảnh; tam: tâm cắt tranh theo chiều ngang */
const CG=[
{ten:'Băng nguyên',f:'bang',a:'#a6deff',g:['#f3fbff','#5fb8ff'],tam:.52,mau:[[.012,.045,.13],[.07,.36,.78],[.74,.93,1]]},
{ten:'Thành Hoàng Kim',f:'vang',a:'#ffcf82',g:['#fff7dc','#f2ae33'],tam:.585,mau:[[.12,.05,.01],[.80,.50,.12],[1,.92,.62]]},
{ten:'Thành Hắc Nguyệt',f:'tim',a:'#d9a5ff',g:['#faefff','#b06dff'],tam:.61,mau:[[.06,.012,.14],[.43,.13,.82],[.92,.76,1]]}];
const tinh=matchMedia('(prefers-reduced-motion:reduce)');
let chon=1,chay=false,ban=false,gl=null,U,mo=0,mau=CG[1].mau.map(x=>[...x]);
nen.innerHTML=CG.map(c=>`<img src="nh-${c.f}.jpg" alt="">`).join('');
$('#ds').innerHTML=CG.map((c,i)=>`<div class="tg" style="--a:${c.a};--g1:${c.g[0]};--g2:${c.g[1]}"><button class="cn" data-i="${i}"><img src="tg-${c.f}.jpg" alt=""><span><small>Cổng 0${i+1}</small><b>${c.ten}</b></span></button></div>`).join('');
function ve(){const c=CG[chon];nen.querySelectorAll('img').forEach((x,i)=>x.classList.toggle('on',i===chon));hm.querySelectorAll('.cn').forEach((x,i)=>x.setAttribute('aria-pressed',i===chon));const d=$('#ds'),x=d.children[chon];if(x.offsetTop<d.scrollTop)d.scrollTop=x.offsetTop;else if(x.offsetTop+x.offsetHeight>d.scrollTop+d.clientHeight)d.scrollTop=x.offsetTop+x.offsetHeight-d.clientHeight;if(document.activeElement?.matches('.cn'))x.firstChild.focus();
 $('#qc h3').textContent=c.ten;for(const[k,v]of[['--a',c.a],['--g1',c.g[0]],['--g2',c.g[1]]])hm.style.setProperty(k,v)}
function doi(i){if(ban)return;chon=(i+CG.length)%CG.length;ve();if(tinh.matches){mau=CG[chon].mau;to(4)}}
/* Xoáy WebGL; tranh thế giới lộ ra khi mo từ 0 đến 1 */
const VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}',FS=`precision highp float;uniform vec2 R;uniform vec4 G;uniform float K,T,M,B;uniform vec3 C0,C1,C2;uniform sampler2D W;uniform float X,A;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n(p)*.52+n(p*2.1+7.)*.27+n(p*4.7+3.)*.14+n(p*9.6)*.07;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
void main(){vec2 q=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);float w=G.y-G.x,H=G.w-G.z;vec2 c=vec2((G.x+G.y)*.5,G.z+H*.47),e=vec2(q.x-c.x,q.y);
float sp=G.z+K,d=e.y<sp?(1.-length(vec2(e.x/(w*.5),(e.y-sp)/K)))*min(K,w*.5):w*.5-abs(e.x);d=min(d,G.w-q.y);if(d<-1.)discard;
vec2 p=(q-c)/(w*.5);float r=length(p*vec2(1.,.86)),a=atan(p.y*.86,p.x);
vec2 u=rot(2.3*log(1.+r*2.6)-T*.32)*(p*vec2(1.,.86));float f=n(u*1.5+vec2(sin(T*.11),cos(T*.09)))*.68+n(u*3.1+5.)*.32,f2=n(u*3.6+9.);vec2 so=rot(-T*.05)*p*vec2(1.,.86);float bui=fb(so*3.+20.);
float ph=a+2.5*log(1.+r*3.4)-T*.42+(f-.5)*1.5;float b1=pow(.5+.5*cos(2.*ph),2.6),b2=pow(.5+.5*cos(6.*ph+f2*2.6+r*2.),5.),b3=pow(.5+.5*cos(14.*ph+f*6.),6.);
float L=(.13+.66*b1+.26*b2*(.4+b1)+.16*b3)*(.35+.7*f+.75*bui)*smoothstep(-.02,.42,r)+.16*exp(-abs(r-.12)*10.);
vec3 v=mix(C0,C1,clamp(L*1.25,0.,1.));v=mix(v,C2,smoothstep(.62,1.5,L)*.75);
vec2 g=so*15.;vec2 gi=floor(g);float s=h(gi+3.);vec2 o=fract(g)-.5-.55*(vec2(h(gi),h(gi+7.))-.5);v+=C2*1.5*step(.72,s)*smoothstep(.05+.13*fract(s*37.),.0,length(o))*(.35+.65*sin(T*1.7+s*60.)*sin(T*1.7+s*60.));
float Rm=M*2.6,edge=r+(f-.5)*.34*(1.-M);float m=smoothstep(Rm+.02,Rm-.16,edge)*step(.001,M);
vec2 t=vec2(X+(q.x-c.x)/H,(q.y-G.z)/H);vec2 tw=(rot((1.-M)*2.4*exp(-r*.8))*(t-vec2(X,.47)))+vec2(X,.47);tw+=.0016*vec2(sin(T*1.1+t.y*24.),cos(T*.9+t.x*20.));
vec3 pic=texture2D(W,clamp(tw,.002,.998)).rgb;vec3 o3=mix(v*B,pic,m);
o3+=C2*.9*exp(-abs(edge-Rm+.07)*13.)*(1.-M)*step(.001,M);
o3+=C2*(exp(-max(d,0.)/3.)*.75+exp(-max(d,0.)/22.)*.28)*mix(B,1.,M);
float al=mix(A,1.,m);vec3 lop=mix(v*(.12+1.15*max(v.r,max(v.g,v.b)))+C2*exp(-abs(edge-Rm+.07)*13.)*step(.001,M)*(1.-M),o3,m);gl_FragColor=vec4(mix(lop,o3,step(.99,A)),max(al,step(.99,A)))*smoothstep(-1.,1.,d);}`;
function dung(){gl=cx.getContext('webgl',{premultipliedAlpha:true,alpha:true});if(!gl)return;const P=gl.createProgram();
 for(const[t,c]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const x=gl.createShader(t);gl.shaderSource(x,c);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(x));gl=null;return}gl.attachShader(P,x)}
 gl.linkProgram(P);gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 U={};for(const k of['R','G','K','T','M','B','C0','C1','C2','W','X','A'])U[k]=gl.getUniformLocation(P,k);
 CG.forEach((c,i)=>{const im=new Image;c.t=gl.createTexture();const nap=s=>{gl.bindTexture(gl.TEXTURE_2D,c.t);if(s)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,s);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,1,1,0,gl.RGB,gl.UNSIGNED_BYTE,new Uint8Array(3));for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b)};nap();im.onload=()=>{try{nap(im)}catch{gl=null;cx.hidden=true}};im.src=`tg-${c.f}.jpg`})}
function to(s){if(!gl)return;const Y=cx.height,[l,r,t,b]=[.5886*1650,.793*1650,(.1755*61.9-.5)/61.4*Y,(.7215*61.9-.5)/61.4*Y];
 gl.viewport(0,0,1650,Y);gl.disable(gl.SCISSOR_TEST);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.SCISSOR_TEST);gl.scissor(l-3|0,Y-b-3|0,r-l+7|0,b-t+7|0);
 gl.uniform2f(U.R,1650,Y);gl.uniform4f(U.G,l,r,t,b);gl.uniform1f(U.K,(b-t)*.326);gl.uniform1f(U.T,s);gl.uniform1f(U.M,mo*mo*(3-2*mo));gl.uniform1f(U.B,1);gl.uniform1f(U.A,.3);gl.uniform1f(U.X,CG[chon].tam);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,CG[chon].t);gl.uniform1i(U.W,0);mau.forEach((x,j)=>gl.uniform3fv(U['C'+j],x));gl.drawArrays(gl.TRIANGLES,0,3)}
let cu=0;function vong(n){if(!chay)return;requestAnimationFrame(vong);if(n-cu<30)return;const dt=Math.min(.1,(n-cu)/1000);cu=n;mo=ban?Math.min(1,mo+dt/.95):0;mau=mau.map((x,j)=>x.map((v,k)=>v+(CG[chon].mau[j][k]-v)*Math.min(1,dt*6)));to(n/1000)}
/* Viễn chinh: xoáy mở, rồi lao vào cổng */
let h1,h2;function qua(){if(ban)return;if(tinh.matches){den('doi-hinh');return}ban=true;qc.inert=true;h1=setTimeout(()=>{hm.classList.add('qua');ho.style.transform='scale(3.4)';h2=setTimeout(()=>den('doi-hinh'),860)},gl?1150:0)}
function lai(){clearTimeout(h1);clearTimeout(h2);ban=false;mo=0;qc.inert=false;hm.classList.remove('qua');ho.style.transition='none';ho.style.transform='';ho.offsetWidth;ho.style.transition=''}
hm.addEventListener('click',e=>{const t=s=>e.target.closest(s);let b;if(b=t('.cn'))doi(+b.dataset.i);else if(b=t('.mt'))doi(chon+ +b.dataset.b);else if(t('[data-qua]'))qua()});
addEventListener('keydown',e=>{if(!chay&&!tinh.matches||hm.offsetParent===null)return;if(/^Arrow(Right|Down)$/.test(e.key))doi(chon+1);else if(/^Arrow(Left|Up)$/.test(e.key))doi(chon-1);else return;e.preventDefault()});
let co=false;
globalThis.Ham={chay(b){if(b&&!co){co=true;dung()}if(!b)lai();const c=chay;chay=b&&!tinh.matches;if(chay&&!c)requestAnimationFrame(vong);if(b&&tinh.matches){mau=CG[chon].mau;to(4)}}};
ve();
}
