/* Đấu 2 người qua mạng (bản thử cho nhóm). Hai máy cùng chạy một bộ luật với chung hạt ngẫu nhiên, chỉ gửi cho nhau lựa chọn. */
const Pvp={};{
const $=s=>document.querySelector(s),Q=new URLSearchParams(location.search),BAN='1';
const GIAY={tien:+Q.get('tien')||60,lieu:+Q.get('lieu')||45};
const K={jin:'jin','jin-sg':'jg',seki:'seki',miles:'mi',light:'ml',jonas:'jo',sieg:'sieg',phoenix:'px',norman:'nor',ichiharu:'ich',fynn:'fy',david:'dv'};
const may=Q.get('may'),cfg=may?{host:may.split(':')[0],port:+may.split(':')[1],path:'/',secure:false}:{};
let peer=null,noi=null,chu=false,ma='',trong=false,hetNoi=false,henNoi;
/* hàng gửi có số thứ tự: nối lại thì gửi bù phần bên kia chưa nhận */
let gui=[],nhan=0;
let toi_=null,ho=null,dau_=false,dtTien=null,dtDung=null,dtTienT=0,dtDungT=0,ckT={},ckH={},hen=0,gio=0;
const phong=$('#Vp'),pg=$('#pg'),dh=$('#gio');
const man=n=>{for(const v of['Vp','Vd','Vt','Vn'])$('#'+v).hidden=v!==n};
const loi=t=>{$('#ploi').textContent=t||''};
const send=m=>{gui.push(m);if(noi?.open)noi.send({i:gui.length,m})};
Pvp.con=()=>!!noi?.open;
const tao5=()=>Array.from(crypto.getRandomValues(new Uint8Array(5)),x=>'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[x%31]).join('');
function trangThai(){const c=Pvp.con();$('#ptt').textContent=hetNoi?'':trong?(c?`Phòng ${ma} · đã nối với đối thủ`:`Phòng ${ma} · mất kết nối, đang nối lại`):'';$('#ptt').classList.toggle('mat',trong&&!c);if(dau_&&S)Tran.ve()}
function gan(c){if(noi&&noi!==c)try{noi.close()}catch{}noi=c;
 c.on('open',()=>{c.send({chao:BAN,nhan});clearTimeout(henNoi);loi('');if(!trong){trong=true;chonDoi()}trangThai()});
 c.on('data',d=>{if(d.chao){if(d.chao!==BAN){loi('Hai máy đang mở hai bản khác nhau. Cả hai tải lại trang nhé.');return}gui.slice(d.nhan).forEach((m,j)=>c.send({i:d.nhan+j+1,m}));return}
  if(d.i!==nhan+1)return;nhan++;xuLy(d.m)});
 const dut=()=>{if(noi!==c)return;trangThai();if(!chu&&trong&&!hetNoi){clearTimeout(henNoi);henNoi=setTimeout(goi,1500)}};
 c.on('close',dut);c.on('error',dut)}
function goi(){if(hetNoi||noi?.open)return;if(peer.disconnected&&!peer.destroyed)peer.reconnect();try{gan(peer.connect('busytavern-pvp-'+ma,{reliable:true}))}catch{}clearTimeout(henNoi);henNoi=setTimeout(goi,8000)}
const LOI={'unavailable-id':'Mã phòng vừa bị trùng, bấm Tạo phòng lại nhé.','peer-unavailable':'Không thấy phòng này. Kiểm tra lại mã, và người tạo phòng phải đang mở trang.','browser-incompatible':'Trình duyệt này không hỗ trợ nối trực tiếp. Dùng Chrome hoặc Edge nhé.'};
function mo(id){peer=id?new Peer(id,cfg):new Peer(cfg);
 peer.on('error',e=>{if(e.type==='peer-unavailable'&&trong)return;loi(LOI[e.type]||'Không nối được tới dịch vụ kết nối. Kiểm tra mạng rồi thử lại.');if(!trong){clearTimeout(henNoi);nutPhong(true)}});
 peer.on('disconnected',()=>{if(!hetNoi&&!peer.destroyed)setTimeout(()=>{if(!peer.destroyed&&peer.disconnected)peer.reconnect()},2000)})}
const nutPhong=b=>document.querySelectorAll('#pg button,#pg input').forEach(e=>e.disabled=!b);
Pvp.taoPhong=()=>{chu=true;ma=tao5();loi('');nutPhong(false);peer?.destroy();mo('busytavern-pvp-'+ma);
 peer.on('open',()=>{const l=location.origin+location.pathname+'?phong='+ma+(may?'&may='+may:'');pg.innerHTML=`<p>Gửi mã này cho người kia:</p><strong id="pma">${ma}</strong><button id="pcp">Sao chép đường dẫn</button><p class="nho">Đang chờ người kia vào. Đừng đóng trang này.</p>`;$('#pcp').onclick=async e=>{try{await navigator.clipboard.writeText(l);e.target.textContent='Đã sao chép'}catch{e.target.replaceWith(Object.assign(document.createElement('input'),{value:l,readOnly:true}))}}});
 peer.on('connection',c=>{if(trong&&noi?.open){c.on('open',()=>c.close());return}gan(c)})};
Pvp.vaoPhong=m=>{ma=(m||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(ma.length!==5){loi('Mã phòng gồm 5 ký tự.');return}chu=false;loi('');nutPhong(false);$('#pvao').textContent='Đang nối…';peer?.destroy();mo();peer.on('open',()=>{if(!trong&&!noi)goi()})};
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
Pvp.thuDut=()=>noi?.close();
Pvp.het=()=>dungGio();
Pvp.dauLai=()=>hetNoi?Pvp.roi():chonDoi();
Pvp.roi=()=>{send({t:'thoi'});hetNoi=true;setTimeout(()=>location.href=location.pathname+(may?'?may='+may:''),200)};
Tran.leave=Pvp.roi;
globalThis.den=n=>{const c=n==='nhan-vat';man(c?'Vn':'Vd');if(c)Ct.noi();else Ct.im()};document.querySelectorAll('#hd [data-ve]').forEach(b=>b.onclick=e=>{e.stopPropagation();if(confirm('Rời phòng?'))Pvp.roi()});
$('#ptao').onclick=Pvp.taoPhong;$('#pf').onsubmit=e=>{e.preventDefault();Pvp.vaoPhong($('#pnhap').value)};
addEventListener('beforeunload',e=>{if(dau_&&S&&!S.over&&!hetNoi)e.preventDefault()});
document.body.classList.add('kh');man('Vp');Am.nap?.();
if(Q.get('phong')){$('#pnhap').value=Q.get('phong');Pvp.vaoPhong(Q.get('phong'))}
globalThis.Pvp=Pvp;
}
