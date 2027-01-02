/* Bảng Cài đặt dùng chung: 'sanh' (Thoát game) và 'tran' (tạm dừng, Bỏ trận). */
{
const el=document.createElement('div');el.id='cd';el.hidden=true;let vol=80,nv=60,dongF,cu;try{const n=localStorage.getItem('bt-nhac');if(n!=null&&+n>=0&&+n<=100)nv=+n;const v=+localStorage.getItem('bt-vol');if(localStorage.getItem('bt-vol')!=null&&v>=0&&v<=100)vol=v}catch{}
const $=s=>el.querySelector(s);
function mo(cho,o){Am.dung();dongF=o.dong;cu=document.activeElement;cho.parentNode.append(el);
 el.innerHTML=`<div class="cdk" role="dialog" aria-modal="true" aria-label="Cài đặt"><button class="dg" aria-label="Đóng"></button><h2>Cài đặt</h2>
${[['Âm thanh','vol',vol],['Nhạc nền','nhac',nv]].map(([t,k,v])=>`<label class="cdd"><span>${t}</span><input type="range" data-am="${k}" min="0" max="100" value="${v}" style="--v:${v}%"><output>${v}</output></label>`).join('')}
${o.chat==null?'':`<label class="cdd"><span>Hiện trò chuyện</span><input type="checkbox" ${o.chat?'checked':''}></label>`}
<div class="cdn">${o.nut.map((n,i)=>`<button data-n="${i}" class="${n.chinh?'vang':''}"><span>${n.ten}</span></button>`).join('')}</div></div>`;
 el.hidden=false;$('.dg').focus();el.O=o}
function dong(){if(el.hidden)return;Am.tiep();el.hidden=true;const f=dongF;dongF=null;cu?.isConnected&&cu.focus?.();f?.()}
el.addEventListener('click',e=>{e.stopPropagation();const n=e.target.closest('[data-n]');if(e.target===el||e.target.closest('.dg'))dong();else if(n){const f=el.O.nut[n.dataset.n].lam;dong();f?.()}});
el.addEventListener('input',e=>{if(e.target.type==='range'){const v=+e.target.value,n=e.target.dataset.am==='nhac';if(n)nv=v;else{vol=v;Am.vol()}e.target.style.setProperty('--v',v+'%');e.target.nextElementSibling.textContent=v;try{localStorage.setItem(n?'bt-nhac':'bt-vol',v)}catch{}}else el.O.doiChat?.(e.target.checked)});
el.addEventListener('pointerdown',e=>e.stopPropagation());
addEventListener('keydown',e=>{if(el.hidden)return;e.stopPropagation();if(e.key==='Escape')dong()},true);
/* Âm thanh: am-<mã>.mp3. DAI = lúc nói xong câu (ms); trận chờ tới lúc đó mới sang chiêu kế, phần đuôi nhỏ dần thì nhường câu sau. Thêm tiếng: thêm file và một dòng vào DAI. */
const DAI={ICT:3460,ICS:3290,ICK:2980,'mvp-ichiharu':4320,'MLI':2420,'MLS':2520,'MLT':2120,'MLX':3000,'mvp-light':4920,'sanh-light':6280,'SGI':3300,'SGS':2820,'SGT':3200,'mvp-jin-sg':7860,'CC':2000,'JC':3160,'JS':1980,'JT':2000,'NK':2060,'TA':2360,'mvp-jonas':1760,'mvp-sieg':3200,'FYI':2520,'FYS':2440,'FYT':2820,'mvp-fynn':1880,'DVI':3660,'DVS':3840,'DVT':2960,'JK':4620,'mvp-david':9160,CHR:3880,CHS:3260,CHT:3380,CHX:2900,CNI:2740,CNS:2520,CNT:2820,HCB:4700,HCK:2060,HCT:3840,HFI:2380,HFS:2500,HFT:2840,SNI:2780,SNS:2140,SNT:3200,VVU:1540,'LPT':3820,'LSA':1280,'LSI':2920,'LTH':1700,'HS':2680,'HTA':2120,'HV':2020,'KIC':2360,'LDI':3360,'LT':1260,'LZ':3940,'NB':2200,'NT':3400,'NV':3040,'TL':420,'VT':2540,'sanh-jin':5900,'mvp-jin':7200,'mvp-miles':3340,'mvp-norman':3200,'mvp-seki':5120,'thua-seki':3180},kho={},keu=new Set(),keuX=new Set();
/* Hiệu ứng chiêu: sx-<mã>.mp3, lớp riêng nằm dưới lời thoại, được phép chồng nhau */
const SX='BIEN SGT SGS SGI xRONG REH MTM TBX THA THU NBA TPH VMA BUD BUV BUX CC CHR CHS CHT CNI CNS CNT CX CXL DDT DM DM2 DVI DVS DVT FYI FYS FYT GB HC HCB HCD HCK HCT HCV HCX HFI HFS HFT HS HTA HV ICK ICS ICT JC JK JS JT KIC LDI LH LK LPT LSA LSI LT LTH LZ MLI MLS MLT MO NB NH NK NTH NV PD PDL PHG PHN PHT RMI RMT RPM RTH RWI RWS SET SNI SNS SNT TA TBS TBT TD TEN TK TL TVS TVT VBD VBV VBX VT XTI XTS xCAU xDAM xDAO xLONG xLUA xMAU xVUOT'.split(' '),TO_SX=.62,khoX={};
const layX=k=>{if(!khoX[k]){const a=khoX[k]=new Audio(`sx-${k}.mp3`);a.preload='auto'}return khoX[k]};
const lay=k=>{if(!kho[k]){const a=kho[k]=new Audio(`am-${k}.mp3`);a.preload='auto'}return kho[k]};
globalThis.Am={nap(){for(const k in DAI)if(k.length<4)lay(k);for(const k of SX)if(k[0]==='x'||/^(TEN|PDL?|PHT|TK|SET|NTH|BU[VDX]|NBA|TPH|VMA|THA|THU|TBX)$/.test(k))layX(k)},
 /* giờ thật, vì đồng hồ trận khựng lại ở mỗi cú trúng */
 hen(ms,k,r){const d=this.dot;setTimeout(()=>{if(d===this.dot&&!this.ngung)this.sx(k,r)},ms)},dot:0,ngung:0,
 tai(L){for(const k of L)if(SX.includes(k))layX(k)},
 sx(k,r=1){k=({GKT:'ICT',GKS:'SNI',GKI:'SNT',DHC:'CHT',HQP:'CHS',TCA:'VBX'})[k]||k;if(!vol||!SX.includes(k))return;const a=layX(k).cloneNode();a.volume=vol/100*TO_SX;a.playbackRate=r;keuX.add(a);a.onended=a.onerror=()=>keuX.delete(a);a.play()?.catch(()=>{if(!a.dung)keuX.delete(a)})},co:k=>k in DAI,
 phat(k,r=1){if(!(k in DAI)||!vol)return null;this.thoi(260);const a=lay(k).cloneNode(),h={a,k,r,t0:Date.now(),bo:0,
   xong:()=>h.bo||a.ended||a.currentTime*1000>=DAI[k]||(!a.currentTime&&!a.dung&&Date.now()-h.t0>2500)};
  a.volume=vol/100;a.playbackRate=r;keu.add(h);const het=()=>{h.bo=1;keu.delete(h)};a.onended=a.onerror=het;a.play()?.catch(e=>{if(!a.dung)het()});return h},
 dai:k=>DAI[k]||0,
 nho(h,ms){keu.delete(h);h.bo=1;const a=h.a,v=a.volume,n=8;let i=0;const t=setInterval(()=>{if(++i>=n){clearInterval(t);a.pause()}else a.volume=v*(1-i/n)},ms/n)},
 thoi(ms=200){for(const h of[...keu])this.nho(h,ms)},tat(){this.dot++;this.ngung=0;this.thoi(80);for(const a of keuX)a.pause();keuX.clear()},
 vol(){for(const h of keu)h.a.volume=vol/100;for(const a of keuX)a.volume=vol/100*TO_SX},
 dung(){this.ngung=1;for(const a of[...[...keu].map(h=>h.a),...keuX]){a.dung=1;a.pause()}},tiep(){this.ngung=0;for(const h of keu)if(h.a.dung){h.a.dung=0;h.a.play()?.catch(()=>{h.bo=1})}for(const a of keuX)if(a.dung){a.dung=0;a.play()?.catch(()=>keuX.delete(a))}}};
addEventListener('pointerdown',()=>Am.nap(),{once:true,capture:true});
/* Nhạc nền, hai kiểu:
   - vòng: nhac-<bài>.mp3 có 0,5 giây đệm ở đầu và cuối; phát từ DEM, chạy tới DEM+hết thì quay về DEM+ve, đúng từng mẫu.
   - bai: cả bài hát dài, phát thẳng từ file cho nhẹ máy; tới giây `noi` (đuôi đang ngân) thì lượt sau vào chồng lên.
   Tự hạ xuống khi có người nói hoặc mở Cài đặt. Trình duyệt chỉ cho phát sau lần bấm đầu tiên. */
const BAI={quan:{to:.62,noi:107.17},tran:{to:.5,ve:0,het:85.714263},lance:{to:.56,ve:40,het:104}},DEM=.5,nh={};let ctx,bai='',ngheDuoc=false;
const am=k=>{const a=new Audio(`nhac-${k}.mp3`);a.preload='auto';a.volume=0;return a};
const nap1=k=>{if(nh[k])return nh[k];const b=nh[k]={k,g:0},B=BAI[k];b.cho=(async()=>{if(B.noi){b.hai=[am(k),am(k)];b.i=0;return}try{const r=await fetch(`nhac-${k}.mp3`);if(!r.ok)throw 0;b.buf=await ctx.decodeAudioData(await r.arrayBuffer())}catch{b.a=am(k)}})();return b};
const vong=(t,B)=>t<B.het?t:B.ve+(t-B.het)%(B.het-B.ve);
const chay=async(k,lai)=>{const b=nap1(k),B=BAI[k];await b.cho;if(bai!==k)return;
 if(b.hai){if(lai){b.hai[b.i].currentTime=0}b.hai[b.i].play()?.catch(()=>{})}
 else if(b.buf){if(b.s&&!lai)return;b.s?.stop();b.gn?.disconnect();b.gn=ctx.createGain();b.gn.gain.value=0;b.gn.connect(ctx.destination);const s=b.s=ctx.createBufferSource(),tu=b.tu||0;s.buffer=b.buf;s.loop=true;s.loopStart=DEM+B.ve;s.loopEnd=DEM+B.het;s.connect(b.gn);s.start(0,DEM+tu);b.t0=ctx.currentTime-tu;b.tu=0;b.g=0}
 else{if(lai||!b.a.currentTime)b.a.currentTime=DEM;b.a.play()?.catch(()=>{})}};
globalThis.Nhac={choi(k,lai){if(bai===k&&!lai)return;const cu=bai;bai=k;if(ngheDuoc&&k)chay(k,lai||cu!==k&&k!=='quan')},
 vaoTran(lai){this.choi(S.units.some(u=>u.id==='la')?'lance':'tran',lai)},im(){bai=''},
 get:()=>({bai,ds:Object.values(nh).map(b=>[b.k,b.hai?'bai':b.buf?'webaudio':'audio',+b.g.toFixed(3),b.hai?b.hai.map(a=>[a.paused,+a.currentTime.toFixed(1)]):b.s?+vong(ctx.currentTime-b.t0,BAI[b.k]).toFixed(1):0])}),nh};
setInterval(()=>{if(!ngheDuoc)return;const an=document.hidden;if(ctx){if(an&&ctx.state==='running')ctx.suspend();else if(!an&&ctx.state==='suspended')ctx.resume()}
 for(const b of Object.values(nh)){const B=BAI[b.k],nay=b.k===bai,dich=an||!nay?0:nv/100*B.to*(keu.size?.42:1)*(el.hidden?1:.7);
  b.g+=(dich-b.g)*(dich<b.g?.16:.09);if(Math.abs(dich-b.g)<.002)b.g=dich;
  if(b.hai){const v=Math.min(1,b.g);for(const a of b.hai)a.volume=v;if(!b.g&&!nay||an){for(const a of b.hai)a.pause()}
   else if(nay){let a=b.hai[b.i];if(a.currentTime>=B.noi){b.i^=1;a=b.hai[b.i];a.currentTime=0}if(a.paused)a.play()?.catch(()=>{})}}
  else if(b.gn){b.gn.gain.setTargetAtTime(b.g,ctx.currentTime,.05);if(!b.g&&b.s&&!nay){b.s.stop();b.s=null}}
  else if(b.a){b.a.volume=Math.min(1,b.g);if(b.a.currentTime>=DEM+B.het)b.a.currentTime-=B.het-B.ve;if(!b.g&&!nay||an)b.a.pause();else if(b.a.paused&&nay)b.a.play()?.catch(()=>{})}}},80);
const moTieng=()=>{if(ngheDuoc)return;ngheDuoc=true;const A=window.AudioContext||window.webkitAudioContext;ctx=A&&new A();ctx?.resume?.();if(bai)chay(bai,1);for(const k of new Set([bai||'quan','quan','tran']))nap1(k);removeEventListener('pointerup',moTieng,true);removeEventListener('keydown',moTieng,true)};
addEventListener('pointerup',moTieng,true);addEventListener('keydown',moTieng,true);
/* Tiếng nút bấm: nut-<tên>.mp3, kho riêng nên đổi màn không bị cắt. Nghe chung một chỗ, không phải gắn vào từng nút */
const khoN={};for(const k of 'doi tran em bai chinh chon dat khong kiem mo nhan ve'.split(' ')){khoN[k]=new Audio(`nut-${k}.mp3`);khoN[k].preload='auto'}
let nutT=0;
Am.nut=(k,r=1)=>{const t=performance.now();if(!vol||!khoN[k]||(t-nutT<35&&k!=='dat'))return;nutT=t;const a=khoN[k].cloneNode();a.volume=Math.min(1,vol/100*.8);a.playbackRate=r;a.play()?.catch(()=>{})};
const loaiNut=t=>{const b=t.closest?.('button,[role=button],summary,input[type=checkbox],[data-c],[data-u],[data-f],[data-b],.chong,.tn');if(!b)return'';const d=b.dataset;
 if(b.matches('.lock,.no,.off,[aria-disabled=true]'))return'khong';
 if(b.closest('#bt')&&!b.closest('#cd')){if(d.f!=null)return'kiem';if(d.c!=null)return'bai';if(d.u!=null)return'chon'}
 if(b.matches('[data-ve],[data-x],.ve,.dg,.dong,.cl,.huy'))return've';
 if(b.matches('[data-vao]')&&/đội hình/.test(b.textContent))return'doi';
 if(b.matches('#ok,[data-vao],[data-o=again],[data-o=next]')||/^Đánh lại$/.test(b.textContent.trim()))return'tran';/* mọi nút đưa vào trận */
 if(b.matches('#ok,.vao,.gold,.vang,[data-qua],[data-to],[data-ham],[data-vao],.gate'))return'chinh';
 if(b.closest('#Vd')||b.matches('.mt'))return'em';/* đội hình bấm nhiều nên dùng tiếng mềm */
 if(b.matches('summary,.chong,.tg,.more,.lat,.banner,[data-p],[data-a]'))return'mo';
 if(b.matches('.tn,.mt,.dc,.cn,[aria-pressed],[data-j],[data-pb],[data-v],input'))return'chon';
 return'nhan'};
Am.loai=loaiNut;
addEventListener('click',e=>{const k=loaiNut(e.target);if(k)Am.nut(k)},true);
addEventListener('change',e=>{if(e.target.type==='range')Am.nut('chon')},true);
globalThis.Caidat={mo,dong,xoa(){el.hidden=true;dongF=null}};
}
