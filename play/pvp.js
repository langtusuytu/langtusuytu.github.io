/* Tháp Spider: đánh rank với bot và chơi với bạn qua mạng. Hai máy cùng chạy một bộ luật với chung hạt ngẫu nhiên, chỉ gửi cho nhau lựa chọn. */
const Pvp={};{
const $=s=>document.querySelector(s),Q=new URLSearchParams(location.search),BAN='6';
const GIAY={tien:+Q.get('tien')||60,lieu:+Q.get('lieu')||45};
const K={jin:'jin','jin-sg':'jg',seki:'seki',miles:'mi',light:'ml',jonas:'jo',sieg:'sieg',phoenix:'px',norman:'nor',ichiharu:'ich',fynn:'fy',david:'dv','norman-ms':'nm','miles-gk':'mg'};
/* Nước đi đi qua các máy chủ MQTT công cộng, gửi cùng lúc qua cả ba, nên khác mạng vẫn chơi được và hỏng một máy chủ không sao. */
const may=Q.get('may'),MAY=may?may.split(',').map(x=>'ws://'+x):['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt'];
const DS=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),x=>(x%36).toString(36)).join(''),TOI=DS(12);
let ong=[],ban='',nghe=0,coNoi=false,nhip=0,batDauNoi=0,chu=false,ma='',trong=false,hetNoi=false,san=null;
/* hàng gửi có số thứ tự: nối lại thì gửi bù phần bên kia chưa nhận */
let gui=[],nhan=0;
let toi_=null,ho=null,dau_=false,dtTien=null,dtDung=null,dtMa=null,dtTienT=0,dtDungT=0,ckT={},ckH={},hen=0,gio=0;
const dh=$('#gio');
const man=n=>{for(const v of['Vp','Vd','Vt','Vn'])$('#'+v).hidden=v!==n};
const loi=t=>{$('#ploi').textContent=t||''};
const phat=o=>{const t=JSON.stringify({tu:TOI,den:ban,...o});for(const c of ong)if(c.connected)c.publish(kenh(),t)};
const kenh=()=>'busytavern-pvp/'+ma;
/* đánh rank: đối thủ là bot chạy trong Worker, nói chuyện bằng đúng các tin như người chơi qua mạng */
let bot=null;const send=m=>{if(bot){bot.postMessage(m);return}gui.push(m);phat({i:gui.length,m})};
Pvp.con=()=>!!bot||coNoi;
const tao5=()=>Array.from(crypto.getRandomValues(new Uint8Array(5)),x=>'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[x%31]).join('');
function trangThai(){const c=Pvp.con();$('#ptt').textContent=hetNoi||bot?'':trong?(c?`Phòng ${ma} · đã nối với đối thủ`:`Phòng ${ma} · mất kết nối, đang nối lại`):'';$('#ptt').classList.toggle('mat',trong&&!c&&!hetNoi);if(dau_&&S)Tran.ve()}
function nhanTin(d){
 if(!d||d.tu===TOI||(d.den&&d.den!==TOI))return;
 if(ban&&d.tu!==ban){if(chu&&d.chao&&!d.den){if(!gui.length&&!nhan&&!coNoi)ban=d.tu;else{const t=JSON.stringify({tu:TOI,den:d.tu,day:1});for(const c of ong)if(c.connected)c.publish(kenh(),t);return}}else return}
 if(d.day){if(!trong){dongNoi();vePhong();loi('Phòng này đã đủ 2 người.')}return}
 if(!ban){if(!d.chao||d.chu===chu)return;ban=d.tu}
 nghe=Date.now();if(!coNoi){coNoi=true;trangThai()}
 if(d.chao){if(d.chao!==BAN){loi('Hai máy đang mở hai bản khác nhau. Cả hai tải lại trang nhé.');return}
  if(d.hoi)chao(0);if(!trong){trong=true;loi('');chonDoi();trangThai()}
  if(d.nhan<gui.length&&!d.hoi)gui.slice(d.nhan).forEach((m,j)=>phat({i:d.nhan+j+1,m}));return}
 if(d.i!==nhan+1)return;nhan++;xuLy(d.m)}
const chao=h=>phat({chao:BAN,chu,nhan,hoi:h});
function dongNoi(){clearInterval(nhip);for(const c of ong)c.end(true);ong=[];coNoi=false;ban=''}
function mo(){dongNoi();batDauNoi=Date.now();
 ong=MAY.map(u=>{const c=mqtt.connect(u,{clientId:'bt_'+DS(14),reconnectPeriod:2500,connectTimeout:9000,keepalive:30});
  c.on('connect',()=>c.subscribe(kenh(),e=>{if(e||c.disconnecting)return;san?.();chao(1)}));c.on('error',()=>{});
  c.on('message',(_,p)=>{let d;try{d=JSON.parse(p)}catch{return}nhanTin(d)});return c});
 nhip=setInterval(()=>{if(hetNoi)return;if(!chu||ban)chao(1);
  if(coNoi&&Date.now()-nghe>12000){coNoi=false;trangThai()}
  if(!trong&&Date.now()-batDauNoi>12000){if(!ong.some(c=>c.connected))loi('Mạng này không ra được máy chủ trung gian. Thử tắt VPN hoặc đổi mạng nhé. Trang vẫn đang tự nối lại.');else if(!chu)loi('Chưa thấy người tạo phòng. Kiểm tra lại mã, và người kia phải đang mở trang. Trang vẫn đang tìm.');else loi('')}},2000)}
/* bậc kim loại, mỗi bậc 5 tầng */
const BAC=[['Đồng','dong'],['Bạc','bac'],['Vàng','vang'],['Bạch Kim','bk']],DINH=20,bac=t=>BAC[Math.min(3,(t-1)/5|0)],hai=n=>String(n).padStart(2,'0');
const R0={t:1,cao:1,thang:0,thua:0,dinh:0};let R={...R0},dong='';
try{const d=JSON.parse(localStorage.getItem('bt-rank'));if(d&&d.t>=1&&d.t<=DINH)R={...R0,...d}}catch{}
const luuR=()=>{try{localStorage.setItem('bt-rank',JSON.stringify(R))}catch{}};
const ten=t=>`Tầng ${hai(t)} · ${bac(t)[0]}`;
function veRank(){const b=bac(R.t);$('#rk .hh').className='hh '+b[1];$('#rk .hh b').textContent=hai(R.t);$('#rk .bacT').className='bacT '+b[1];$('#rk .bacT').textContent=b[0];$('#rk .tt').textContent=`Tầng ${hai(R.t)} / ${DINH}`;
 $('#thang').innerHTML=Array.from({length:DINH},(_,i)=>`<i class="${BAC[i/5|0][1]} ${i+1<R.t?'qua':i+1===R.t?'nay':''}"></i>`).join('');
 $('#rCao').textContent=ten(R.cao)+(R.dinh?` · lên đỉnh ${R.dinh} lần`:'');$('#rTT').textContent=R.thang+R.thua?`${R.thang} thắng, ${R.thua} thua`:'Chưa đấu trận nào';
 const m=$('#moc');m.className=b[1];m.style.top=46-(R.t-1)*34/(DINH-1)+'em';m.querySelector('span').textContent=`Tầng ${hai(R.t)}`}
/* khung chơi với bạn: 'dau' chưa vào phòng, 'cho' đang chờ người vào, 'tim' đang tìm phòng */
function vePhong(k){const o=$('#pg');loi('');
 if(k==='cho'){const l=location.origin+location.pathname+'?phong='+ma+(may?'&may='+may:'');o.innerHTML=`<p>Gửi mã này cho bạn của bạn</p><strong id="pma">${ma}</strong><button id="pcp" class="phu">Sao chép đường dẫn</button><p class="nho">Đang chờ người kia vào. Đừng đóng trang này.</p><button id="phuy" class="phu">Hủy phòng</button>`;
  $('#pcp').onclick=async e=>{try{await navigator.clipboard.writeText(l);e.target.textContent='Đã sao chép'}catch{e.target.replaceWith(Object.assign(document.createElement('input'),{value:l,readOnly:true}))}}}
 else if(k==='tim'||k==='tao')o.innerHTML=`<p>${k==='tao'?'Đang tạo phòng':'Đang tìm phòng'}</p>${k==='tim'?`<strong id="pma">${ma}</strong>`:''}<p class="nho">Thường mất vài giây.</p><button id="phuy" class="phu">Hủy</button>`;
 else{o.innerHTML=`<button id="ptao" class="vao"><span>Tạo phòng</span></button><p class="hoac"><span>hoặc</span></p><form id="pf"><label for="pnhap">Nhập mã phòng của bạn bè</label><input id="pnhap" maxlength="5" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="5 ký tự"><button id="pvao" class="phu">Vào phòng</button></form>`;
  $('#ptao').onclick=Pvp.taoPhong;$('#pf').onsubmit=e=>{e.preventDefault();Pvp.vaoPhong($('#pnhap').value)}}
 const h=$('#phuy');if(h)h.onclick=Pvp.huy;$('#rvao').disabled=!!k}
Pvp.taoPhong=()=>{chu=true;ma=tao5();vePhong('tao');let xong=false;san=()=>{if(xong)return;xong=true;vePhong('cho')};mo()};
Pvp.vaoPhong=m=>{const x=(m||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(x.length!==5){loi('Mã phòng gồm 5 ký tự.');return}ma=x;chu=false;san=null;vePhong('tim');mo()};
Pvp.huy=()=>{dongNoi();vePhong()};
/* về màn chính của tháp, bỏ hết trạng thái phòng hoặc trận cũ */
function veThap(){dongNoi();clearInterval(hen);dh.hidden=true;bot?.terminate();bot=null;gui=[];nhan=0;trong=hetNoi=dau_=false;toi_=ho=dtTien=dtDung=dtMa=null;S&&(S.over=S.over||'bo');Tran.stop();Ct.im();$('#cdoi').hidden=true;$('#plech').hidden=true;man('Vp');veRank();vePhong();trangThai();Nhac.choi('quan')}
Pvp.danhRank=()=>{chu=true;bot?.terminate();bot=new Worker('bot.js?v=6');bot.onmessage=e=>xuLy(e.data);bot.onerror=()=>{if(bot)hoi('Không tải được bot',"Kiểm tra mạng rồi thử lại.",[{ten:'Về tháp',chinh:1,lam:veThap}])};bot.postMessage({t:'mo',tang:R.t,tre:Q.get('tre')?+Q.get('tre'):1});chonDoi()};
/* hộp hỏi cùng kiểu với bảng Cài đặt */
const hop=$('#hoi');let cuF;
function hoi(t,p,nut){cuF=document.activeElement;hop.innerHTML=`<div class="cdk" role="dialog" aria-modal="true" aria-label="${t}"><h2>${t}</h2>${p?`<p>${p}</p>`:''}<div class="cdn">${nut.map((n,i)=>`<button data-n="${i}" class="${n.chinh?'vang':''}"><span>${n.ten}</span></button>`).join('')}</div></div>`;
 const v=['Vp','Vd','Vn','Vt'].find(v=>!$('#'+v).hidden);$('#'+v+' .box').append(hop);hop.hidden=false;hop.onclick=e=>{e.stopPropagation();const n=e.target.closest('[data-n]');if(!n)return;hop.hidden=true;cuF?.isConnected&&cuF.focus?.();nut[n.dataset.n].lam?.()};hop.querySelector('button').focus()}
hop.addEventListener('pointerdown',e=>e.stopPropagation());
/* chọn đội: mỗi người tự xếp, không thấy đội của nhau cho tới khi vào trận */
function chonDoi(){dau_=false;toi_=null;dungGio();Tran.stop();Ct.ve('chon-doi');man('Vd');Doi.che({n:0,ten:bot?ten(R.t):'Chơi với bạn',du:true,co:Object.keys(K),muon:[],goi:['jin','sieg','seki','phoenix','miles'],khoa:()=>''});$('#hd .ve').lastChild.textContent=bot?'Tháp Spider':'Rời phòng';$('#msg').textContent='Xếp đủ 5 người rồi bấm Xác nhận. '+(bot?'Đội của đối thủ chỉ lộ ra khi vào trận.':'Đối thủ không thấy đội của bạn cho tới khi vào trận.');$('#ok').disabled=false;$('#cdoi').hidden=true;Nhac.choi('quan')}
globalThis.vaoAi=()=>{if(toi_)return;const t=Doi.doiAi().map(k=>K[k]);skills2();toi_={doi:t,chieu:Object.fromEntries(heroes(t,true).map(u=>[u.kind,u.skills]))};send({t:'doi',...toi_});$('#cdoi').hidden=false;vao()};
globalThis.vaoTran=globalThis.vaoAi;
const skills2=()=>{SK=skills()};
function vao(){if(!toi_||!ho)return;if(chu){const hat=crypto.getRandomValues(new Uint32Array(1))[0]|0;send({t:'bd',hat});batDau(hat)}}
function batDau(hat){const h=ho;ho=null;dau_=true;dtTien=dtDung=dtMa=null;ckT={};ckH={};$('#cdoi').hidden=true;Ct.im();daTinh=false;kq='';man('Vt');Tran.pvp(toi_.doi,h.doi,{chu,hat,chieu:h.chieu});toi_=null;Nhac.vaoTran();trangThai();Pvp.batDauLuot()}
/* đồng hồ */
const dungGio=()=>{clearInterval(hen);hen=0;dh.hidden=true};
function demGio(s,ten,xong){dungGio();gio=Date.now()+s*1000;const v=()=>{const c=Math.max(0,Math.ceil((gio-Date.now())/1000));dh.innerHTML=`<b>${c}</b><span>${ten}</span>`;dh.classList.toggle('gap',c<=10);if(!c){dungGio();xong()}};dh.hidden=false;v();hen=setInterval(v,250)}
const cho=t=>{dungGio();dh.hidden=false;dh.classList.remove('gap');dh.innerHTML=`<span>${t}</span>`};
const ri=n=>Math.floor(Math.random()*n);
/* hết giờ Tiền duyên: máy chọn thay */
function chonThay(){Tran.boChon();let g=0;while(S.phase===1&&!S.cho&&g++<80){const us=alive('ta').filter(canPick),u=us[ri(us.length)];if(!u)break;const i=ri(3),s=S.slots[u.id][i],lv=s.lanh?[1,9][ri(2)]:null;S.tgtWait=null;if(pickSlot(u.id,i,lv,null,LOAI[ri(3)]))continue;const w=S.tgtWait;if(!w)continue;const d=w.mode==='dual'?dualT(u):w.mode==='ally'?alive('ta').filter(t=>supR(u,t)):reachSk(u,s.sk);S.tgtWait=null;if(d.length)pickSlot(u.id,i,lv,d[ri(d.length)].id,LOAI[ri(3)])}Tran.noi('Hết giờ: máy chọn Tiền duyên thay bạn.');Tran.ve()}
/* mỗi đầu lượt, sau khi diễn hoạt xong */
Pvp.batDauLuot=()=>{if(S.over)return;const d=dau();ckT[S.turn]=d.h;send({t:'ck',l:S.turn,h:d.h});soKhop(S.turn);S.dt.xong=!!dtTien;demGio(GIAY.tien,'Tiền duyên',chonThay);Tran.ve()};
function soKhop(l){if(ckT[l]!=null&&ckH[l]!=null&&ckT[l]!==ckH[l]){$('#plech').hidden=false;$('#plech').textContent=`Hai máy bị lệch nhau từ lượt ${l}. Chụp màn hình và nhật ký trận gửi cho Vinh nhé.`}}
Pvp.tienXong=()=>{send({t:'tien',l:S.turn,p:guiDi()});cho('Chờ đối thủ chọn Tiền duyên');Tran.noi('Đã chọn xong Tiền duyên. Chờ đối thủ.');setTimeout(khaiMon_,0)};
function khaiMon_(){if(!dau_||S.over||S.phase!==1||!S.cho||!dtTien)return;const p=dtTien;dtTien=null;dungGio();vaoKhaiMon(p);if(S.res?.song)return;
 S.dt.xong=true;Tran.ve();Tran.noi('Khai Môn: đã lộ Căn của hai Tiền duyên đối thủ. Liều tiếp, hoặc bấm nút kiếm để dừng.');demGio(GIAY.lieu,'Liều',()=>{Tran.boChon();S.tgtWait=null;stopLieu();Tran.ve()});if(dtDung)giao()}
Pvp.dung=()=>{send({t:'dung',l:S.turn,p:guiDi()});cho('Chờ đối thủ Liều xong');Tran.noi('Đã dừng. Chờ đối thủ.');setTimeout(giao,0)};
function giao(){if(!dau_||S.over||S.phase!==3||!S.cho||!dtDung)return;const p=dtDung;dtDung=null;dungGio();Tran.noi('Lật Nghiệp.');vaoGiaoChien(p)}
/* hóa Ma Thần: chọn chỗ dịch chuyển, gửi cho bên kia; bên kia biến hình thì chờ họ chọn */
Pvp.hoiMa=()=>demGio(20,'Chọn chỗ dịch chuyển',()=>Tran.chonCho(0));
Pvp.guiMa=p=>{dungGio();send({t:'ma',l:S.turn,p:p||0})};
Pvp.nhanMa=()=>{if(dtMa==null){if(!hen)cho('Chờ đối thủ dịch chuyển');return null}const p=dtMa;dtMa=null;dungGio();return p};
/* báo số lần Liều mỗi khi chọn thêm */
{const p0=pickSlot;pickSlot=function(...a){const l=S.phase===3,r=p0(...a);if(r&&l)send({t:'lieu',l:S.turn,k:S.picks.ta.filter(p=>!p.tien).length});return r}}
function xuLy(m){switch(m.t){
 case'doi':ho=m;if(!dau_&&!bot)$('#ptt').textContent=`Phòng ${ma} · đối thủ đã xếp xong đội`;vao();break;
 case'bd':batDau(m.hat);break;
 case'ck':ckH[m.l]=m.h;if(dau_)soKhop(m.l);break;
 case'tien':dtTien=m.p;if(S.turn===m.l&&S.phase===1){S.dt.xong=true;Tran.ve();khaiMon_()}break;
 case'lieu':if(S.turn===m.l){S.dt.lieu=m.k;if(!Tran.dangBan())Tran.ve()}break;
 case'dung':dtDung=m.p;if(S.turn===m.l){S.dt.lieu=m.p.filter(p=>!p.tien).length;S.dt.dung=true;if(!Tran.dangBan())Tran.ve();giao()}break;
 case'ma':dtMa=m.p||0;break;
 case'hang':if(!dau_||S.over)break;S.over='win';S.xin=1;Tran.ket();break;
 case'thoi':hetNoi=true;dungGio();trangThai();if(!dau_||!S.over)hoi('Đối thủ đã rời phòng','',[{ten:'Về tháp',chinh:1,lam:veThap}]);else $('#ptt').textContent='Đối thủ đã rời phòng.';break}}
Pvp.dauHang=()=>{if(S.over)return;send({t:'hang'});S.over='lose';S.xin=1;Tran.ket()};
Pvp.thuDut=b=>ong.forEach(c=>b?c.end(true):c.reconnect());
/* kết quả rank: thắng lên 1 tầng, thua xuống 1 tầng, hòa giữ nguyên */
let daTinh=false,kq='';
Pvp.het=()=>{dungGio();if(!bot||daTinh||!['win','lose','hoa'].includes(S.over))return;daTinh=true;const cu=R.t;
 if(S.over==='win'){R.thang++;if(cu===DINH)R.dinh++;else R.t++}else if(S.over==='lose'){R.thua++;R.t=Math.max(1,cu-1)}R.cao=Math.max(R.cao,R.t);luuR();
 const doiB=bac(cu)!==bac(R.t);kq=`<p class="rkq ${bac(R.t)[1]}">${S.over==='win'?cu===DINH?'Chinh phục đỉnh tháp':(doiB?`Thăng bậc ${bac(R.t)[0]}! `:'')+'Lên '+ten(R.t):R.t===cu?'Giữ '+ten(R.t):'Xuống '+ten(R.t)}</p>`};
Pvp.kq=()=>kq;Pvp.nut=()=>bot?['Đấu tiếp','Về tháp']:['Chọn đội, đấu lại','Rời phòng'];
Pvp.dauLai=()=>{if(bot)Pvp.danhRank();else if(hetNoi)hoi('Đối thủ đã rời phòng','',[{ten:'Về tháp',chinh:1,lam:veThap}]);else chonDoi()};
Pvp.roi=()=>{if(bot||hetNoi){veThap();return}send({t:'thoi'});setTimeout(veThap,250)};
Tran.leave=Pvp.roi;
globalThis.den=n=>{const c=n==='nhan-vat';man(c?'Vn':'Vd');if(c)Ct.noi();else Ct.im()};document.querySelectorAll('#hd [data-ve]').forEach(b=>b.onclick=e=>{e.stopPropagation();if(bot)veThap();else hoi('Rời phòng?','Người kia sẽ phải tìm phòng khác.',[{ten:'Ở lại',chinh:1},{ten:'Rời phòng',lam:Pvp.roi}])});
$('#rvao').onclick=Pvp.danhRank;
addEventListener('beforeunload',e=>{if(dau_&&S&&!S.over&&!hetNoi)e.preventDefault()});
document.body.classList.add('kh');globalThis.Pvp=Pvp;
/* từ bản đồ mang sang: đội hình, chiêu kế thừa */
try{const d=JSON.parse(sessionStorage.getItem('bt-doi'));if(d){Ghep.set(d.ghep);Doi.set(d.doi)}}catch{}
const giu=()=>{try{sessionStorage.setItem('bt-doi',JSON.stringify({ghep:Ghep.get(),doi:Doi.get()}))}catch{}};addEventListener('pagehide',giu);
const raNgoai=n=>location.href='index.html#'+n;
document.querySelector('#nav').onclick=e=>{const b=e.target.closest('button');if(b)raNgoai(b.dataset.n)};document.querySelectorAll('#nav button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n==='chon-ai'));
$('#dau .ve').onclick=()=>raNgoai('chon-ai');$('#tcd').onclick=()=>Caidat.mo($('#tp'),{dong:()=>{},nut:[{ten:'Đóng',chinh:1}]});
let phong_='';try{phong_=Q.get('phong')||sessionStorage.getItem('bt-phong')||''}catch{phong_=Q.get('phong')||''}
let mo12=location.hash==='#mo';try{mo12=mo12||localStorage.getItem('bt-qua')==='12'}catch{}
if(!mo12){try{if(phong_)sessionStorage.setItem('bt-phong',phong_)}catch{}location.replace('index.html#chon-ai')}
else{veThap();if(phong_){try{sessionStorage.removeItem('bt-phong')}catch{}history.replaceState(null,'',location.pathname+(may?'?may='+may:'')+location.hash);Pvp.vaoPhong(phong_)}}

}
