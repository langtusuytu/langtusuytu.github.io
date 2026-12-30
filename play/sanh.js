/* Sảnh: nền video, các bảng mẫu theo thiết kế BusyTavern_Live. */
{
const lb=document.querySelector('#lb'),$=s=>lb.querySelector(s),phu=$('.phu'),vid=$('video'),so=n=>n.toLocaleString('vi-VN');
let vang=125600,ruby=2480,bia=80,do_=[],tin=['Miles · Có ai đi ải cùng không?'],dd=false,thu=false,ban=false,mo=null;
const TEN=['Hồ sơ người chơi','Bia (thể lực)','Vàng','Ruby','Hộp thư','Cài đặt','Chiêu mộ','Điểm danh','Sự kiện','Nhiệm vụ','Trò chuyện thế giới','Túi đồ','Cửa hàng','Bạn bè','Bang hội'];
const L=(a,b='',h)=>`<div class="line">${h?`<img src="${h}" alt="">`:''}${a}<span>${b}</span></div>`,A=(t,k)=>`<button class="gold" data-l="${k}"><span>${t}</span></button>`,NM='norman-nc-s.webp';
const bang=i=>[
()=>L('Jin','Cấp 28')+L('Máy chủ','S01 · Busy Tavern')+L('Kinh nghiệm','640 / 1.000'),
()=>L('Thể lực',bia+' / 100')+(bia<100&&ruby>=20?A('Thêm bia · 20 Ruby','bia'):''),
()=>L('Vàng',so(vang))+A('Đến cửa hàng','p12'),
()=>L('Ruby',so(ruby))+A('Điểm danh','p7'),
()=>L('Quà chào mừng',thu?'Đã nhận':'1.000 vàng')+(thu?'':A('Nhận quà','thu')),
()=>'',
()=>L('Norman · Ninja Clan','50%',NM)+L('Miles, Jonas, Sieg','Mỗi người 16,67%')+(do_.length?L('Vừa nhận',do_.at(-1)):'')+(ruby>=100?A('Chiêu mộ · 100 Ruby','quay'):''),
()=>L('Quà hôm nay',dd?'Đã nhận':'100 Ruby')+(dd?'':A('Nhận thưởng','dd')),
()=>L('Tăng tỉ lệ · Norman','★★★★★',NM)+A('Chiêu mộ','p6'),
()=>L('Điểm danh hôm nay',dd?'Hoàn thành':'0 / 1')+L('Chiêu mộ một lần',do_.length?'Hoàn thành':'0 / 1')+(dd?'':A('Điểm danh','p7')),
()=>tin.slice(-4).map(m=>L(m)).join('')+'<form><input required maxlength="50" placeholder="Nhập tin nhắn" aria-label="Tin nhắn"><button class="gold"><span>Gửi</span></button></form>',
()=>L('Vàng',so(vang))+L('Ruby',so(ruby))+L('Lượt chiêu mộ',do_.length)+[...new Set(do_)].map(t=>L(t,'×'+do_.filter(x=>x===t).length)).join(''),
()=>L('Bia đầy bình','20 Ruby')+L('Lượt chiêu mộ','100 Ruby')+A('Mua bia','p1')+' '+A('Chiêu mộ','p6'),
()=>L('Miles','Trực tuyến','miles-s.webp')+L('Seki','Ngoại tuyến','seki-s.webp')+L('Jonas',ban?'Trực tuyến':'Lời mời','jonas-s.webp')+(ban?'':A('Đồng ý kết bạn','ban')),
()=>L('Busy Tavern','3 thành viên')+L('Jin','Bang chủ','jin-s.webp')+L('Miles','Thành viên','miles-s.webp')+L('Seki','Thành viên','seki-s.webp')][i]();
const cham=(p,b)=>lb.querySelector(`[data-p="${p}"]:not(.pill)`).classList.toggle('alert',b);
function so_(){const p=lb.querySelectorAll('.pill');p[1].childNodes[1].nodeValue=so(vang);p[2].childNodes[1].nodeValue=so(ruby);p[0].querySelector('div').firstChild.nodeValue=bia+' ';p[0].querySelector('i').style.background=`linear-gradient(90deg,#ffa51f,#ffd86d ${bia}%,#533724 ${bia}%)`;cham(4,!thu);cham(7,!dd);cham(9,!dd||!do_.length);cham(13,!ban);$('.chat q').textContent=' '+tin.at(-1)+' '}
let tu;function hien(html,t){if(phu.hidden)tu=document.activeElement;phu.innerHTML=`<div class="hop" role="dialog" aria-modal="true" aria-label="${t}"><button class="dong" aria-label="Đóng">×</button><h2>${t}</h2>${html}</div>`;phu.hidden=false;$('.dong').focus()}
function bangMo(i){if(i===5){Caidat.mo(lb,{...(document.body.classList.contains('kh')?{}:{chat:!$('.chat').hidden,doiChat:b=>$('.chat').hidden=!b}),nut:[{ten:'Thoát game',lam:()=>hien('<p>Trong game thật, nút này sẽ đóng game.</p>','Thoát game')}]});return}mo=i;hien(bang(i)+'<p>Bảng mẫu, số liệu giả.</p>',TEN[i]);so_()}
function dong(){phu.hidden=true;mo=null;tu?.focus?.()}
const lam={bia(){bia=100;ruby-=20},thu(){thu=true;vang+=1000},dd(){dd=true;ruby+=100},ban(){ban=true},quay(){ruby-=100;do_.push(['Norman','Norman','Norman','Miles','Jonas','Sieg'][Math.floor(6*Math.random())])}};
lb.addEventListener('click',e=>{const t=s=>e.target.closest(s);let b;
 if(e.target===phu||t('.dong'))dong();
 else if(b=t('[data-l]')){const k=b.dataset.l;if(k[0]==='p')bangMo(+k.slice(1));else{lam[k]();bangMo(mo)}}
 else if(b=t('[data-p]'))bangMo(+b.dataset.p);else if(b=t('[data-to]'))den(b.dataset.to);
 else if(t('[data-ham]'))den('tang-ham')});
lb.addEventListener('submit',e=>{e.preventDefault();const s=document.createElement('span');s.textContent=$('form input').value;tin.push('Jin · '+s.innerHTML);bangMo(10);$('form input').focus()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!phu.hidden)dong()});
const tinh=matchMedia('(prefers-reduced-motion:reduce)');
globalThis.Sanh={chay(b){if(b&&!tinh.matches)vid.play().catch(()=>{});else vid.pause();if(!b){phu.hidden=true;Caidat.xoa()}}};
so_();
}
