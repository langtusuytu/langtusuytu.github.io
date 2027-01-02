/* Màn chọn ải: bản đồ + hồ sơ ải. Tọa độ theo ảnh map.jpg 1672×941. */
{
const $=s=>document.querySelector(s),KX=110/1672;
const DS=[
{ten:'Những cánh cổng',noi:'Quán Busy Tavern',chan:[312,838],nhin:[245,760],bg:'bg-1.jpg',st:1,mk:[['miles','Miles']],dich:[['Đại ca','boss','DaiCa','1'],['Đàn em','minion','DanEm','1']],ta:['jin']},
{ten:'Những kẻ theo đuôi',noi:'Tập đoàn Spider',chan:[617,630],nhin:[645,540],bg:'bg-2.jpg',st:2,mk:[['seki','Seki']],dich:[['Quạ','crow','Qua','×5']],ta:['jin','miles']},
{ten:'Tiếng hú trong đêm',noi:'Đường vào chi nhánh L',chan:[548,556],nhin:[530,470],bg:'bg-3.jpg',st:3,mk:[['sieg','Sieg']],dich:[['Người Sói','wolf','NguoiSoi','1'],['Sói','wolf','Soi','+','Vào trận khi Người Sói dùng Gọi bầy.']],ta:['jin','seki','miles']},
{ten:'Màu áo đỏ',noi:'Trước chi nhánh L',chan:[352,478],nhin:[290,390],bg:'bg-12.jpg',st:15,mk:[['phoenix','Phoenix']],dich:[['RB nam','rbnam','RBNam','×2'],['RB nữ','rbnu','RBNu','×2']],ta:['jin','sieg','seki','miles']},
{ten:'Sâu Vẽ Bùa',noi:'Chi nhánh L',chan:[462,440],nhin:[430,370],bg:'bg-5.jpg',st:6,boss:1,mk:[['light','Miles Light Legion'],['jin-sg','Jin Sacred Grove']],mo:'Tự chọn đội hình',dich:[['Sâu Vẽ Bùa','svb','SauVeBua','Boss']],ta:['jin','sieg','seki','phoenix','miles']},
{ten:'Nghi lễ gọi hồn',noi:'Vành đai Spider',chan:[588,316],nhin:[600,260],bg:'bg-6.jpg',st:17,mk:[['jonas','Jonas']],dich:[['Tân Binh','tanbinh','TanBinh','×2'],['Morris','morris','Morris','1']],ta:['jin','sieg','seki','phoenix','miles']},
{ten:'Lời nguyền máu',noi:'Vành đai Spider',chan:[740,272],nhin:[740,240],bg:'bg-6.jpg',st:18,dich:[['Tân Binh','tanbinh','TanBinh','×3'],['Hexley','hexley','Hexley','1']],ta:['jin','sieg','seki','phoenix','miles']},
{ten:'Ba kẻ đeo mặt nạ',noi:'Sau tháp Spider',chan:[887,256],nhin:[880,240],bg:'bg-8.jpg',st:19,mk:[['miles-gk','Miles Gem Knight']],dich:[['Gang Yi','gangyi','GangYi','1'],['Shizuka','shizuka','Shizuka','1'],['Hexley','hexley','Hexley','1']],ta:['jin','sieg','seki','phoenix','miles']},
{ten:'Vì một tương lai xanh',noi:'Căn cứ Blue Wings',chan:[1005,240],nhin:[1030,230],bg:'bg-9.jpg',st:16,mk:[['norman','Norman'],['norman-ms','Norman Mystic Scholar']],dich:[['Thủ vệ','bwthuve','BWGuard','×2'],['Xạ thủ','bwxathu','BWGunner','×2']],ta:['jin','sieg','seki','phoenix','miles']},
{ten:'Tường đá',noi:'Trước nhà máy V',chan:[1152,466],nhin:[1190,400],bg:'bg-10.jpg',st:20,mk:[['ichiharu','Ichiharu'],['fynn','Fynn']],muon:['ichiharu','fynn'],dich:[['Gang Yi','gangyi','GangYi','1'],['Tân Binh','tanbinh','TanBinh','×2'],['Morris','morris','Morris','1']],ta:['jin','sieg','norman','seki','miles']},
{ten:'Mưa lông vũ',noi:'Trước nhà ga G',chan:[1062,640],nhin:[1080,560],bg:'bg-11.jpg',st:21,dich:[['RB nam','rbnam','RBNam','1'],['RB nữ','rbnu','RBNu','1'],['Hexley','hexley','Hexley','1'],['Hrafna','hrafna','Hrafna','1']],ta:['jin','sieg','norman','seki','miles']},
{ten:'Kỵ sĩ lạc lối',noi:'Cổng nam tháp Spider',chan:[940,686],nhin:[930,600],bg:'bg-14.jpg',st:14,boss:1,mo:'Tầng hầm, Tháp Spider',dich:[['Lancelot','lancelot','Lancelot','Boss','Mất nửa máu thì cởi mặt nạ, mạnh hơn và đổi nội tại.']],ta:['jin','sieg','norman','seki','miles']}];
const KM={jin:'jin',seki:'seki',miles:'mi',sieg:'sieg',phoenix:'px',norman:'nor','norman-ms':'nm',light:'ml','miles-gk':'mg','jin-sg':'jg',jonas:'jo',ichiharu:'ich',fynn:'fy',david:'dv'};
/* có nhân vật từ khi qua mấy ải; từ ải TU trở đi người chơi tự chọn đội */
const CO={jin:0,miles:1,seki:2,sieg:3,phoenix:4,light:5,'jin-sg':5,david:5,jonas:6,'miles-gk':8,norman:9,'norman-ms':9,ichiharu:10,fynn:10},TU=6,tuChon=i=>i+1>=TU;
const che=i=>{const a=DS[i],muon=(a.muon||[]).filter(k=>qua<CO[k]);return{n:i+1,ten:`Ải ${so(i)} · ${a.ten}`,du:!!a.boss,co:Object.keys(CO).filter(k=>qua>=CO[k]).concat(muon),muon,goi:a.ta,khoa:k=>k in CO?`${DH[k][0]} mở khi qua ải ${so(CO[k]-1)}.`:`${DH[k][0]} chưa mở trong 12 ải này.`}};
const doi=i=>{const a=DS[i];if(!tuChon(i)||i>qua)return a.ta;const c=che(i).co,t=(Doi.doiAi()||[]).filter(k=>c.includes(k));return t.length&&(!a.boss||t.length===5)?t:a.ta};
const DUONG=[[[312,838],[400,818],[436,784],[500,722],[560,664],[617,630]],[[617,630],[585,588],[548,556]],[[548,556],[492,570],[466,525],[440,480],[400,470],[352,478]],[[352,478],[400,464],[462,440]],[[462,440],[478,392],[530,345],[588,316]],[[588,316],[655,283],[740,272]],[[740,272],[812,257],[887,256]],[[887,256],[950,256],[1005,240]],[[1005,240],[1015,292],[1080,355],[1132,412],[1152,466]],[[1152,466],[1162,512],[1146,566],[1108,608],[1062,640]],[[1062,640],[1004,668],[940,686]],[[940,686],[850,690],[740,680],[668,656],[617,630]],[[940,686],[936,620],[922,540],[915,494],[880,512],[833,514]]];
/* Tháp Spider: mở khi qua hết 12 ải, bên trong là đánh rank và chơi với bạn (thap.html) */
const TH=DS.length,THAP={ten:'Tháp Spider',noi:'Trung tâm Thành Phố',chan:[833,514],nhin:[833,330]},NH='<svg class="nhen" viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="15.4" rx="2.7" ry="3.7"/><circle cx="12" cy="9.9" r="2"/><path d="M10.4 10.6L6.8 8.2 6 3.600M13.600 10.600l3.600-2.400.8-4.600M10.200 11.800L5.600 11.400 2.800 7.800M13.800 11.800l4.600-.4 2.800-3.600M10 13.400l-4.400 1.400-2 4.200M14 13.400l4.400 1.400 2 4.200M10.400 14.800L7.800 17.600 7.600 22M13.600 14.800l2.600 2.800.2 4.400"/></svg>';
const loiMoi=()=>{try{return sessionStorage.getItem('bt-phong')||''}catch{return''}};
let qua=3,ai=3,mo=true;const nho=()=>{try{localStorage.setItem('bt-qua',qua)}catch{}};
const kieu=i=>i===TH?qua>=TH?'mo':'khoa':i<qua?'qua':i===qua?'mo':'khoa';
const cong=p=>{let d=`M${p[0]}`;for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c,k=.16;d+=`C${b[0]+(c[0]-a[0])*k} ${b[1]+(c[1]-a[1])*k} ${c[0]-(e[0]-b[0])*k} ${c[1]-(e[1]-b[1])*k} ${c[0]} ${c[1]}`}return d};
const KH='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10V8a5 5 0 0 1 10 0v2h1.5v11h-13V10zm2.6 0h4.8V8a2.4 2.4 0 0 0-4.8 0z"/></svg>',TICK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.6l2.4-2.4 3.4 3.4 7.8-7.8L20 8.200 9.800 18.400z"/></svg>';
const so=i=>String(i+1).padStart(2,'0');
function khung(){
 $('#ban-do').innerHTML=`<svg viewBox="0 0 1672 941" aria-hidden="true">${DUONG.map((p,i)=>{const d=cong(p);return`<path class="d0" d="${d}"/><path class="d1 ${i===TH?qua>=TH?'do':'an':i<qua?'xong':''}" d="${d}"/>`}).join('')}</svg><div id="toi"></div>`+DS.map((a,i)=>`<button class="nut ${kieu(i)}" data-a="${i}" style="left:${a.chan[0]*KX}em;top:${a.chan[1]*KX}em" aria-label="Ải ${so(i)}: ${a.ten}"><span class="bien">${a.ten}</span><span class="thoi"><b>${kieu(i)==='khoa'?KH:so(i)}</b>${kieu(i)==='qua'?`<i>${TICK}</i>`:''}</span><span class="chan"></span></button>`).join('')+`<button class="nut thap ${kieu(TH)}" data-a="${TH}" style="left:${THAP.chan[0]*KX}em;top:${THAP.chan[1]*KX}em" aria-label="${THAP.ten}${qua>=TH?'':', chưa mở'}"><span class="bien">${THAP.ten}</span><span class="thoi"><b>${qua>=TH?NH:KH}</b></span><span class="chan"></span></button>`}
