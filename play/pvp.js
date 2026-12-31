/* Đấu 2 người qua mạng (bản thử cho nhóm). Hai máy cùng chạy một bộ luật với chung hạt ngẫu nhiên, chỉ gửi cho nhau lựa chọn. */
const Pvp={};{
const $=s=>document.querySelector(s),Q=new URLSearchParams(location.search),BAN='2';
const GIAY={tien:+Q.get('tien')||60,lieu:+Q.get('lieu')||45};
const K={jin:'jin','jin-sg':'jg',seki:'seki',miles:'mi',light:'ml',jonas:'jo',sieg:'sieg',phoenix:'px',norman:'nor',ichiharu:'ich',fynn:'fy',david:'dv'};
/* Nước đi đi qua các máy chủ MQTT công cộng, gửi cùng lúc qua cả ba, nên khác mạng vẫn chơi được và hỏng một máy chủ không sao. */
const may=Q.get('may'),MAY=may?may.split(',').map(x=>'ws://'+x):['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt'];
const DS=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),x=>(x%36).toString(36)).join(''),TOI=DS(12);
let ong=[],ban='',nghe=0,coNoi=false,nhip=0,batDauNoi=0,chu=false,ma='',trong=false,hetNoi=false,san=null;
/* hàng gửi có số thứ tự: nối lại thì gửi bù phần bên kia chưa nhận */
let gui=[],nhan=0;
let toi_=null,ho=null,dau_=false,dtTien=null,dtDung=null,dtTienT=0,dtDungT=0,ckT={},ckH={},hen=0,gio=0;
const phong=$('#Vp'),pg=$('#pg'),dh=$('#gio');
const man=n=>{for(const v of['Vp','Vd','Vt','Vn'])$('#'+v).hidden=v!==n};
const loi=t=>{$('#ploi').textContent=t||''};
const phat=o=>{const t=JSON.stringify({tu:TOI,den:ban,...o});for(const c of ong)if(c.connected)c.publish(kenh(),t)};
const kenh=()=>'busytavern-pvp/'+ma;
const send=m=>{gui.push(m);phat({i:gui.length,m})};
Pvp.con=()=>coNoi;
const tao5=()=>Array.from(crypto.getRandomValues(new Uint8Array(5)),x=>'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[x%31]).join('');
function trangThai(){const c=Pvp.con();$('#ptt').textContent=hetNoi?'':trong?(c?`Phòng ${ma} · đã nối với đối thủ`:`Phòng ${ma} · mất kết nối, đang nối lại`):'';$('#ptt').classList.toggle('mat',trong&&!c);if(dau_&&S)Tran.ve()}
function nhanTin(d){
 if(!d||d.tu===TOI||(d.den&&d.den!==TOI))return;
 if(ban&&d.tu!==ban){if(chu&&d.chao&&!d.den){if(!gui.length&&!nhan&&!coNoi)ban=d.tu;else{const t=JSON.stringify({tu:TOI,den:d.tu,day:1});for(const c of ong)if(c.connected)c.publish(kenh(),t);return}}else return}
 if(d.day){if(!trong){dongNoi();loi('Phòng này đã đủ 2 người.');nutPhong(true);$('#pvao').textContent='Vào phòng'}return}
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
const nutPhong=b=>document.querySelectorAll('#pg button,#pg input').forEach(e=>e.disabled=!b);
Pvp.taoPhong=()=>{chu=true;ma=tao5();loi('');nutPhong(false);let xong=false;san=()=>{if(xong)return;xong=true;loi('');
 const l=location.origin+location.pathname+'?phong='+ma+(may?'&may='+may:'');pg.innerHTML=`<p>Gửi mã này cho người kia:</p><strong id="pma">${ma}</strong><button id="pcp">Sao chép đường dẫn</button><p class="nho">Đang chờ người kia vào. Đừng đóng trang này.</p>`;$('#pcp').onclick=async e=>{try{await navigator.clipboard.writeText(l);e.target.textContent='Đã sao chép'}catch{e.target.replaceWith(Object.assign(document.createElement('input'),{value:l,readOnly:true}))}}};mo()};
Pvp.vaoPhong=m=>{ma=(m||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(ma.length!==5){loi('Mã phòng gồm 5 ký tự.');return}chu=false;san=null;loi('');nutPhong(false);$('#pvao').disabled=false;$('#pvao').textContent='Đang nối… (bấm để hủy)';mo()};
Pvp.huy=()=>{dongNoi();loi('');nutPhong(true);$('#pvao').textContent='Vào phòng'};
/* chọn đội: mỗi người tự xếp, không thấy đội của nhau cho tới khi vào trận */
function chonDoi(){dau_=false;toi_=null;dungGio();Tran.stop();Ct.ve('chon-doi');man('Vd');Doi.che({n:0,ten:'Đấu 2 người',du:true,co:Object.keys(K),muon:[],goi:['jin','sieg','seki','phoenix','miles'],khoa:()=>''});$('#hd .ve').lastChild.textContent='Rời phòng';$('#msg').textContent='Xếp đủ 5 người rồi bấm Xác nhận. Đối thủ không thấy đội của bạn cho tới khi vào trận.';$('#ok').disabled=false;$('#cdoi').hidden=true;Nhac.choi('quan')}
globalThis.vaoAi=()=>{if(toi_)return;const t=Doi.doiAi().map(k=>K[k]);skills2();toi_={doi:t,chieu:Object.fromEntries(heroes(t,true).map(u=>[u.kind,u.skills]))};send({t:'doi',...toi_});$('#cdoi').hidden=false;vao()};
globalThis.vaoTran=globalThis.vaoAi;
const skills2=()=>{SK=skills()};
function vao(){if(!toi_||!ho)return;if(chu){const hat=crypto.getRandomValues(new Uint32Array(1))[0]|0;send({t:'bd',hat});batDau(hat)}}
function batDau(hat){const h=ho;ho=null;dau_=true;dtTien=dtDung=null;ckT={};ckH={};$('#cdoi').hidden=true;Ct.im();man('Vt');Tran.pvp(toi_.doi,h.doi,{chu,hat,chieu:h.chieu});toi_=null;Nhac.vaoTran();trangThai();Pvp.batDauLuot()}
/* đồng hồ */
const dungGio=()=>{clearInterval(hen);hen=0;dh.hidden=true};
function demGio(s,ten,xong){dungGio();gio=Date.now()+s*1000;const v=()=>{const c=Math.max(0,Math.ceil((gio-Date.now())/1000));dh.innerHTML=`<b>${c}</b><span>${ten}</span>`;dh.classList.toggle('gap',c<=10);if(!c){dungGio();xong()}};dh.hidden=false;v();hen=setInterval(v,250)}
const cho=t=>{dungGio();dh.hidden=false;dh.classList.remove('gap');dh.innerHTML=`<span>${t}</span>`};
const ri=n=>Math.floor(Math.random()*n);
/* hết giờ Tiền duyên: máy chọn thay */
function chonThay(){Tran.boChon();let g=0;while(S.phase===1&&!S.cho&&g++<80){const us=alive('ta').filter(canPick),u=us[ri(us.length)];if(!u)break;const i=ri(3),s=S.slots[u.id][i],lv=s.lanh?[1,9][ri(2)]:null;S.tgtWait=null;if(pickSlot(u.id,i,lv,null))continue;const w=S.tgtWait;if(!w)continue;const d=w.mode==='dual'?dualT(u):w.mode==='ally'?alive('ta').filter(t=>supR(u,t)):reachSk(u,s.sk);S.tgtWait=null;if(d.length)pickSlot(u.id,i,lv,d[ri(d.length)].id)}Tran.noi('Hết giờ: máy chọn Tiền duyên thay bạn.');Tran.ve()}
/* mỗi đầu lượt, sau khi diễn hoạt xong */
Pvp.batDauLuot=()=>{if(S.over)return;const d=dau();ckT[S.turn]=d.h;send({t:'ck',l:S.turn,h:d.h});soKhop(S.turn);S.dt.xong=!!dtTien;demGio(GIAY.tien,'Tiền duyên',chonThay);Tran.ve()};
function soKhop(l){if(ckT[l]!=null&&ckH[l]!=null&&ckT[l]!==ckH[l]){$('#plech').hidden=false;$('#plech').textContent=`Hai máy bị lệch nhau từ lượt ${l}. Chụp màn hình và nhật ký trận gửi cho Vinh nhé.`}}
Pvp.tienXong=()=>{send({t:'tien',l:S.turn,p:guiDi()});cho('Chờ đối thủ chọn Tiền duyên');Tran.noi('Đã chọn xong Tiền duyên. Chờ đối thủ.');setTimeout(khaiMon_,0)};
function khaiMon_(){if(!dau_||S.over||S.phase!==1||!S.cho||!dtTien)return;const p=dtTien;dtTien=null;dungGio();vaoKhaiMon(p);if(S.res?.song)return;
 S.dt.xong=true;Tran.ve();Tran.noi('Khai Môn: đã lộ Căn của hai Tiền duyên đối thủ. Liều tiếp, hoặc bấm nút kiếm để dừng.');demGio(GIAY.lieu,'Liều',()=>{Tran.boChon();S.tgtWait=null;stopLieu();Tran.ve()});if(dtDung)giao()}
Pvp.dung=()=>{send({t:'dung',l:S.turn,p:guiDi()});cho('Chờ đối thủ Liều xong');Tran.noi('Đã dừng. Chờ đối thủ.');setTimeout(giao,0)};
function giao(){if(!dau_||S.over||S.phase!==3||!S.cho||!dtDung)return;const p=dtDung;dtDung=null;dungGio();Tran.noi('Lật Nghiệp.');vaoGiaoChien(p)}
/* báo số lần Liều mỗi khi chọn thêm */
{const p0=pickSlot;pickSlot=function(...a){const l=S.phase===3,r=p0(...a);if(r&&l)send({t:'lieu',l:S.turn,k:S.picks.ta.filter(p=>!p.tien).length});return r}}
function xuLy(m){switch(m.t){
 case'doi':ho=m;if(!dau_)$('#ptt').textContent=`Phòng ${ma} · đối thủ đã xếp xong đội`;vao();break;
 case'bd':batDau(m.hat);break;
 case'ck':ckH[m.l]=m.h;if(dau_)soKhop(m.l);break;
 case'tien':dtTien=m.p;if(S.turn===m.l&&S.phase===1){S.dt.xong=true;Tran.ve();khaiMon_()}break;
 case'lieu':if(S.turn===m.l){S.dt.lieu=m.k;if(!Tran.dangBan())Tran.ve()}break;
 case'dung':dtDung=m.p;if(S.turn===m.l){S.dt.lieu=m.p.filter(p=>!p.tien).length;S.dt.dung=true;if(!Tran.dangBan())Tran.ve();giao()}break;
 case'hang':if(!dau_||S.over)break;S.over='win';S.xin=1;Tran.ket();break;
 case'thoi':hetNoi=true;dungGio();$('#plech').hidden=false;$('#plech').textContent='Đối thủ đã rời phòng.';trangThai();break}}
Pvp.dauHang=()=>{if(S.over)return;send({t:'hang'});S.over='lose';S.xin=1;Tran.ket()};
Pvp.thuDut=b=>ong.forEach(c=>b?c.end(true):c.reconnect());
Pvp.het=()=>dungGio();
Pvp.dauLai=()=>hetNoi?Pvp.roi():chonDoi();
Pvp.roi=()=>{send({t:'thoi'});hetNoi=true;setTimeout(()=>location.href=location.pathname+(may?'?may='+may:''),200)};
Tran.leave=Pvp.roi;
globalThis.den=n=>{const c=n==='nhan-vat';man(c?'Vn':'Vd');if(c)Ct.noi();else Ct.im()};document.querySelectorAll('#hd [data-ve]').forEach(b=>b.onclick=e=>{e.stopPropagation();if(confirm('Rời phòng?'))Pvp.roi()});
$('#ptao').onclick=Pvp.taoPhong;$('#pf').onsubmit=e=>{e.preventDefault();ong.length?Pvp.huy():Pvp.vaoPhong($('#pnhap').value)};
addEventListener('beforeunload',e=>{if(dau_&&S&&!S.over&&!hetNoi)e.preventDefault()});
document.body.classList.add('kh');man('Vp');Am.nap?.();
if(Q.get('phong')){$('#pnhap').value=Q.get('phong');Pvp.vaoPhong(Q.get('phong'))}
globalThis.Pvp=Pvp;
}
