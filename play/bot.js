/* Bot đánh rank. Chạy trong Worker như một máy khách: chỉ nhận đúng tin mà một người chơi qua mạng nhận,
   không đọc số Nghiệp, chiêu hay mục tiêu của người chơi trước khi Lật Nghiệp.
   Cách nghĩ: thử nhiều cách chọn trên bản sao của trận, đoán ngẫu nhiên phần đối thủ đang giấu, giữ cách có kết quả trung bình tốt nhất. */
const taoMay=(src,moc)=>{const g={Pvp:moc,KETHUA:{}};return new Function('globalThis','KETHUA',src+`
;return{tranMoi,vaoKhaiMon,vaoGiaoChien,guiDi,dau,pickSlot,canPick,alive,reachSk,dualT,supR,stopLieu,sumN,goc,lat,rng,heroes,SKS:()=>SK||(SK=skills()),
dat(s,h){S=s;hat=h|0;LOG=[];EV=[];goiQ=[];burstQ=[];bayDan=null;chung=false},choMa,dichCho,tiepLuot,U,get S(){return S}}`)(g,g.KETHUA)};
const KIEU=['jin','jg','seki','mi','ml','jo','sieg','px','nor','ich','fy','dv','nm','mg'],BANSAO={jin:['jg'],jg:['jin'],mi:['ml','mg'],ml:['mi','mg'],mg:['mi','ml'],nor:['nm'],nm:['nor']};
const ri=n=>Math.floor(Math.random()*n),lay=a=>a[ri(a.length)];
const doiNgau=()=>{const k=[...KIEU],t=[];while(t.length<5){const x=k.splice(ri(k.length),1)[0];for(const z of BANSAO[x]||[]){const i=k.indexOf(z);if(i>=0)k.splice(i,1)}t.push(x)}
 const xa={mi:1,nor:1,ml:1,px:1,jo:1,dv:1,fy:1,nm:1},truoc={ich:-1,sieg:-1,jin:-1};return t.sort((a,b)=>(xa[a]||truoc[a]||0)-(xa[b]||truoc[b]||0))};
