/* Sarina hướng dẫn ở ải 01, lần chơi đầu. Lượt 1 dắt từng bước với số sắp sẵn, từ lượt 2 chỉ gợi ý. */
{
const bt=document.querySelector('#bt'),el=document.createElement('div');el.id='sa';el.hidden=true;el.innerHTML='<div class="nen"></div><div class="ng">'+['noi','lo','hop','vui','jin'].map(k=>`<img src="${k==='jin'?'jin-noi':'sarina-'+k}.webp" data-m="${k}" alt="">`).join('')+'</div><div class="chu"></div>';bt.append(el);const nen=el.children[0],mat=[...el.querySelectorAll('img')],chu=el.children[2];
/* vùng làm nổi trên màn hình trận 1920×1080: [x, y, rộng, cao] */
const O=i=>[494+i*424,878,422,196],MOC=[732,818,996,58],KIEM=[1748,872,172,196],TN=[276,908,216,90],NGM=[536,300,184,400],SOI=[930,270,320,430],CON=[1180,330,240,380],E=i=>[526+i*226,4,230,100];
let on=false,ma=0,b=0,cho=null,luotXong=0,da={},hien='',xem='';
/* Kịch bản theo ải và lượt. Mỗi bước: [lời, vùng sáng, chờ gì, biểu cảm]. Chờ: 't' bấm Tiếp, số = chọn ô đó, 'k'+số = kéo ô đó vào mục tiêu, 'u' = bấm vào Miles, 'u-id' = bấm vào người đó, 'd-id' = xem kẻ địch, 'e'+số = xem ô chiêu của địch, 'f' = nút kiếm */
const KB={1:{1:[
 ['Lại có kẻ gây sự trong quán! Anh Jin lo hai tên này nhé.',0,'t'],
 ['Còn bạn, để tôi hướng dẫn bạn cách đánh nhé. Con số trên mỗi chiêu là <b>Nghiệp</b> của nó: con số này càng cao thì càng đánh đau. Bạn hãy thử bấm vào <b>Nghịch Bạo</b> đi!',O(0),0],
 ['Tốt! Mỗi lượt có 2 <b>Tiền duyên</b>, bạn luôn thấy trước số của chúng. Chọn thêm <b>Viêm Thuẫn</b> nhé.',O(1),1],
 ['Mới được 10 thôi. Dừng khi còn dưới 12 là <b>Duyên mỏng</b>: lượt sau bạn chỉ còn 1 Tiền duyên.',MOC,'t','lo'],
 ['Vậy thì chúng ta phải <b>Liều</b> một phen thôi! Số của chiêu này bị giấu, chỉ biết nằm trong khoảng 2 đến 4. Bạn thử đi.',O(1),1,'hop'],
 ['14, vừa đẹp! Nếu vượt quá 18 sẽ bị <b>Nghiệp báo</b>: anh Jin đánh loạn, có khi trúng cả chính mình. Dừng ở đây thôi.',MOC,'t','vui'],
 ['Bấm nút này để dừng và giao chiến!',KIEM,'f']]},
2:{1:[
 ['Anh Miles đến rồi! Anh ấy là xạ thủ, đứng sau lưng anh Jin và bắn được rất xa. Khi có nhiều người, bạn bấm vào ai thì chọn chiêu của người đó. Bấm vào <b>anh Miles</b> thử nhé.',NGM,'u'],
 ['Lần này mình thử cách khác: giữ chuột vào <b>Lôi Tiễn</b>, <b>kéo</b> lên rồi thả vào một con Quạ. Chiêu sẽ nhắm đúng con đó.',O(0),'k0'],
 ['Gọn lắm! Giờ tới lượt anh Jin. <b>Viêm Thuẫn</b> dùng cho chính mình nên không cần nhắm ai, bạn bấm hoặc kéo thả ra sân đều được.',O(1),1],
 ['Mới 10 thôi, mình Liều thêm một chiêu của anh Miles nhé. Bấm vào <b>anh Miles</b> đi.',NGM,'u','hop'],
 ['Chọn <b>Tụ Lực</b>. Chiêu này không đánh ai, nhưng nạp cho anh Miles thứ rất đáng giá. Lượt sau bạn sẽ thấy!',O(1),1],
 ['14, đẹp đấy! Giao chiến thôi!',KIEM,'f','vui']],
2:[
 ['Bấm vào <b>anh Miles</b> xem anh ấy vừa nạp được gì nào.',NGM,'u'],
 ['Đây là <b>Mũi Tên Bạc</b>, anh Miles đang có 3 mũi, giữ được tối đa 5. Tụ Lực nạp 2 mũi, và chiêu nào của anh Miles làm Tiền duyên cũng cho thêm 1 mũi.',TN,'t'],
 ['Mình nạp cho đầy luôn: chọn <b>Tụ Lực</b> thêm lần nữa!',O(1),1],
 ['Còn anh Jin thì có <b>Nhiệt</b>, tối đa 3. Mỗi Nhiệt làm Nghịch Bạo mạnh thêm 25%, hoặc dùng để phản đòn khi anh Jin đang thủ thế.',TN,'t'],
 ['Chọn <b>Nghịch Viêm</b> để anh Jin thủ thế. Con Quạ nào mổ anh Jin sẽ bị phản đòn!',O(2),2],
 ['Giờ đến phần hay nhất. Bấm vào <b>anh Miles</b> đi!',NGM,'u','hop'],
 ['Kéo <b>Ngân Tiễn Bạo Vũ</b> vào một con Quạ. Sau phát đầu, mỗi Mũi Tên Bạc sẽ bắn thêm một phát nữa!',O(2),'k2','hop'],
 ['Anh Miles sắp bắn hết <b>5 Mũi Tên Bạc</b>. Bấm nút kiếm rồi nhìn cho kỹ nhé!',KIEM,'f','vui']]},
3:{1:[
 ['Giới thiệu với bạn, đây là <b>anh Seki</b>, anh ấy là em họ của anh Jin. Kiếm pháp của gia tộc anh ấy khiến kẻ địch <b>Chảy máu</b>, chảy máu càng nhiều thì anh Seki càng dễ ra đòn chí mạng.',NGM,'t'],
 ['Lần này không phải mấy tên côn đồ nữa đâu. Trước khi đánh, mình phải hiểu kẻ địch đã. Bấm vào <b>Người Sói</b> để đọc nội tại của nó.',SOI,'d-ns','lo'],
 ['Thấy <b>Huyết Lang</b> chứ? Mỗi lần cào trúng, nó hồi máu bằng 25% sát thương gây ra. Đánh cầm chừng là nó hồi lại hết.',0,'t','lo',1],
 ['Nhưng <b>Huyết Nhược</b> là điểm yếu: đang Chảy máu thì nó nhận thêm 20% sát thương, mà mỗi tầng còn làm nó hồi máu ít đi 10%. Vì vậy trận này mới cần anh Seki!',0,'t','noi',1],
 ['Chiêu của địch cũng đọc trước được. Bấm vào <b>ô chiêu đầu tiên</b> của nó đi.',E(0),'e0'],
 ['<b>Gọi bầy</b>: hết lượt này sẽ có một con Sói nhảy vào trận. Biết trước rồi thì mình không bị bất ngờ nữa.',0,'t','hop',1],
 ['Giờ thì cho nó chảy máu nào. Bấm vào <b>anh Seki</b>.',NGM,'u-seki'],
 ['Kéo <b>Huyết Vũ</b> vào Người Sói. Chiêu đặt 2 tầng Chảy máu, dòng Môn đặt thêm 1 tầng nữa.',O(0),'k0'],
 ['Đẹp lắm! Các chiêu còn lại của lượt này bạn tự chọn nhé.',0,'t','vui']],
2:[
 ['Đúng như mình đọc được: Gọi bầy đã gọi <b>con Sói</b> này ra. Bấm vào nó xem.',CON,'d-soi','lo'],
 ['Nó cùng bầy nên nội tại y hệt: cũng hút máu, và cũng sợ Chảy máu.',0,'t','noi',1],
 ['Giờ xem nó định làm gì. Bấm vào <b>ô chiêu thứ hai</b>.',E(1),'e1'],
 ['<b>Hộ Chủ</b>: con Sói hồi máu và tăng Tấn công cho Người Sói. Hạ Sói trước, hay dồn hết vào Người Sói? Đọc địch xong rồi mới chọn chiêu, trận khó phải đánh như vậy.',0,'t','hop',1],
 ['Đủ rồi, Sarina. Tên này đã hiểu biết đủ rồi. Từ đây, hắn phải tự mình quyết định số phận của chính mình.',0,'t','jin'],
 ['Anh nói phải. Vậy từ giờ tôi không nhắc nữa nhé. Chúc bạn may mắn, và nhớ giữ mình!',0,'t','vui']]}};
/* số sắp sẵn: ô của từng người lúc đầu lượt, số ra ở lần Liều đầu */
const SO={1:{1:{jin:[['NB',8],['VT',2],['NV',3]],lieu:4},2:{jin:[['NB',7],['VT',3],['NV',5]]}},
2:{1:{jin:[['NB',7],['VT',4],['NV',3]],mi:[['LT',6],['TL',3],['NT',8]],lieu:4},2:{jin:[['NB',6],['VT',3],['NV',4]],mi:[['LT',4],['TL',2],['NT',7]],lieu:8}},
3:{1:{jin:[['NB',7],['VT',3],['NV',4]],seki:[['HV',5],['HTA',4],['HS',8]],mi:[['LT',6],['TL',3],['NT',7]]}}};
const kb=()=>on&&S&&KB[ma]?.[S.turn];
const GOI={
 tp:()=>'Phe ta được '+luotXong.ta+', địch chỉ được '+luotXong.dich+'. Nghiệp cao hơn mà không vượt Ngưỡng thì được ra tay trước, ở thế giới này, người ta gọi đó là <b>Thượng phong</b>.',
 tu:()=>'Từ giờ bạn tự quyết nhé. Nhớ: ít nhất 12, đừng quá 18.',
 bao:()=>'Lượt vừa rồi vượt Ngưỡng nên phe ta bị <b>Nghiệp báo</b>, anh Jin có thể đã đánh nhầm. Lần này bạn dừng sớm hơn một chút nhé.',
 mong:()=>'Lượt trước dừng quá thấp nên giờ chỉ còn 1 Tiền duyên. Lượt này gắng qua mốc <b>Đủ duyên</b> nhé.',
 nhiet:()=>'Anh Jin đang có <b>Nhiệt</b>. Dùng Nghịch Bạo sẽ xả hết Nhiệt để đánh mạnh hơn.',
 mon:()=>'Mỗi kỹ năng còn có một <b>dòng Môn</b>: lợi ích nhỏ, chỉ mở khi bạn chọn nó làm <b>Tiền duyên</b>. Chiêu Liều thì không có.<span><b>Nghịch Bạo</b> Mức đủ duyên −1: dễ chạm mốc dưới hơn</span><span><b>Viêm Thuẫn</b> Ngưỡng +1: được Liều sâu hơn</span><span><b>Nghịch Viêm</b> +1 Định: thêm 5% sát thương và Phòng thủ</span>Cả ba còn cho anh Jin thêm 1 Nhiệt. Muốn đọc lại, rê chuột vào chiêu rồi giữ Shift.',
 moc:()=>'Dòng Môn vừa mở nên hai mốc dịch đi rồi đấy: giờ phải đạt ít nhất '+(P.minDuyen+S.mod.ta.min)+' và đừng quá '+thr()+'. Hết lượt thì chúng trở lại như cũ.',
 hoa:()=>'Hai bên cùng được '+luotXong.ta+', vậy là <b>Hòa</b>. Không ai có Thượng phong cả, nên người nào có Tốc độ cao hơn thì ra tay trước.',
 ten:()=>'Tuyệt quá! Một chiêu mà bắn tới 6 phát. Mỗi Mũi Tên Bạc bắn ra còn cho anh Miles thêm 3% Tấn công tới hết trận, nên càng đánh lâu anh ấy càng mạnh.',
 tu2:()=>'Phần còn lại là của bạn. Nhớ nạp đủ Mũi Tên Bạc rồi hãy bắn, và giữ Nhiệt cho anh Jin nhé!',
 lanh:()=>'Ô viền sáng là <b>Duyên lành</b>: bạn được tự chọn số cho nó, 1 hoặc 9.',
 sat:t=>'Sắp chạm '+t+' rồi. Bạn sẽ chọn <b>Liều</b> tiếp hay dừng lại đây?',
 thang:()=>'Giỏi lắm! Biết lúc nào nên dừng, đó mới là phần khó nhất.'};
const MAT={bao:'lo',mong:'lo',sat:'hop',ten:'vui'};
const sum=()=>sumN('ta'),thr=()=>P.nguong+S.mod.ta.thr;
function ve(loi,vung,tiep,mem,m='noi',keo,tt){const k=loi+vung+tiep;if(hien===k)return;hien=k;const q=v=>(v/17.4545).toFixed(2)+'em';
 el.className=(mem?'mem':'')+(vung===NGM?' xa':vung===SOI?' hep':vung===CON?' vua':'');mat.forEach(i=>i.classList.toggle('hien',i.dataset.m===m));nen.innerHTML=vung?`<div class="sang" style="left:${q(vung[0])};top:${q(vung[1])};width:${q(vung[2])};height:${q(vung[3])}"></div>`:mem?'':'<div class="toi"></div>';if(keo)nen.innerHTML+=`<svg class="keo" viewBox="0 0 1920 1080"><path id="kd" d="M${vung[0]+vung[2]/2} ${vung[1]+40}Q${(vung[0]+1200)/2+60} 640 1130 600"/><g><circle r="24"/><circle r="11" class="d"/><animateMotion dur="1.5s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines=".4 0 .3 1"><mpath href="#kd"/></animateMotion></g></svg>`;chu.innerHTML=`<div class="lo" role="status"><strong>${m==='jin'?'Jin':'Sarina'}</strong><p>${loi}</p><div>${on?'<button data-h="bo">Bỏ qua hướng dẫn</button>':''}${tiep?'<button class="ti" data-h="tiep">Tiếp</button>':''}</div></div>`;if(tt)chu.innerHTML+=`<div class="tt">${xem}</div>`;el.hidden=false;bt.classList.add('cosa');if(tiep)el.querySelector('.ti').focus({preventScroll:true})}
const an=()=>{if(!el.hidden){el.hidden=true;hien='';bt.classList.remove('cosa')}};
/* sắp số cho các lượt có kịch bản */
const xep=()=>{const d=SO[ma]?.[S.turn];if(!d)return;const an_=S.phase>=3;for(const k of['jin','mi','seki']){const u=S.units.find(x=>x.kind===k||x.id===k);if(d[k]&&u&&u.hp>0)S.slots[u.id]=d[k].map(([sk,n])=>({sk,can:SK[sk].can,n:an_?null:n,lanh:false}))}};
const dich=ds=>{const t=S.units.find(u=>u.side==='ta');S.picks.dich=ds.map(([u,sk,n],i)=>({u:u.id,sk,n,kl:false,tien:i<2,target:SK[sk].kind==='self'?u.id:t.id,tpos:SK[sk].kind==='self'?u.pos:1}))};
const s0=startTurn;startTurn=(...a)=>{s0(...a);b=0;if(!on||S.stage>3)return;if(ma===3){const n=U('ns'),w=U('soi');if(S.turn===1)dich([[n,'GB',3],[n,'CXL',6],[n,'LK',4]]);else if(S.turn===2){if(w&&!w.absent&&w.hp>0&&n.hp>0)dich([[n,'CXL',6],[w,'HC',3],[n,'LK',4]]);else b=99}}if(ma===1)S.units.forEach(u=>{if(u.side==='ta')u.batTu=1});if(!SO[ma]?.[S.turn])return;xep();if(ma===1){const[x,y]=S.units.filter(u=>u.side==='dich');if(S.turn===1)dich([[x,'DM',6],[y,'DM2',6]]);else if(x.hp>0&&y.hp>0)dich([[x,'DM',6],[x,'LH',5],[y,'DDT',3]])}};
const p0=pickSlot;pickSlot=(...a)=>{const r=p0(...a);if(r&&kb()?.[b]){const A=S.picks.ta,d=SO[ma][S.turn]||{};if(A.length===3&&d.lieu)A[2].n=d.lieu;if((S.phase===1||S.phase===3)&&ma<3)xep();if(ma===1&&A.length>=2)for(const k of['ta','dich'])S.mod[k]={thr:0,min:0};b++}return r};
/* Ải 01 lượt 2: địch ra đúng bằng phe ta để thấy Hòa */
const r0=onResolve;globalThis.onResolve=x=>{if(on&&ma===1&&S.turn===2&&!x){const t=sum(),D=S.picks.dich;if(t>=12&&t<=18&&t<=thr()&&S.picks.ta.length<5&&D.length===3&&D[1].sk==='LH'){D[0].n=5;D[1].n=4;D[2].n=2;let c=t-11;for(const[k,m]of[[0,3],[1,3],[2,2]]){const v=Math.min(c,m);D[k].n+=v;c-=v}}}return r0(x)};
const doi=[];const noi=(k,...a)=>{if(!da[k]){da[k]=1;doi.push([k,...a])}};
let luot=0,duoi=0;
function nhip(){if(cho==='het'){if(bt.hidden||!S||!S.over){cho=null;an()}else if(!document.querySelector('#ov').hidden){ve(GOI.thang(),0,0,1,'vui');el.classList.add('thg')}return}if(!on||bt.hidden||!S){if(!on)an();return}
 if(S.over){if(S.over==='win'&&!da.thang){da.thang=1;cho=ma===1?'het':null;on=false}else if(S.over!=='win')an();return}
 if(S.phase>=4||document.querySelector('#ban').firstChild){if(S.res&&S.res.ta)luotXong={ta:S.res.ta.tot,dich:S.res.dich.tot,bust:S.res.ta.bust,first:S.res.first,turn:S.turn};an();return}
 const B=kb();if(B&&B[b]){const[l,v,c,m,tt]=B[b];cho=c;ve(l,v,c==='t',0,m,c[0]==='k',tt);return}
 if(luot!==S.turn){luot=S.turn;doi.length=0;if(ma===2){if(S.turn===3){noi('ten');noi('tu2')}return}if(ma===3){if(S.turn>2)on=false;return}if(S.turn===2){if(luotXong.first==='ta')noi('tp');noi('mon');noi('tu')}if(S.turn>2&&!luotXong.first&&!luotXong.bust&&luotXong.ta===luotXong.dich)noi('hoa');if(luotXong.bust)noi('bao');if(S.duyenMong)noi('mong');const j=S.units.find(u=>u.kind==='jin');if(j&&j.nhiet>0&&S.turn>2)noi('nhiet');if(S.units.some(u=>u.side==='ta'&&u.hp>0&&S.slots[u.id]?.some(s=>s.lanh)))noi('lanh')}
 if(S.phase===3&&ma===1){if(S.mod.ta.thr||S.mod.ta.min)noi('moc');const t=sum(),n=thr();if(t>=n-3&&t<=n)noi('sat',n)}
 if(doi.length){const[k,...a]=doi[0];cho='t';ve(GOI[k](...a),k==='moc'?MOC:0,1,k!=='moc',MAT[k])}else{cho=null;an()}}
setInterval(nhip,120);
/* Lượt 1 chỉ cho bấm đúng chỗ đang chỉ */
const chan=e=>{if(el.contains(e.target)||!kb()||!S||S.over||S.phase>=4||cho==null)return;if(e.type==='keydown'&&!['Enter',' '].includes(e.key))return;
 const c=e.target.closest?.('[data-c]'),f=e.target.closest?.('[data-f]'),bn=e.target.closest?.('[data-b],[data-o],#cdp');if(bn)return;const o=typeof cho==='number'?cho:cho[0]==='k'?+cho[1]:-1,nu=e.target.closest?.('[data-u]')?.dataset.u;if(c&&+c.dataset.c===o)return;if(cho[0]==='k'&&S.tgtWait&&nu&&U(nu).side==='dich')return;const g=e.target.closest?.('[data-e]')?.dataset.e;if((cho[0]==='u'&&nu===(cho==='u'?'mi':cho.slice(2)))||(cho[0]==='d'&&nu===cho.slice(2))||(cho[0]==='e'&&g===cho[1])){if(e.type!=='pointerdown')setTimeout(()=>{if(cho[0]!=='u')xem=document.querySelector('#tip').innerHTML;b++;nhip()});return}if(cho==='f'&&f)return;e.stopPropagation();e.preventDefault();el.querySelector('.lo')?.animate([{transform:'none'},{transform:'translateX(.4em)'},{transform:'translateX(-.4em)'},{transform:'none'}],180)};
for(const t of['pointerdown','click','keydown'])bt.addEventListener(t,chan,true);
el.addEventListener('click',e=>{const h=e.target.closest('[data-h]')?.dataset.h;if(!h)return;e.stopPropagation();if(h==='bo'){on=false;doi.length=0;an();return}
 if(kb()?.[b])b++;else doi.shift();hien='';nhip();if(!el.contains(document.activeElement))bt.querySelector('[data-c="0"]')?.focus?.({preventScroll:true})});
const t0=Tran.start;Tran.start=(st,tm,a)=>{on=a>=1&&a<=3&&Ai.get().qua===a-1;ma=a;b=0;luot=0;luotXong=0;da={};doi.length=0;cho=null;an();t0(st,tm,a)};
const l0=Tran.load;Tran.load=t=>{on=false;an();l0(t)};
}