function ve(){
 const a=DS[ai]||THAP,k=kieu(ai);
 document.querySelectorAll('.nut').forEach((b,i)=>b.setAttribute('aria-pressed',mo&&i===ai));
 const z=mo?1.34:1,H=941*KX,m=$('#ban-do'),x=mo?Math.max(74-110*z,Math.min(0,37-a.nhin[0]*KX*z)):0,y=mo?Math.max(61.9-H*z,Math.min(3,35-a.nhin[1]*KX*z)):4;
 m.style.transform=`translate(${x}em,${y}em) scale(${z})`;m.style.setProperty('--z',1/z);
 $('#toi').style.background=mo?`radial-gradient(ellipse 27em 21em at ${a.nhin[0]*KX}em ${a.nhin[1]*KX}em,#0a060400 35%,#0a0604a8 100%)`:'#0a060440';
 $('#Va').classList.toggle('mo',mo);$('#hs').hidden=!mo;$('#goi').hidden=mo;$('#ap').hidden=true;if(!mo)return;
 if(ai===TH)return veThap(k);
 $('#hs').innerHTML=`<div class="dau"><span>Ải ${so(ai)}</span><em class="${k}">${{qua:'Đã qua',mo:'Đang mở',khoa:'Chưa mở'}[k]}</em><button class="cl" data-x aria-label="Đóng, xem cả bản đồ">×</button></div>
<h3>${a.ten}</h3><p class="noi"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.700a2.700 2.700 0 1 1 0-5.400 2.700 2.700 0 0 1 0 5.400z"/></svg>${a.noi}</p>
<div class="canh ${k}" style="background-image:url(${a.bg})">${k==='khoa'?KH:''}</div>
<dl><dt><span>Kẻ địch</span></dt><dd class="ta">${a.dich.map((d,i)=>k==='khoa'?`<span class="dc"><img src="e-${d[2]}-k.webp" alt=""><u>?</u></span>`:`<button class="dc" data-d="${i}"><img src="e-${d[2]}.webp" alt=""><i><span class="so">${d[3]}</span></i><u>${d[0]}</u></button>`).join('')}</dd>
<dt><span>Phe ta</span></dt><dd class="ta${doi(ai).length>4?' nam':''}">${tuChon(ai)&&k==='khoa'?'<b>Tự chọn</b>':doi(ai).map((h,i)=>`<span><img src="${h}-s.webp" alt=""><i><span class="so">${i+1}</span></i><u>${DH[h][0]}</u></span>`).join('')}</dd>
<dt><span>Giới hạn</span></dt><dd><b>${a.boss?30:20} lượt</b></dd>${a.muon&&qua<CO[a.muon[0]]?`<dt><span>Cho mượn</span></dt><dd>${a.muon.map(h=>`<img class="mk" src="${h}-s.webp" alt=""><b>${DH[h][0]}</b>`).join('')}</dd>`:''}${a.mk||a.mo?`<dt><span>Mở khóa</span></dt><dd>${(a.mk||[]).map(h=>`<img class="mk" src="${h[0]}-s.webp" alt="">${a.muon?`<b>${h[1]}</b>`:''}`).join('')}${a.muon?'':`<b>${a.mk?a.mk[0][1]:''}${a.mk&&a.mo?'<br>':''}${a.mo||''}</b>`}</dd>`:''}</dl>
<div class="cuoi"><button class="mt" data-b="-1" aria-label="Ải trước" ${ai?'':'disabled'}>‹</button><button class="vao" data-vao ${k==='khoa'?'disabled':''}><span>${k==='khoa'?`Qua ải ${so(qua)} để mở`:tuChon(ai)?'Chọn đội hình':k==='qua'?'Đánh lại':'Vào ải'}</span></button><button class="mt" data-b="1" aria-label="Ải sau" >›</button></div>`}
function veThap(k){const m=k!=='khoa',p=loiMoi();
 $('#hs').innerHTML=`<div class="dau"><span>Đấu đội</span><em class="${m?'mo':'khoa'}">${m?'Đang mở':'Chưa mở'}</em><button class="cl" data-x aria-label="Đóng, xem cả bản đồ">×</button></div>
<h3>${THAP.ten}</h3><p class="noi"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.700a2.700 2.700 0 1 1 0-5.400 2.700 2.700 0 0 1 0 5.400z"/></svg>${THAP.noi}</p>
<div class="canh ${m?'':'khoa'}" style="background-image:url(thap.jpg);background-position:50% 62%">${m?'':KH}</div>
<dl class="hai"><dt><span>Đánh rank</span></dt><dd><b>Leo 20 tầng, đấu với bot</b></dd><dt><span>Chơi với bạn</span></dt><dd><b>Tạo phòng hoặc nhập mã</b></dd><dt><span>Đội hình</span></dt><dd><b>Tự chọn 5 người</b></dd><dt><span>Giới hạn</span></dt><dd><b>30 lượt</b></dd>${p?`<dt><span>Lời mời</span></dt><dd><b>Phòng ${p.replace(/[^A-Z0-9]/g,'')}</b></dd>`:''}</dl>
<div class="cuoi"><button class="mt" data-b="-1" aria-label="Ải trước">‹</button><button class="vao" data-vao ${m?'':'disabled'}><span>${m?'Vào tháp':'Qua hết 12 ải để mở'}</span></button><button class="mt" data-b="1" aria-label="Ải sau" disabled>›</button></div>`}
function noi(el){const p=$('#ap');if(!el){p.hidden=true;return}const d=DS[ai].dich[el.dataset.d];p.innerHTML=(d[4]?`<p>${d[4]}</p>`:'')+NT[d[1]].map(t=>`<p><b>Nội tại: ${t[0]}</b><br>${t[1]}</p>`).join('');const r=$('#ai').getBoundingClientRect(),q=el.getBoundingClientRect(),f=r.width/110;p.style.bottom=(r.bottom-q.top)/f+.7+'em';p.hidden=false}
const chon=i=>{if(!DS[i]&&i!==TH)return;ai=i;mo=true;ve()};
const S0=$('#ai');
S0.addEventListener('click',e=>{const t=s=>e.target.closest(s);let b;
 if(b=t('.nut'))chon(+b.dataset.a);else if(b=t('.mt')){const v=+b.dataset.b;chon(ai+v);(S0.querySelector(`.mt[data-b="${v}"]:not(:disabled)`)||$('.vao')).focus()}
 else if(t('[data-vao]'))ai===TH?den('thap'):tuChon(ai)?den('chon-doi'):vaoAi(ai+1);else if(t('[data-x]')){mo=false;ve();$(`.nut[data-a="${ai}"]`).focus()}else if(b=t('button.dc'))noi(b);else if(!t('#hs')&&!t('#dau')){mo=false;ve()}});