/* tầng 1 đến 20: khon = tỉ lệ nước đi có suy nghĩ, C = số cách đem ra thử, R = số lần thử mỗi cách */
const muc=t=>{const x=Math.max(0,Math.min(1,(t-1)/19));return{khon:.1+.9*x,C:Math.round(3+17*x),R:Math.round(3+13*x)}};
function taoBot(src,tang,gui){
 const M=taoMay(src,{tienXong(){},dung(){}}),Q=taoMay(src,{tienXong(){},dung(){}}),{khon,C,R}=muc(tang);
 let toi=null,ho=null,dt=null,dg=null,het=false;M.choMa(true);
 /* mọi cách bấm hợp lệ lúc này */
 const cach=X=>{const o=[],K=X.SKS();for(const u of X.alive('ta').filter(X.canPick))X.S.slots[u.id].forEach((s,i)=>{const sk=K[s.sk],L=s.lanh&&X.S.phase===1?[1,9]:[null];
  let T;if(sk.kind==='dual')T=X.dualT(u);else if(sk.kind==='ally')T=X.alive('ta').filter(t=>X.supR(u,t));else if(['single','multi'].includes(sk.kind)||s.sk==='MLT'&&u.ql>=5)T=X.reachSk(u,s.sk);
  if(T&&!T.length){if(sk.kind==='single')return;T=null}for(const l of L)for(const t of T||[null])for(const b of s.sk==='TCA'&&t?['Tham','San','Si']:[null])o.push([u.id,i,l,t&&t.id,b])});return o};
 const bam=(X,c)=>{X.S.tgtWait=null;if(X.pickSlot(...c))return true;const w=X.S.tgtWait;if(!w)return false;X.S.tgtWait=null;return X.pickSlot(c[0],c[1],c[2],w.tgt||null,lay(['Tham','San','Si']))};
 const ngau=X=>{for(let g=0;g<40&&!X.S.cho;g++){const c=cach(X);if(!c.length){const u=lay(X.alive('ta').filter(X.canPick));if(!u)return false;for(let i=0;i<3;i++)if(X.pickSlot(u.id,i,X.S.slots[u.id][i].lanh?1:null,null))return true;continue}if(bam(X,lay(c)))return true}return false};
 /* đoán lựa chọn của đối thủ; can = Căn hai Tiền duyên đã lộ (nếu có) */
 const doan=can=>{const S=Q.S,K=Q.SKS(),o=[],es=Q.alive('dich');let vong=[],tot=0;const dich=12+ri(6),nT=can?can.length:S.dichMong?1:2;
  while(o.length<5){if(!vong.length)vong=[...es].sort(()=>Math.random()-.5);let u=vong.shift(),k=u.skills;const tien=o.length<nT;
   if(can&&tien){const q=[u,...vong].find(x=>x.skills.some(s=>K[s].can===can[o.length]));if(q){u=q;k=u.skills.filter(s=>K[s].can===can[o.length])}vong=vong.filter(x=>x!==u)}
   const id=lay(k),sk=K[id],n=Q.rng(...sk.range);let T=null;
   if(sk.kind==='dual')T=Q.dualT(u);else if(sk.kind==='ally')T=Q.alive('dich').filter(t=>Q.supR(u,t));else if(sk.kind==='single'||sk.kind==='multi')T=Q.reachSk(u,id);
   const t=T?lay(T):u;tot+=n;o.push({u:Q.lat(u.id),sk:id,n,tien,lanh:false,target:t?Q.lat(t.id):null,tpos:t?t.pos:null,...(id==='TCA'?{loai:lay(['Tham','San','Si'])}:{}),...(sk.kind==='dual'?{mat:t&&t.side===u.side?'ban':'dich'}:{})});
   if(!tien&&tot>=dich||tien&&o.length>=nT&&tot>=dich)break}
  return o};
 const diem=()=>{const S=Q.S;if(S.over==='win')return 9;if(S.over==='lose')return-9;if(S.over==='hoa')return 0;let d=(S.duyenMong?-.18:0)+(S.dichMong?.18:0);
  for(const u of S.units){const s=u.side==='ta'?1:-1;d+=s*(u.hp>0?.6+u.hp/u.maxhp+Math.min(.3,(u.shield||0)/u.maxhp)*.6-(u.stun>0?.18:0)-(u.bleed||0)*.02-(u.thieu||0)*.025+((u.dinh||0)+(u.nhiet||0)+(u.mui||0)+(u.no||0)+(u.quyet||0)+(u.ma?16:u.an||0))*.015:0)}return d};
 const chep=()=>JSON.parse(JSON.stringify(M.S));
 const lieuNot=T=>{let g=0;while(!Q.S.cho&&g++<8){if(Q.sumN('ta')>=T){Q.stopLieu();break}if(!ngau(Q)){Q.stopLieu();break}}};
 const ketLuot=can=>{const d=doan(can);Q.vaoGiaoChien(d);return diem()};
 function thuTien(dau_){Q.dat(chep(),ri(2**31));for(const c of dau_)if(!bam(Q,c))return null;while(!Q.S.cho)if(!ngau(Q))return null;const d=doan();const t=Q.S.turn;Q.vaoKhaiMon(d.filter(p=>p.tien));if(Q.S.turn!==t||Q.S.over)return diem();lieuNot(13+ri(4));
  Q.vaoGiaoChien(d);return diem()}
 function nghiTien(){const co=cach(M);if(!co.length)return null;const con=2-M.S.picks.ta.length;let tot=null,max=-99;const thu=co.sort(()=>Math.random()-.5).slice(0,C*(con>1?1:1.3)|0);
  for(const c of thu){let s=0,n=0;for(let r=0;r<R;r++){const d=thuTien([c]);if(d!=null){s+=d;n++}}if(n&&s/n>max){max=s/n;tot=c}}return tot}
 function nghiLieu(can){const tong=M.sumN('ta'),co=cach(M).sort(()=>Math.random()-.5).slice(0,C);let tot=null,max=-99;
  const cham=(c,m)=>{let s=0,n=0;for(let r=0;r<m;r++){Q.dat(chep(),ri(2**31));if(c){if(!bam(Q,c))continue;if(!Q.S.cho)lieuNot(13+ri(4))}else Q.stopLieu();s+=ketLuot(can);n++}return n?s/n:-99};
  max=cham(null,R*3);for(const c of co){const d=cham(c,R);if(d>max){max=d;tot=c}}
  /* kiểm lại cách tốt nhất với đứng yên bằng nhiều lần thử hơn, tránh ăn may */
  if(tot&&cham(tot,R*3)<cham(null,R*3))tot=null;return tot}
 const canHo=()=>M.S.picks.dich.filter(p=>p.tien).map(p=>M.SKS()[p.sk].can);
 /* từng bước của một lượt, người gọi quyết định khi nào chạy bước kế */
 const B={
  /* vừa hóa Ma Thần: bot lùi về cuối hàng, chỗ ít địch với tới nhất. Trả về vị trí, 0 là đứng yên */
  choNgoi(){const id=(M.S.hoaMa||[]).find(i=>M.U(i).side==='ta');return id?Math.max(...M.alive('ta').map(x=>x.pos)):null},
  maDich(){return (M.S.hoaMa||[]).find(i=>M.U(i).side==='dich')||null},
  xongMa(ta,ho){const a=(M.S.hoaMa||[]).find(i=>M.U(i).side==='ta'),b=B.maDich();if(a&&ta)M.dichCho(a,ta);if(b&&ho)M.dichCho(b,ho);M.tiepLuot()},
  doi(){const t=doiNgau();toi={doi:t,chieu:Object.fromEntries(M.heroes(t,true).map(u=>[u.kind,u.skills]))};M.SKS();return toi},
  vao(h,hat,chu=false){for(const X of[M,Q])X.tranMoi(toi.doi,h.doi,{chu,hat,chieu:h.chieu})},
  tien(){while(!M.S.cho&&M.S.phase===1){const c=Math.random()<khon?nghiTien():null;if(!c||!bam(M,c))if(!ngau(M))break}return M.guiDi()},
  /* trả về true nếu Liều thêm, false nếu dừng */
  lieu(){if(M.S.cho)return false;let c;if(Math.random()<khon)c=nghiLieu(canHo());else c=M.sumN('ta')>=12+ri(5)?null:lay(cach(M))||null;if(c&&bam(M,c))return true;M.stopLieu();return false},
  M};
 return B}