S0.addEventListener('pointerover',e=>{if(e.pointerType!=='touch')noi(e.target.closest('button.dc'))});S0.addEventListener('focusin',e=>noi(e.target.closest('button.dc')));
S0.addEventListener('keydown',e=>{if(e.key==='ArrowRight')chon(ai+1);else if(e.key==='ArrowLeft')chon(ai-1);else if(e.key==='Escape'&&mo){mo=false;ve()}});
const thu=()=>document.querySelectorAll('#thu button').forEach((b,i)=>b.setAttribute('aria-pressed',+b.dataset.q===qua));
const dat=n=>{qua=n;ai=n;mo=true;nho();khung();ve();thu()};
$('#thu').onclick=e=>{const b=e.target.closest('button');if(b)dat(+b.dataset.q)};
globalThis.Ai={tran:n=>[DS[n-1].st,doi(n-1).map(k=>KM[k]),n],che:()=>ai<TH&&tuChon(ai)&&ai<=qua?che(ai):null,ve,get:()=>({qua,ai,mo}),set:d=>{({qua,ai,mo}=d);khung();ve();thu()},thang:n=>{if(n-1===qua)dat(n)},
/* đánh tiếp: ải cố định đội thì vào trận luôn, ải tự chọn đội thì mở màn xếp đội */
conTiep:n=>!!DS[n],tiep:n=>{if(!DS[n])return;chon(n);tuChon(n)?den('chon-doi'):vaoAi(n+1)}};
khung();ve();thu();
}