if(typeof module!=='undefined')module.exports={taoBot,taoMay,doiNgau};
else{
 let B,ho=null,dt=null,dg=null,dm=null,cho_=null,hen=0,tre=1;const src=fetch(new URL('pvp-luat.js?v=6',self.location)).then(r=>r.text());
 const gui=m=>postMessage(m),S=()=>B.M.S,cho=(a,b,f)=>{clearTimeout(hen);hen=setTimeout(f,(a+Math.random()*(b-a))*tre)};
 /* hết lượt: nếu có người hóa Ma Thần thì hai bên trao đổi chỗ dịch chuyển rồi mới sang lượt */
 const xongLuot=()=>{const M=B.M;if(!M.S.hoaMa?.length||M.S.over){moLuot();return}const p=B.choNgoi();if(p!=null)gui({t:'ma',l:M.S.turn,p});cho_=p||0;tiepMa()};
 const tiepMa=()=>{if(cho_==null||B.maDich()&&dm==null)return;const a=cho_,b=dm||0;cho_=dm=null;B.xongMa(a,b);moLuot()};
 const moLuot=()=>{if(S().over)return;gui({t:'ck',l:S().turn,h:B.M.dau().h});cho(1500,4500,()=>{const p=B.tien();gui({t:'tien',l:S().turn,p});khaiMon()})};
 const khaiMon=()=>{if(!dt||!S().cho||S().phase!==1)return;const p=dt,l=S().turn;dt=null;B.M.vaoKhaiMon(p);if(S().turn!==l||S().over||S().hoaMa?.length){dg=null;xongLuot();return}buocLieu()};
 const buocLieu=()=>cho(900,2400,()=>{const l=S().turn,them=B.lieu();if(them)gui({t:'lieu',l,k:S().picks.ta.filter(p=>!p.tien).length});if(S().cho){gui({t:'dung',l,p:B.M.guiDi()});giao()}else buocLieu()});
 const giao=()=>{if(!dg||S().phase!==3||!S().cho)return;const p=dg;dg=null;B.M.vaoGiaoChien(p);xongLuot()};
 onmessage=async e=>{const m=e.data;
  if(m.t==='mo'){tre=m.tre??1;B=taoBot(await src,m.tang);gui({t:'doi',...B.doi()})}
  else if(m.t==='doi')ho=m;else if(m.t==='bd'){dt=dg=dm=cho_=null;B.vao(ho,m.hat);moLuot()}
  else if(m.t==='ma'){dm=m.p||0;tiepMa()}
  else if(m.t==='tien'){dt=m.p;if(B.M.S.turn===m.l)khaiMon()}
  else if(m.t==='dung'){dg=m.p;if(B.M.S.turn===m.l)giao()}
  else if(m.t==='hang'||m.t==='thoi')clearTimeout(hen)}}
