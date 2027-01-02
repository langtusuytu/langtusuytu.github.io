/* Bộ luật trận hệ Nghiệp, lấy từ bản thử web (sim17). Không chứa phần hiển thị. */
const DEF = {
  jinHp:1300, jinAtk:100, jinDef:40, jinSpd:10,
  miHp:900, miAtk:135, miDef:20, miSpd:14,
  dcHp:900, dcAtk:130, dcDef:30, dcSpd:10,
  deHp:650, deAtk:100, deDef:25, deSpd:11,
  quaHp:500, quaAtk:110, quaDef:10, quaSpd:15, quaT:15,
  tdR:'2-4', moR:'3-6', tdPct:6, moC:0.3, bayDan:10, tpPct:5, tpW:2, tpDot:5, qMiss:25,
  nsHp:2500, nsAtk:115, nsDef:50, nsSpd:13, nsT:16, soiHp:700, soiAtk:110, soiDef:20, soiSpd:17,
  gbR:'2-4', cxlR:'5-8', lkR:'3-6', cxR:'4-7', hcR:'2-5',
  gbHeal:2, cxlC:0.07, lkHeal:1.25, lkDef:10, cxC:0.05, hcPct:5, hcHeal:1.25, bleedPct:7, bleedHeal:10, bleedMax:5, huyetLang:25, huyetNhuoc:20,
  skHp:1000, skAtk:115, skDef:25, skSpd:14,
  hvR:'3-6', htaR:'3-6', hsR:'6-9', hvC:0.24, htaC:0.22, hsC:0.45, htaSlow:20, htaBleed:1, hsLs:3, stunPct:35, critBase:5, critPer:8, critMult:150,
  jinRg:3, miRg:6, skRg:4, dcRg:2, deRg:3, quaRg:4, nsRg:2, soiRg:2,
  sgHp:1200, sgAtk:125, sgDef:35, sgSpd:12, sgRg:3,
  ccR:'2-5', taR:'3-6', skR2:'5-9', burnPct:3, ccPct:3, taC:0.22, nkC:0.35, noDmg:75, noMax:6, nkLs:50, batKhuat:10,
  svbHp:2000, svbAtk:120, svbDef:40, svbSpd:11, svbT:13, vbR:'3-6', buaHp:200, buaAtk:115, buaDef:25, buaRg:4, buaHeal:2, buaDecay:20, buaMin:40,
  bvC:0.04, bdC:0.03, bxC:0.03, bxStun:15, buaVangRed:40, hcqR:'7-9', hcqC:0.6, hcqTurns:5,
  amPct:10, amMax:5, ngDmg:50, ngDef:50,
  m4Hp:120, m4Atk:105, m5Hp:130, m5Atk:105, m9Hp:82, m9Atk:82, m10Hp:92, m10Atk:95, pvpT:15,
  mlHp:1000, mlAtk:110, mlDef:30, mlSpd:15, mlRg:5,
  mltR:'2-5', mlsR:'4-8', mliR:'2-5', qlMax:5, qlStrike:17, klR:'7-9', klC:1.0, mlsC:0.27, gaPct:1.5, mlsBuff:10,
  snHp:850, snAtk:145, snDef:20, snSpd:16, snRg:3, sntR:'2-5', snsR:'4-8', sniR:'3-6', snCrit:10, snCritN:6, snCdN:10, snsC:0.32, sniC:0.09, snHeal:10, snAtkUp:20,
  cnHp:1700, cnAtk:115, cnDef:45, cnSpd:8, cnRg:2, cntR:'2-4', cnsR:'4-7', cniR:'3-6', cntDef:6, cnsC:0.3, cnStun:25, cniC:0.07, cnRed:15,
  fyHp:1100, fyAtk:135, fyDef:25, fySpd:15, fyRg:6, fytR:'2-5', fysR:'5-9', fyiR:'3-6', fysC:0.3, fyPen:50, fyiC:0.22, fySteal:8, fyDbl:15, fyDblQ:15, tnChance:40, tnC:0.6, tnGain:10,
  hfHp:1100, hfAtk:135, hfDef:20, hfSpd:15, hfRg:6, hfMax:7, hftR:'2-5', hfsR:'5-9', hfiR:'3-6', hftLv:2, hftGa:0.5, hfsC:0.4, hfiC:0.03, hfiDef:20, hfiLv:1, hfXa:1.6,
  laHp1:2000, laAtk1:150, laDef1:45, laSpd1:12, laHp2:2000, laAtk2:174, laDef2:25, laSpd2:16, laRg:5, laT:14, latR:'2-5', lasR:'5-9', laiR:'3-6', laPrep:50, laTp:25, laKi:20, laKiMax:10, laPen:50, laCc:6, laDot:25, latHeal:1, latBuff:10, lasC:0.11, lasFall:80, lasHeal:20, laiC:0.12, laiAtk:20, laiDef:10,
  rmHp:1100, rmAtk:120, rmDef:40, rmSpd:11, rmRg:2, rwHp:750, rwAtk:125, rwDef:20, rwSpd:14, rwRg:5, rmtR:'2-5', rmiR:'3-6', rwsR:'5-9', rwiR:'3-6', rmRed:20, rmPhan:0.12, rmLan:3, rwsC:0.12, rwsTang:15, rwiC:0.16, rwiThieu:3, rbNg:5, rbLao:0.6, rbChoang:70, rbTan:3, rbTanX:4,
  tvHp:950, tvAtk:125, tvDef:45, tvSpd:15, tvRg:2, xtHp:660, xtAtk:150, xtDef:20, xtSpd:12, xtRg:6, tvtR:'2-5', tvsR:'4-7', xtsR:'5-9', xtiR:'3-6', tvRed:20, tvHeal:5, tvGa:1, tvsC:0.24, tvWeak:15, tvDef2:20, xtsC:0.2, xtPen:50, xtBan2:50, xtLan:50, xtThem:30, xtiC:0.16, xtNguong:60, bwMax:3, bwSm:15,
  hcsHp:1350, hcsAtk:140, hcsDef:25, hcsSpd:11, hcsRg:4, hctR:'2-5', hcsR2:'5-9', hcbR:'2-5', hctHeal:4, hctAlone:33, hcsCost:3, hcsC:0.4, hcbC:0.06, hcsDeath:0.6,
  ichHp:1450, ichAtk:95, ichDef:45, ichSpd:9, ichRg:2, ictR:'2-5', icsR:'4-8', ickR:'3-6', icFlat:30, icHeal:2.5, icsC:0.24, hanhMk:20, tauntW:4, tdefPct:8, dhPct:10,
  chsHp:1000, chsAtk:135, chsDef:25, chsSpd:10, chsRg:4, chtR:'2-5', chsR:'4-7', chrR:'3-6', chtGa:3, chtBurst:0.6, chsC:0.2, chsWeakB:40, chrHp:40, tbxC:0.17, chsRed:20,
  tbHp:620, tbAtk:113, tbDef:20, tbSpd:12, tbRg:3, tbtR:'2-4', tbsR:'3-6', tbBuff:4, tbC:0.27, tbWeak:15, hsAtk:10, hsDef:10,
  norHp:900, norAtk:140, norDef:30, norSpd:18, norRg:3, kicR:'2-5', ldR:'3-6', lzR:'5-9', kicC:0.18, kicSpd:5, ldC:0.22, lzC:0.36, laBonus:30, laBoom:30, ksPct:10, anhDo:50, anhMax:2,
  gkHp:1000, gkAtk:115, gkDef:35, gkSpd:13, gkRg:3, gksR:'5-9', gktR:'2-5', gkiR:'3-6', gksC:0.11, gksM:0.14, gktGa:3.5, gktHoi:2.5, gkiC:0.28, gkAn:3, gkMax:10, gkPt:8, gkTang:20, gkTam:2,
  nmHp:950, nmAtk:115, nmDef:30, nmSpd:16, nmRg:5, dhcR:'2-5', hqpR:'5-9', tcaR:'3-6', dhcC:0.22, hqpC:0.28, hqpChoang:50, tcaC:0.14, ttPct:30, ttHoi:6, nmKhang:3,
  dvHp:950, dvAtk:100, dvDef:30, dvSpd:16, dvRg:5, dvSR:'3-6', dvIR:'2-5', dvTR:'3-6', dvSC:0.28, dvSH:1, dvSpd2:50, dvIA:4, dvIB:9, dvTC:0.42, dvTH:2.5, dvTB:50, dvMonH:5, dvMoi:1, dvJk:21, dvHoi:0.2, dvCong:1, dvMonNg:1,
  sgvHp:1150, sgvAtk:100, sgvDef:35, sgvSpd:13, sgvRg:5, sgtR:'2-5', sgsR:'5-9', sgiR:'4-7', sgtDef:4, sgtHoi:1, sgsC:0.06, sgsGoc:2, sgWeak:15, sgiTroi:8, sgiHut:0.05, mocT:2, mocMax:5, mocAtk:4, mocHoi:2, mocGa:3,
  joHp:950, joAtk:95, joDef:30, joSpd:17, joRg:5, jtR:'2-5', jsR:'2-5', jcR:'2-5', jtHeal:1.5, jsAtk:4, jsCrit:3, jcC:0.04, joTp:1, joGiam:3,
  pxHp:1100, pxAtk:120, pxDef:30, pxSpd:13, pxRg:4,
  phnR:'2-5', nhR:'5-9', phgR:'2-5', phnGa:2.5, phnHeal:30, nhC:0.18, phgC:0.07, thieuPct:6, thieuMax:10, hnMax:1,
  /* sức mạnh địch theo màn (Máu và Tấn công), để độ khó 12 ải tăng dần */
  heSo:{1:0.85,3:0.8,6:1.05,17:1.4,18:1.6,19:1.2,16:1.1,20:1.3,21:1.25},
  enemyT:14, lanh:5, minDuyen:12, nguong:18, turnLimit:20, bossTurnLimit:30,
  nbR:'6-9', vtR:'2-4', nvR:'1-8', dmR:'5-8', lhR:'4-7', dm2R:'5-8', ddtR:'2-4',
  tlR:'2-5', ntR:'5-9', ltR:'3-7', tlPct:4, ntC:0.13, ltC:0.22, tePct:20, muiMax:5, muiPct:0, mstPct:3, mstMax:10,
  nbC:0.17, nbNhiet:25, vtDef:5, nvRed:40, nvRed0:30, nvC:0.15, nvWeak:15,
  dmC:0.3, lhC:0.12, ddtDef:6
};
let P = {...DEF};globalThis.luatP=()=>P;
const PH = ['Bắt đầu lượt','Tiền duyên','Khai Môn','Liều','Lật Nghiệp','Phân định','Giao chiến','Hết lượt'];
const CAN = {Tham:'Tham',San:'Sân',Si:'Si'};
/* PvP: CHU = phe đứng trước trong mọi vòng lặp ('ta' trên máy chủ phòng, 'dich' trên máy khách), nên hai máy tính cùng thứ tự. */
let CHU='ta',HAI=['ta','dich'],hat=1,chung=false;
const RN=()=>{if(!chung)return Math.random();hat=(hat+0x6D2B79F5)|0;let t=Math.imul(hat^hat>>>15,1|hat);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const rng = (a,b)=>a+Math.floor(RN()*(b-a+1));
const rr = s=>{const m=String(s).split('-').map(Number);return [m[0],m[1]??m[0]]};
const amp = n=>Math.round(n*(1+(11-n)*0.1));
const esc = s=>String(s);

/* ================= LUẬT ================= */
let S, LOG=[], EV=[];
function log(t,cls){LOG.push({t,cls})}
function snap(){return []}
function ev(type,o={}){EV.push({type,...o})}

function skills(){
  return {
    NB:{id:'NB',name:'Nghịch Bạo',can:'San',range:rr(P.nbR),kind:'aoe',mon:{min:-1,nhiet:1}},
    VT:{id:'VT',prio:true,name:'Viêm Thuẫn',can:'Tham',range:rr(P.vtR),kind:'self',mon:{thr:1,nhiet:1}},
    NV:{id:'NV',prio:true,name:'Nghịch Viêm',can:'Si',range:rr(P.nvR),kind:'self',mon:{dinh:1,nhiet:1}},
    SGT:{id:'SGT',name:'Sinh Mộc Hộ Mệnh',can:'Tham',range:rr(P.sgtR),kind:'ally',mon:{thr:1}},
    SGS:{id:'SGS',name:'Mộc Long Trấn Thế',can:'San',range:rr(P.sgsR),kind:'rand3',mon:{min:-1}},
    SGI:{id:'SGI',name:'Triền Mộc Đoạt Mệnh',can:'Si',range:rr(P.sgiR),kind:'single',mon:{dinh:1}},
    TL:{id:'TL',name:'Tụ Lực',can:'Tham',range:rr(P.tlR),kind:'self',mon:{thr:1,mui:1}},
    NT:{id:'NT',name:'Ngân Tiễn Bạo Vũ',can:'San',range:rr(P.ntR),kind:'multi',mon:{min:-1,mui:1}},
    LT:{id:'LT',name:'Lôi Tiễn',can:'Si',range:rr(P.ltR),kind:'single',mon:{dinh:1,mui:1}},
    TD:{id:'TD',name:'Thăm dò',can:'Tham',range:rr(P.tdR),kind:'self',mon:{thr:-1}},
    MO:{id:'MO',name:'Mổ',can:'San',range:rr(P.moR),kind:'single',mon:{thiphi:1}},
    GB:{id:'GB',name:'Gọi bầy',can:'Tham',range:rr(P.gbR),kind:'self',mon:{quyet:1}},
    CXL:{id:'CXL',name:'Cào Xé Cuồng Loạn',can:'San',range:rr(P.cxlR),kind:'single',mon:{bleed:1}},
    LK:{id:'LK',prio:true,name:'Lang Khiếu',can:'Si',range:rr(P.lkR),kind:'self',mon:{quyetTeam:1}},
    CX:{id:'CX',name:'Cào Xé',can:'San',range:rr(P.cxR),kind:'single',mon:{quyet:1}},
    HC:{id:'HC',name:'Hộ Chủ',can:'Si',range:rr(P.hcR),kind:'self',mon:{thr:1}},
    HV:{id:'HV',name:'Huyết Vũ',can:'Tham',range:rr(P.hvR),kind:'single',mon:{bleed:1}},
    HTA:{id:'HTA',name:'Huyết Tỏa',can:'Si',range:rr(P.htaR),kind:'single',mon:{thiphi:1}},
    HS:{id:'HS',name:'Huyết Sát',can:'San',range:rr(P.hsR),kind:'single',mon:{bleed:1}},
    CC:{id:'CC',name:'Cuồng Chiến',can:'Tham',range:rr(P.ccR),kind:'self',mon:{thr:1,no:1}},
    NK:{id:'NK',name:'Nộ Quyền',can:'San',range:rr(P.skR2),kind:'single',mon:{min:-1,no:1}},
    TA:{id:'TA',name:'Trấn Áp',can:'Si',range:rr(P.taR),kind:'single',mon:{dinh:1,no:1}},
    MLT:{id:'MLT',name:'Quang Lôi Gia Hộ',can:'Tham',range:rr(P.mltR),kind:'self',mon:{thr:-1,ql:2}},
    MLS:{id:'MLS',name:'Tam Tinh Lôi Phạt',can:'San',range:rr(P.mlsR),kind:'rand3',mon:{quyet:1}},
    MLI:{id:'MLI',name:'Quang Lôi Hộ Thân',can:'Si',range:rr(P.mliR),kind:'ally',mon:{ql:1}},
    SNT:{id:'SNT',name:'Mài Đao',can:'Tham',range:rr(P.sntR),kind:'self',mon:{quyet:1}},
    SNS:{id:'SNS',name:'Cắt Mạch',can:'San',range:rr(P.snsR),kind:'single',mon:{quyet:1}},
    SNI:{id:'SNI',name:'Loạn Đao',can:'Si',range:rr(P.sniR),kind:'self',mon:{quyet:1}},
    CNT:{id:'CNT',name:'Thạch Bì',can:'Tham',range:rr(P.cntR),kind:'self',mon:{thr:1}},
    CNS:{id:'CNS',name:'Cự Quyền',can:'San',range:rr(P.cnsR),kind:'single',mon:{min:-1}},
    CNI:{id:'CNI',prio:true,name:'Cự Hống',can:'Si',range:rr(P.cniR),kind:'aoe',mon:{dinh:1}},
    FYT:{id:'FYT',name:'Lệnh Truy Nã',can:'Tham',range:rr(P.fytR),kind:'self',mon:{quyet:1}},
    FYS:{id:'FYS',name:'Đạn Xuyên Phá',can:'San',range:rr(P.fysR),kind:'single',mon:{quyet:1}},
    FYI:{id:'FYI',name:'Đạn Khóa Mục Tiêu',can:'Si',range:rr(P.fyiR),kind:'single',mon:{quyet:1}},
    HCT:{id:'HCT',name:'Huyết Tế',can:'Tham',range:rr(P.hctR),kind:'self',mon:{thiphiRand:1}},
    HCK:{id:'HCK',name:'Huyết Chú',can:'San',range:rr(P.hcsR2),kind:'single',mon:{thiphiAll:1}},
    HCB:{id:'HCB',name:'Huyết Vũ Chú',can:'Si',range:rr(P.hcbR),kind:'all',mon:{thiphiRand:1}},
    ICT:{id:'ICT',name:'Thiết Thuẫn',can:'Tham',range:rr(P.ictR),kind:'self',mon:{quyet:1}},
    ICS:{id:'ICS',prio:true,name:'Phá Trận Thương',can:'San',range:rr(P.icsR),kind:'single',mon:{quyetHanh:1}},
    ICK:{id:'ICK',prio:true,name:'Chiến Hống',can:'Si',range:rr(P.ickR),kind:'self',mon:{quyetHanhRand:1}},
    CHT:{id:'CHT',name:'Hồn Thuẫn',can:'Tham',range:rr(P.chtR),kind:'self',mon:{thiphiRand:1}},
    CHS:{id:'CHS',name:'Oán Hồn Kích',can:'San',range:rr(P.chsR),kind:'single',mon:{thiphiAll:1}},
    CHR:{id:'CHR',name:'Chiêu Hồn',can:'Si',range:rr(P.chrR),kind:'self',mon:{thiphiRand:1}},
    TBX:{id:'TBX',name:'Tự Hủy',can:'San',range:rr('5-8'),kind:'all',mon:{}},
    HFT:{id:'HFT',name:'Tái Vũ',can:'Tham',range:rr(P.hftR),kind:'self',mon:{thr:1,lv:1}},
    HFS:{id:'HFS',name:'Phi Vũ',can:'San',range:rr(P.hfsR),kind:'single',mon:{min:-1,lv:1}},
    HFI:{id:'HFI',name:'Loạn Vũ',can:'Si',range:rr(P.hfiR),kind:'single',mon:{dinh:1,lv:1}},
    LPT:{id:'LPT',name:'Chiến Mã Khai Trận',can:'Tham',range:[4,8],kind:'self',prio:true,mon:{}},
    LTH:{id:'LTH',name:'Chiến Mã Hồi Nguyên',can:'Tham',range:rr(P.latR),kind:'self',mon:{thr:1}},
    LSA:{id:'LSA',name:'Chiến Mã Liên Kích',can:'San',range:rr(P.lasR),kind:'quet',mon:{quyet:1,dmgTurn:1}},
    LSI:{id:'LSI',name:'Hồi Mã Thương',can:'Si',range:rr(P.laiR),kind:'self',prio:true,mon:{quyet:1,defTurn:1}},
    RMT:{id:'RMT',prio:true,name:'Hỏa Giáp Phản Kích',can:'Tham',range:rr(P.rmtR),kind:'self',mon:{quyet:1}},
    RMI:{id:'RMI',prio:true,name:'Giỏi Thì Đến Đây',can:'Si',range:rr(P.rmiR),kind:'self',mon:{quyet:1}},
    RWS:{id:'RWS',name:'Liệt Diễm Cước',can:'San',range:rr(P.rwsR),kind:'aoe',mon:{thiphiAll:1}},
    RWI:{id:'RWI',name:'Lưu Tinh Hỏa Quyền',can:'Si',range:rr(P.rwiR),kind:'single',mon:{thiphi:1}},
    TVT:{id:'TVT',prio:true,name:'Đứng Sau Lưng Tôi',can:'Tham',range:rr(P.tvtR),kind:'self',mon:{thr:1}},
    TVS:{id:'TVS',name:'Đập Tan Trật Tự',can:'San',range:rr(P.tvsR),kind:'single',mon:{dinh:1}},
    XTS:{id:'XTS',name:'Xuyên Vân Đạn',can:'San',range:rr(P.xtsR),kind:'single',mon:{quyet:1}},
    XTI:{id:'XTI',name:'Phong Tỏa Đạn',can:'Si',range:rr(P.xtiR),kind:'single',mon:{quyet:1}},
    TBT:{id:'TBT',name:'Cổ Vũ',can:'Tham',range:rr(P.tbtR),kind:'self',mon:{thr:1}},
    TBS:{id:'TBS',name:'Chém Nhụt Chí',can:'Si',range:rr(P.tbsR),kind:'single',mon:{dinh:1}},
    KIC:{id:'KIC',name:'Kích Lôi',can:'Tham',range:rr(P.kicR),kind:'far',mon:{quyet:1}},
    LDI:{id:'LDI',name:'Lôi Điểu',can:'Si',range:rr(P.ldR),kind:'single',mon:{quyet:1}},
    LZ:{id:'LZ',name:'Lôi Diệt',can:'San',range:rr(P.lzR),kind:'single',mon:{dmgTurn:1}},
    DHC:{id:'DHC',name:'Di Họa Chú',can:'Tham',range:rr(P.dhcR),kind:'single',mon:{thiphiRand:1}},
    HQP:{id:'HQP',name:'Hồn Quang Phán Quyết',can:'San',range:rr(P.hqpR),kind:'single',mon:{thiphiAll:1}},
    TCA:{id:'TCA',name:'Tam Căn Chú Ấn',can:'Si',range:rr(P.tcaR),kind:'single',mon:{thiphi:1}},
    GKT:{id:'GKT',name:'Hồng Ngọc Ma Giáp',can:'Tham',range:rr(P.gktR),kind:'self',mon:{thr:1}},
    GKS:{id:'GKS',name:'Hồng Ngọc Kiếm Vũ',can:'San',range:rr(P.gksR),kind:'rand3',mon:{min:-1}},
    GKI:{id:'GKI',prio:2,name:'Nhất Niệm Trảm',can:'Si',range:rr(P.gkiR),kind:'single',mon:{dinh:1}},
    DVS:{id:'DVS',name:'Hồng Gai',can:'San',range:rr(P.dvSR),kind:'dual',mon:{thrDich:1}},
    DVI:{id:'DVI',name:'Tử Đằng',can:'Si',range:rr(P.dvIR),kind:'dual',mon:{thiphiRand:1}},
    DVT:{id:'DVT',name:'Lục Cúc',can:'Tham',range:rr(P.dvTR),kind:'dual',mon:{hoiYeu:1}},
    JT:{id:'JT',name:'Khích Lệ',can:'Tham',range:rr(P.jtR),kind:'self',mon:{thiphiRand:1}},
    JS:{id:'JS',name:'Hiệu Lệnh Xung Phong',can:'San',range:rr(P.jsR),kind:'ally',mon:{thiphiAll:1}},
    JC:{id:'JC',name:'Áp Đảo Tinh Thần',can:'Si',range:rr(P.jcR),kind:'single',mon:{thiphi:1}},
    PHN:{id:'PHN',name:'Phượng Hoàng Nhập Thể',can:'Tham',range:rr(P.phnR),kind:'self',mon:{thieuBurning:1}},
    NH:{id:'NH',name:'Nghiệp Hỏa',can:'San',range:rr(P.nhR),kind:'aoe',mon:{thiphiAll:1}},
    PHG:{id:'PHG',name:'Phượng Hoàng Giáng Thế',can:'Si',range:rr(P.phgR),kind:'all',mon:{thiphiMostBurn:1}},
    VBV:{id:'VBV',name:'Vẽ Bùa Vàng',can:'Tham',range:rr(P.vbR),kind:'self',bua:'bv',mon:{thiphiRand:1}},
    VBD:{id:'VBD',name:'Vẽ Bùa Đỏ',can:'San',range:rr(P.vbR),kind:'self',bua:'bd',mon:{thiphiAll:1}},
    VBX:{id:'VBX',name:'Vẽ Bùa Xanh',can:'Si',range:rr(P.vbR),kind:'self',bua:'bx',mon:{thiphiRand:1}},
    HCV:{id:'HCV',name:'Hắc Cầu – Tham',can:'Tham',range:rr(P.hcqR),kind:'all',mon:{}},
    HCD:{id:'HCD',name:'Hắc Cầu – Sân',can:'San',range:rr(P.hcqR),kind:'all',mon:{}},
    HCX:{id:'HCX',name:'Hắc Cầu – Si',can:'Si',range:rr(P.hcqR),kind:'all',mon:{}},
    DM:{id:'DM',name:'Đấm mạnh',can:'San',range:rr(P.dmR),kind:'single',mon:{quyet:1}},
    LH:{id:'LH',name:'Đấm liên hoàn',can:'San',range:rr(P.lhR),kind:'single',mon:{quyet:1}},
    DM2:{id:'DM2',name:'Đấm mạnh',can:'San',range:rr(P.dm2R),kind:'single',mon:{thr:1}},
    DDT:{id:'DDT',prio:true,name:'Đừng đánh tôi',can:'Tham',range:rr(P.ddtR),kind:'self',mon:{dinh:1}}
  };
}
let SK;
/* Kế thừa: mỗi phiên bản được đổi chiêu cùng Căn với phiên bản khác của chính nhân vật đó.
   KETHUA = {kind:{San:id,Tham:id,Si:id}}. Nhiệt, Mũi Tên Bạc, Quang Lôi do chính chiêu tạo ra nên đi theo chiêu; nội tại thì không. */
globalThis.KETHUA=globalThis.KETHUA||{};
const NHOM={jin:['NB','VT','NV'],jg:['SGS','SGT','SGI'],mi:['NT','TL','LT'],ml:['MLS','MLT','MLI'],nor:['LZ','KIC','LDI'],nm:['HQP','DHC','TCA'],mg:['GKS','GKT','GKI']},ANHEM={jin:['jg'],jg:['jin'],mi:['ml','mg'],ml:['mi','mg'],mg:['mi','ml'],nor:['nm'],nm:['nor']};
const keThua=u=>{const c=KETHUA[u.kind];if(!c||!NHOM[u.kind])return;u.skills=u.skills.map(id=>{const m=c[SK[id].can];return m&&SK[m]&&SK[m].can===SK[id].can&&ANHEM[u.kind].some(b=>NHOM[b].includes(m))?m:id})};
function unit(o){return {rinh:null,an:0,ma:0,maT:0,bay:null,nmT:0,nmK:0,moc:0,mocD:0,reN:0,reT:0,troiN:0,troiT:0,troiAtk:0,troiBy:null,dvDem:0,dvJ:0,dvCham:0,dvNhanh:0,dvChan:0,lv:0,lvC:0,snUp:null,truyNa:0,fyLock:0,fyHitT:0,fyGain:0,taunt:0,tdef:0,dh:0,flatRed:0,hanhMark:0,loiAn:0,loiAnBy:null,loiAnh:0,anhC:0,anhL:null,spdUp:null,age:0,summons:0,am:0,thieu:0,thieuAtk:0,thieuT:0,pxHeal:0,ql:0,shield:0,shieldT:0,no:0,stunNext:0,hitSieg:0,pos:0,rg:1,slow:0,stun:0,bleed:0,bleedAtk:0,thiPhi:0,atkB:[],mui:0,tlNow:0,tlNext:0,tieLiet:0,nhiet:0,dinh:0,quyet:0,bongCu:0,defB:[],weak:null,stance:null,immune:false,...o,hp:o.maxhp}}
/* Kẻ địch lẻ và các màn 17-20 (ải 6, 7, 8, 10) */
const DICH={tb:k=>unit({id:'tb'+k,tanBinh:true,name:'Tân Binh '+k,side:'dich',mon:'Tâm',maxhp:P.tbHp,atk:P.tbAtk,def:P.tbDef,spd:P.tbSpd,rg:P.tbRg,skills:['TBT','TBS'],bias:'Si'}),chs:()=>unit({id:'chs',name:'Morris',side:'dich',mon:'Ngôn',maxhp:P.chsHp,atk:P.chsAtk,def:P.chsDef,spd:P.chsSpd,rg:P.chsRg,skills:['CHT','CHS','CHR'],bias:'Si'}),hcs:()=>unit({id:'hcs',name:'Hexley',side:'dich',mon:'Ngôn',maxhp:P.hcsHp,atk:P.hcsAtk,def:P.hcsDef,spd:P.hcsSpd,rg:P.hcsRg,skills:['HCT','HCK','HCB'],bias:'San'}),cn:()=>unit({id:'cn',name:'Gang Yi',side:'dich',mon:'Tâm',maxhp:P.cnHp,atk:P.cnAtk,def:P.cnDef,spd:P.cnSpd,rg:P.cnRg,skills:['CNT','CNS','CNI'],bias:'Si'}),sn:()=>unit({id:'sn',name:'Shizuka',side:'dich',mon:'Hành',maxhp:P.snHp,atk:P.snAtk,def:P.snDef,spd:P.snSpd,rg:P.snRg,skills:['SNT','SNS','SNI'],bias:'Si'})};
const DICHAI={17:()=>[DICH.tb(1),DICH.tb(2),DICH.chs()],18:()=>[DICH.tb(1),DICH.tb(2),DICH.tb(3),DICH.hcs()],19:()=>[DICH.cn(),DICH.sn(),DICH.hcs()],20:()=>[DICH.cn(),DICH.tb(1),DICH.tb(2),DICH.chs()],21:()=>[DICH.rb('m'),DICH.rb('w'),DICH.hcs(),DICH.hf()]};
Object.assign(DICH,{rb:g=>g==='m'?unit({id:'rm1',red:'m',name:'RB nam',side:'dich',mon:'Hành',maxhp:P.rmHp,atk:P.rmAtk,def:P.rmDef,spd:P.rmSpd,rg:P.rmRg,skills:['RMT','RMI'],bias:'Tham'}):unit({id:'rw1',red:'w',name:'RB nữ',side:'dich',mon:'Ngôn',maxhp:P.rwHp,atk:P.rwAtk,def:P.rwDef,spd:P.rwSpd,rg:P.rwRg,skills:['RWS','RWI'],bias:'Si'}),hf:()=>unit({id:'hf',name:'Hrafna',side:'dich',mon:'Tâm',maxhp:P.hfHp,atk:P.hfAtk,def:P.hfDef,spd:P.hfSpd,rg:P.hfRg,skills:['HFT','HFS','HFI'],bias:'Tham'})});
const DEF_TEAM={1:['jin'],2:['mi','jin'],3:['mi','jin','seki'],4:['sieg'],5:['sieg','px'],6:['jin','sieg','seki','px','jo'],7:['jin','nor'],8:['ich','nor'],9:['ich','nor','fy']};
function heroes(team,keep,side){const H={
    mi:()=>unit({id:'mi',name:'Miles',side:'ta',mon:'Tâm',maxhp:P.miHp,atk:P.miAtk,def:P.miDef,spd:P.miSpd,rg:P.miRg,skills:['TL','NT','LT'],bias:'Tham'}),
    jin:()=>unit({id:'jin',name:'Jin',side:'ta',mon:'Tâm',maxhp:P.jinHp,atk:P.jinAtk,def:P.jinDef,spd:P.jinSpd,rg:P.jinRg,skills:['NB','VT','NV'],bias:'Si'}),
    jg:()=>unit({id:'jg',name:'Jin',side:'ta',mon:'Tâm',maxhp:P.sgvHp,atk:P.sgvAtk,def:P.sgvDef,spd:P.sgvSpd,rg:P.sgvRg,skills:['SGT','SGS','SGI'],bias:'Tham'}),
    ml:()=>unit({id:'ml',name:'Miles',side:'ta',mon:'Hành',maxhp:P.mlHp,atk:P.mlAtk,def:P.mlDef,spd:P.mlSpd,rg:P.mlRg,skills:['MLT','MLS','MLI'],bias:'Tham'}),
    sieg:()=>unit({id:'sieg',name:'Sieg',side:'ta',mon:'Tâm',maxhp:P.sgHp,atk:P.sgAtk,def:P.sgDef,spd:P.sgSpd,rg:P.sgRg,skills:['CC','NK','TA'],bias:'San'}),
    fy:()=>unit({id:'fy',name:'Fynn',side:'ta',mon:'Hành',maxhp:P.fyHp,atk:P.fyAtk,def:P.fyDef,spd:P.fySpd,rg:P.fyRg,skills:['FYT','FYS','FYI'],bias:'San'}),
    ich:()=>unit({id:'ich',name:'Ichiharu',side:'ta',mon:'Hành',maxhp:P.ichHp,atk:P.ichAtk,def:P.ichDef,spd:P.ichSpd,rg:P.ichRg,skills:['ICT','ICS','ICK'],bias:'Tham'}),
    nor:()=>unit({id:'nor',name:'Norman',side:'ta',mon:'Hành',maxhp:P.norHp,atk:P.norAtk,def:P.norDef,spd:P.norSpd,rg:P.norRg,skills:['KIC','LZ','LDI'],bias:'Si'}),
    nm:()=>unit({id:'nm',name:'Norman',side:'ta',mon:'Ngôn',maxhp:P.nmHp,atk:P.nmAtk,def:P.nmDef,spd:P.nmSpd,rg:P.nmRg,skills:['DHC','HQP','TCA'],bias:'Si'}),
    mg:()=>unit({id:'mg',name:'Miles',side:'ta',mon:'Tâm',maxhp:P.gkHp,atk:P.gkAtk,def:P.gkDef,spd:P.gkSpd,rg:P.gkRg,skills:['GKT','GKS','GKI'],bias:'Tham'}),
    dv:()=>unit({id:'dv',name:'David',side:'ta',mon:'Ngôn',maxhp:P.dvHp,atk:P.dvAtk,def:P.dvDef,spd:P.dvSpd,rg:P.dvRg,skills:['DVT','DVS','DVI'],bias:'Tham'}),
    jo:()=>unit({id:'jo',name:'Jonas',side:'ta',mon:'Ngôn',maxhp:P.joHp,atk:P.joAtk,def:P.joDef,spd:P.joSpd,rg:P.joRg,skills:['JT','JS','JC'],bias:'Si'}),
    px:()=>unit({id:'px',name:'Phoenix',side:'ta',mon:'Ngôn',maxhp:P.pxHp,atk:P.pxAtk,def:P.pxDef,spd:P.pxSpd,rg:P.pxRg,skills:['PHN','NH','PHG'],bias:'San'}),
    seki:()=>unit({id:'seki',name:'Seki',side:'ta',mon:'Ngôn',maxhp:P.skHp,atk:P.skAtk,def:P.skDef,spd:P.skSpd,rg:P.skRg,skills:['HV','HTA','HS'],bias:'Si'})};
  const order=keep?team:['jin','ich','sieg','nor','fy','seki','px','jo','dv','nm','jg','mi','ml','mg'].filter(k=>team.includes(k));
  return order.map((k,i)=>{const u=H[k]();u.pos=i+1;u.kind=k;if(side!=='dich')keThua(u);if(side==='dich'){u.side='dich';u.id='x'+k;u.foeHero=true}return u})}
/* o = {chu, hat, chieu:{kind:[mã chiêu]}} ; chieu là bộ chiêu của đối thủ (kể cả chiêu kế thừa) */
function tranMoi(team,eteam,o){
  SK=skills();LOG=[];EV=[];goiQ=[];burstQ=[];bayDan=null;
  CHU=o.chu?'ta':'dich';HAI=o.chu?['ta','dich']:['dich','ta'];hat=o.hat|0;chung=false;
  const A=heroes(team,true),B=heroes(eteam,true,'dich');
  B.forEach(u=>{const c=o.chieu&&o.chieu[u.kind];if(c)u.skills=c.filter(k=>SK[k]);if(team.includes(u.kind))u.name+=' (địch)'});
  S={turn:1,phase:0,over:null,duyenMong:false,dichMong:false,cho:false,dt:{n:0,xong:false,lieu:0,dung:false},picks:{ta:[],dich:[]},mod:{ta:{thr:0,min:0},dich:{thr:0,min:0}},slots:{},open:null,lanhWait:null,res:null,
    stage:11,team,units:o.chu?[...A,...B]:[...B,...A]};
  startTurn();
}
/* lựa chọn gửi qua mạng: chỉ giữ dữ liệu gốc; lat() đổi 'jin' thành 'xjin' và ngược lại */
const lat=id=>id==null?null:id[0]==='x'?id.slice(1):'x'+id;
const goc=p=>({u:p.u,sk:p.sk,n:p.n0??p.n,tien:!!p.tien,lanh:!!p.lanh,target:p.target??null,tpos:p.tpos??null,kl:!!p.kl,...(p.loai?{loai:p.loai}:{}),...(p.mat?{mat:p.mat,jk:p.jk?1:0}:{})});
const guiDi=()=>S.picks.ta.map(goc);
const nhanVe=ds=>ds.map(p=>({...goc(p),u:lat(p.u),target:lat(p.target)}));
/* gộp lựa chọn hai phe thành dữ liệu giống hệt nhau trên hai máy */
function gop(dich){S.picks={ta:S.picks.ta.map(goc),dich:nhanVe(dich)};S.picks.dich.forEach(p=>{if(p.jk)U(p.u).dvJ=0});dvDieu()}
const coSong=sd=>{const t=S.picks[sd].filter(p=>p.tien);return t.length===2&&t.every(p=>p.lanh)};
function vaoKhaiMon(dich){gop(dich);S.cho=false;chung=true;khaiMon();if(!(S.res&&S.res.song))chung=false}
function vaoGiaoChien(dich){gop(dich);S.cho=false;chung=true;if(globalThis.onResolve)onResolve(false);else resolve()}
/* Song duyên: phe nào có thì ra đòn, xếp theo độ ưu tiên rồi Tốc độ */
function songActs(){const r=S.res,p=S.picks,V={vm:true,bust:false};S.res={ta:V,dich:V,first:null};S.picks={ta:r.ta1?p.ta.filter(x=>x.tien):[],dich:r.dich1?p.dich.filter(x=>x.tien):[]};const o=orderActs();S.res=r;S.picks=p;return o}
/* dấu kiểm tra hai máy có giống nhau không */
function dau(){const c=CHU==='ta',L=u=>(u.side===CHU?'A':'B')+(u.side==='ta'?u.id:u.id.slice(1)),so=x=>typeof x==='number'?Math.round(x*1e6)/1e6:x;
  const t=S.turn+'|'+(S.over==='hoa'?'h':S.over?((S.over==='win')===c?'A':'B'):'')+'|'+hat+'|'+S.units.map(u=>[L(u),u.hp,u.maxhp,u.pos,...Object.keys(u).filter(k=>typeof u[k]==='number'&&!['hp','maxhp','pos'].includes(k)).sort().map(k=>k+so(u[k])),'a',...u.atkB.map(b=>b.src+so(b.pct)+'/'+b.turns),'d',...u.defB.map(b=>b.src+so(b.pct)+'/'+b.turns),u.weak?u.weak.turns:'',u.bay?u.bay.loai+u.bay.n+u.bay.turns:'',u.skills.join('')].join(',')).join(';')+'|'+(c?[S.duyenMong,S.dichMong]:[S.dichMong,S.duyenMong]);
  let h=5381;for(let i=0;i<t.length;i++)h=(h*33^t.charCodeAt(i))|0;return{h,t}}
function newGame(stage,team,eteam){
  stage=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].includes(stage)?stage:1;
  const pickTeam=stage===6||stage===10||stage===11||stage===12||stage===13||stage===14||stage>=15;
  team=pickTeam?(team&&team.length?team:['jin','sieg','seki','px','jo']):DEF_TEAM[stage];
  SK=skills(); LOG=[]; EV=[];
  const foes=stage===2?[1,2,3,4,5].map(k=>unit({id:'q'+k,name:'Quạ '+k,side:'dich',mon:'Ngôn',maxhp:P.quaHp,atk:P.quaAtk,def:P.quaDef,spd:P.quaSpd,rg:P.quaRg,skills:['TD','MO'],crow:true}))
   :stage>=17?DICHAI[stage]()
   :stage===16?[1,2].map(k=>unit({id:'tv'+k,bw:'g',tang:1,name:'Thủ vệ '+k,side:'dich',mon:'Tâm',maxhp:P.tvHp,atk:P.tvAtk,def:P.tvDef,spd:P.tvSpd,rg:P.tvRg,skills:['TVT','TVS'],bias:'Tham'})).concat([1,2].map(k=>unit({id:'xt'+k,bw:'x',tang:1,name:'Xạ thủ '+k,side:'dich',mon:'Hành',maxhp:P.xtHp,atk:P.xtAtk,def:P.xtDef,spd:P.xtSpd,rg:P.xtRg,skills:['XTS','XTI'],bias:'San'})))
   :stage===15?[1,2].map(k=>unit({id:'rm'+k,red:'m',name:'RB nam '+k,side:'dich',mon:'Hành',maxhp:P.rmHp,atk:P.rmAtk,def:P.rmDef,spd:P.rmSpd,rg:P.rmRg,skills:['RMT','RMI'],bias:'Tham'})).concat([1,2].map(k=>unit({id:'rw'+k,red:'w',name:'RB nữ '+k,side:'dich',mon:'Ngôn',maxhp:P.rwHp,atk:P.rwAtk,def:P.rwDef,spd:P.rwSpd,rg:P.rwRg,skills:['RWS','RWI'],bias:'Si'})))
   :stage===14?[unit({id:'la',la:1,step:0,ki:0,phan:0,phanN:0,thamT:0,prep:0,gio:0,khoa:0,dau:[],name:'Lancelot',side:'dich',mon:'Hành',maxhp:P.laHp1,atk:P.laAtk1,def:P.laDef1,spd:P.laSpd1,rg:P.laRg,skills:['LTH','LSA','LSI']})]
   :stage===13?[1,2].map(k=>unit({id:'tb'+k,tanBinh:true,name:'Tân Binh '+k,side:'dich',mon:'Tâm',maxhp:P.tbHp,atk:P.tbAtk,def:P.tbDef,spd:P.tbSpd,rg:P.tbRg,skills:['TBT','TBS'],bias:'Si'})).concat([unit({id:'hf',name:'Hrafna',side:'dich',mon:'Tâm',maxhp:P.hfHp,atk:P.hfAtk,def:P.hfDef,spd:P.hfSpd,rg:P.hfRg,skills:['HFT','HFS','HFI'],bias:'Tham'})])
   :stage===12?[unit({id:'ns',name:'Người Sói',side:'dich',mon:'Hành',maxhp:P.nsHp,atk:P.nsAtk,def:P.nsDef,spd:P.nsSpd,rg:P.nsRg,skills:['GB','CXL','LK'],wolf:true}),
      unit({id:'dc',boss:true,name:'Đại ca',side:'dich',mon:'Hành',maxhp:P.dcHp,atk:P.dcAtk,def:P.dcDef,spd:P.dcSpd,rg:P.dcRg,skills:['DM','LH']}),
      unit({id:'de',minion:true,name:'Đàn em',side:'dich',mon:'Tâm',maxhp:P.deHp,atk:P.deAtk,def:P.deDef,spd:P.deSpd,rg:P.deRg,skills:['DM2','DDT']}),
      ...[1,2].map(k=>unit({id:'q'+k,name:'Quạ '+k,side:'dich',mon:'Ngôn',maxhp:P.quaHp,atk:P.quaAtk,def:P.quaDef,spd:P.quaSpd,rg:P.quaRg,skills:['TD','MO'],crow:true}))]
   :stage===4?[unit({id:'dc',boss:true,name:'Đại ca',side:'dich',mon:'Hành',maxhp:Math.round(P.dcHp*P.m4Hp/100),atk:Math.round(P.dcAtk*P.m4Atk/100),def:P.dcDef,spd:P.dcSpd,rg:P.dcRg,skills:['DM','LH']}),
      unit({id:'de',minion:true,name:'Đàn em 1',side:'dich',mon:'Tâm',maxhp:Math.round(P.deHp*P.m4Hp/100),atk:Math.round(P.deAtk*P.m4Atk/100),def:P.deDef,spd:P.deSpd,rg:P.deRg,skills:['DM2','DDT']}),
      unit({id:'de2',minion:true,name:'Đàn em 2',side:'dich',mon:'Tâm',maxhp:Math.round(P.deHp*P.m4Hp/100),atk:Math.round(P.deAtk*P.m4Atk/100),def:P.deDef,spd:P.deSpd,rg:P.deRg,skills:['DM2','DDT']})]
   :stage===5?[1,2,3].map(k=>unit({id:k===1?'dc':'dc'+k,boss:true,name:'Đại ca '+k,side:'dich',mon:'Hành',maxhp:Math.round(P.dcHp*P.m5Hp/100),atk:Math.round(P.dcAtk*P.m5Atk/100),def:P.dcDef,spd:P.dcSpd,rg:P.dcRg,skills:['DM','LH']}))
   :stage===11?heroes(eteam&&eteam.length?eteam:['jin','sieg','seki','px','jo'],true,'dich').map(f=>{if(team.includes(f.kind))f.name+=' (địch)';return f})
   :stage===10?[unit({id:'cn',name:'Cự Nhân',side:'dich',mon:'Tâm',maxhp:P.cnHp,atk:P.cnAtk,def:P.cnDef,spd:P.cnSpd,rg:P.cnRg,skills:['CNT','CNS','CNI'],bias:'Si'}),unit({id:'ns',name:'Người Sói',side:'dich',mon:'Hành',maxhp:P.nsHp,atk:P.nsAtk,def:P.nsDef,spd:P.nsSpd,rg:P.nsRg,skills:['GB','CXL','LK'],wolf:true}),unit({id:'sn',name:'Sát Nhân',side:'dich',mon:'Hành',maxhp:P.snHp,atk:P.snAtk,def:P.snDef,spd:P.snSpd,rg:P.snRg,skills:['SNT','SNS','SNI'],bias:'Si'}),unit({id:'hcs',name:'Huyết Chú Sư',side:'dich',mon:'Ngôn',maxhp:P.hcsHp,atk:P.hcsAtk,def:P.hcsDef,spd:P.hcsSpd,rg:P.hcsRg,skills:['HCT','HCK','HCB'],bias:'San'}),unit({id:'soi',name:'Sói',side:'dich',mon:'Hành',maxhp:P.soiHp,atk:P.soiAtk,def:P.soiDef,spd:P.soiSpd,rg:P.soiRg,skills:['CX','HC'],wolf:true,absent:true})].map(e=>{e.maxhp=Math.round(e.maxhp*P.m10Hp/100);e.hp=e.maxhp;e.atk=Math.round(e.atk*P.m10Atk/100);return e})
   :stage===9?[unit({id:'cn',name:'Cự Nhân',side:'dich',mon:'Tâm',maxhp:P.cnHp,atk:P.cnAtk,def:P.cnDef,spd:P.cnSpd,rg:P.cnRg,skills:['CNT','CNS','CNI'],bias:'Si'}),unit({id:'sn',name:'Sát Nhân',side:'dich',mon:'Hành',maxhp:P.snHp,atk:P.snAtk,def:P.snDef,spd:P.snSpd,rg:P.snRg,skills:['SNT','SNS','SNI'],bias:'Si'}),unit({id:'hcs',name:'Huyết Chú Sư',side:'dich',mon:'Ngôn',maxhp:P.hcsHp,atk:P.hcsAtk,def:P.hcsDef,spd:P.hcsSpd,rg:P.hcsRg,skills:['HCT','HCK','HCB'],bias:'San'})].map(e=>{e.maxhp=Math.round(e.maxhp*P.m9Hp/100);e.hp=e.maxhp;e.atk=Math.round(e.atk*P.m9Atk/100);return e})
   :stage===8?[1,2].map(k=>unit({id:'tb'+k,tanBinh:true,name:'Tân Binh '+k,side:'dich',mon:'Tâm',maxhp:P.tbHp,atk:P.tbAtk,def:P.tbDef,spd:P.tbSpd,rg:P.tbRg,skills:['TBT','TBS'],bias:'Si'})).concat([unit({id:'hcs',name:'Huyết Chú Sư',side:'dich',mon:'Ngôn',maxhp:P.hcsHp,atk:P.hcsAtk,def:P.hcsDef,spd:P.hcsSpd,rg:P.hcsRg,skills:['HCT','HCK','HCB'],bias:'San'})])
   :stage===7?[1,2,3].map(k=>unit({id:'tb'+k,tanBinh:true,name:'Tân Binh '+k,side:'dich',mon:'Tâm',maxhp:P.tbHp,atk:P.tbAtk,def:P.tbDef,spd:P.tbSpd,rg:P.tbRg,skills:['TBT','TBS'],bias:'Si'})).concat([unit({id:'chs',name:'Chiêu Hồn Sư',side:'dich',mon:'Ngôn',maxhp:P.chsHp,atk:P.chsAtk,def:P.chsDef,spd:P.chsSpd,rg:P.chsRg,skills:['CHT','CHS','CHR'],bias:'Si'})])
   :stage===6?[unit({id:'svb',bossSau:true,name:'Sâu Vẽ Bùa',side:'dich',mon:'Ngôn',maxhp:P.svbHp,atk:P.svbAtk,def:P.svbDef,spd:P.svbSpd,rg:1,skills:['VBV','VBD','VBX']}),
      ...[['bv','Bùa Vàng','VBV','HCV'],['bd','Bùa Đỏ','VBD','HCD'],['bx','Bùa Xanh','VBX','HCX']].map(([id,nm,sk,hc])=>unit({id,name:nm,side:'dich',mon:'Ngôn',bua:id,vbSk:sk,hcSk:hc,maxhp:P.buaHp,atk:P.buaAtk,def:P.buaDef,spd:P.svbSpd,rg:P.buaRg,skills:[],absent:true}))]
   :stage===3?[unit({id:'ns',name:'Người Sói',side:'dich',mon:'Hành',maxhp:P.nsHp,atk:P.nsAtk,def:P.nsDef,spd:P.nsSpd,rg:P.nsRg,skills:['GB','CXL','LK'],wolf:true}),
      unit({id:'soi',name:'Sói',side:'dich',mon:'Hành',maxhp:P.soiHp,atk:P.soiAtk,def:P.soiDef,spd:P.soiSpd,rg:P.soiRg,skills:['CX','HC'],wolf:true,absent:true})]
   :[unit({id:'dc',boss:true,name:'Đại ca',side:'dich',mon:'Hành',maxhp:P.dcHp,atk:P.dcAtk,def:P.dcDef,spd:P.dcSpd,rg:P.dcRg,skills:['DM','LH']}),
      unit({id:'de',minion:true,name:'Đàn em',side:'dich',mon:'Tâm',maxhp:P.deHp,atk:P.deAtk,def:P.deDef,spd:P.deSpd,rg:P.deRg,skills:['DM2','DDT']})];
  const hs=P.heSo[stage]||1;if(hs!==1)foes.forEach(u=>{u.maxhp=Math.round(u.maxhp*hs);u.hp=u.absent?u.hp:u.maxhp;u.atk=Math.round(u.atk*hs)});
  goiQ=[];
  S={turn:1,phase:0,over:null,duyenMong:false,picks:{ta:[],dich:[]},mod:{ta:{thr:0,min:0},dich:{thr:0,min:0}},slots:{},open:null,lanhWait:null,res:null,
    stage, team, units:[...heroes(team,pickTeam),...foes]};
  foes.filter(f=>!f.absent).forEach((f,i)=>f.pos=i+1);
  startTurn();
}
const U=id=>S.units.find(u=>u.id===id);
const tLim=()=>(S.stage===6||S.stage===10||S.stage===11||S.stage===12||S.stage===13||S.stage===14)?P.bossTurnLimit:P.turnLimit;
const inR=(a,t)=>a.pos+t.pos-1<=a.rg;
const foesOf=u=>alive(u.side==='ta'?'dich':'ta');
const reach=u=>foesOf(u).filter(t=>inR(u,t));
const reachSk=(u,sid)=>sid==='GKS'&&u.ma?foesOf(u):sid==='LZ'?foesOf(u).filter(t=>inR(u,t)||t.loiAn>0):reach(u);
const tgtOk=t=>{const w=S.tgtWait;return !!w&&(inR(U(w.uid),t)||(S.slots[w.uid][w.i].sk==='LZ'&&t.loiAn>0))};
const banT=u=>alive(u.side).filter(t=>t!==u&&supR(u,t)),dualT=u=>[...reach(u),...banT(u)];
const alive=side=>S.units.filter(u=>u.hp>0&&!u.absent&&(!side||u.side===side));
function pack(){for(const sd of HAI)alive(sd).sort((a,b)=>a.pos-b.pos).forEach((x,i)=>{x.pos=i+1})}
/* David: lá bài hai mặt, mặt nào tùy mục tiêu lúc chọn */
const supR=(u,t)=>Math.abs(u.pos-t.pos)+1<=u.rg;
const pickPos=(cands,a)=>{const tp=a.tpos!=null?a.tpos:(U(a.target)?U(a.target).pos:1);const c=cands.filter(t=>t.hp>0).sort((x,y)=>Math.abs(x.pos-tp)-Math.abs(y.pos-tp)||x.pos-y.pos);return c.length?[c[0]]:[]};
const tienMax=()=>S.duyenMong?1:2;
const tienDone=()=>S.picks.ta.filter(p=>p.tien).length;
const inTien=()=>tienDone()<tienMax();
const sumN=side=>S.picks[side].reduce((a,p)=>a+p.n,0);

/* David: moi la danh dau 1 nguoi; chieu dau tien cung loai cua nguoi do trong luot +1 (ta) hoac -1 (dich). Joker: loai nao cung duoc */
function dvDieu(){for(const sd of HAI)S.picks[sd].forEach(p=>{if(p.n0!=null){p.n=p.n0;p.n0=null}});if(!P.dvMoi)return;
  for(const sd of HAI)for(const d of S.picks[sd]){if(!d.mat)continue;const t=U(d.target);if(!t||t.id===d.u)continue;const cung=t.side===sd,c=SK[d.sk].can;
    if(S.picks[sd].some(x=>x!==d&&x.dvK&&x.dvK===d.target+(d.jk?'J':c)&&S.picks[sd].indexOf(x)<S.picks[sd].indexOf(d)))continue;d.dvK=d.target+(d.jk?'J':c);
    const p=S.picks[t.side].find(x=>x.u===t.id&&(d.jk||SK[x.sk].can===c));if(p){if(p.n0==null)p.n0=p.n;p.n=Math.max(1,p.n+(cung?1:-1)*P.dvCong)}}}
function rollCan(u,others){
  const order=['Tham','San','Si'],b=u.bias;
  const pick=()=>{if(!b)return order[rng(0,2)];const r=RN();if(r<0.4)return b;const rest=order.filter(c=>c!==b);return r<0.7?rest[0]:rest[1]};
  let c=pick(); if(others.length===2&&others[0]===others[1]){while(c===others[0])c=pick()} return c;
}
function makeSlot(u,arr,i){
  const others=arr.filter((s,k)=>k!==i&&s).map(s=>s.can);
  const can=rollCan(u,others), sk=u.skills.map(id=>SK[id]).find(s=>s.can===can)||SK[u.skills[0]];
  const tien=inTien(), lanh=tien&&RN()<P.lanh/100;
  const rgn=(sk.id==='MLT'&&u.ql>=P.qlMax)?rr(P.klR):sk.range;
  return {can:sk.can,sk:sk.id,n:tien?rng(...rgn):null,lanh};
}
function rollSlots(u){const arr=[null,null,null];for(let i=0;i<3;i++)arr[i]=makeSlot(u,arr,i);S.slots[u.id]=arr}
function canPick(u){
  if(S.cho||S.over||u.side!=='ta'||u.hp<=0)return false;
  const team=alive('ta'); const n=S.picks.ta.length; const size=team.length;
  const roundStart=Math.floor(n/size)*size; const used=S.picks.ta.slice(roundStart).map(p=>p.u);
  return !used.includes(u.id);
}

function startTurn(){
  S.phase=0; S.picks={ta:[],dich:[]}; S.mod={ta:{thr:0,min:0},dich:{thr:0,min:0}}; S.res=null; S.lanhWait=null; S.tgtWait=null; S.open=null; S.revealed=false;
  S.units.forEach(u=>{u.stance=null;u.immune=false});
  log(`Lượt ${S.turn}`,'ph'); ev('phase',{p:0}); ev('banner',{t:`Lượt ${S.turn}`});
  chung=false;S.cho=false;S.dt={n:0,xong:false,lieu:0,dung:false};
  alive('ta').forEach(rollSlots);
  if(S.duyenMong){log('Phe ta Duyên mỏng: lượt này chỉ 1 Tiền duyên.','imp');ev('banner',{t:'Duyên mỏng',s:'Chỉ 1 Tiền duyên'})}
  S.phase=1; ev('phase',{p:1});
  autoOpen();
}
function autoOpen(){const c=alive('ta').filter(canPick);S.open=c.length===1?c[0].id:(c.some(u=>u.id===S.open)?S.open:null)}
/* Lancelot: phase 1 theo vòng 4 lượt (1 chuẩn bị, 3 chiến đấu), phase 2 đánh liên tục */
function lanDraw(u){
  const pk=S.picks.dich,add=(sk,n)=>pk.push({u:u.id,sk,n,tien:pk.length<2,target:u.id,tpos:u.pos});
  u.prep=u.la===1&&u.step===0?1:0;if(u.prep)u.ki=0;
  if(u.prep||u.la===2){u.stun=0;u.tieLiet=0;u.slow=0}
  if(u.prep){const n=rng(4,8);add('LPT',n);add('LPT',12-n);return}
  let tot=0;do{const w=u.la===1?[['LSI',2],['LSA',1]]:[['LSA',2],['LSI',1]];if(!u.thamT)w.push(['LTH',1]);
    let r=RN()*w.reduce((a,b)=>a+b[1],0),i=0;while(r>=w[i][1]){r-=w[i][1];i++}
    const n=rng(...SK[w[i][0]].range);tot+=n;add(w[i][0],n)}while(pk.length<5&&(pk.length<2||tot<P.laT));
}
const taThuong=()=>!!S.res&&S.res.first==='ta'&&!(S.res.dich&&S.res.dich.bust);
function enemyDraw(){
  {const la=S.units.find(x=>x.la&&x.hp>0);if(la){lanDraw(la);log(`Địch báo dùng ${S.picks.dich.length} kỹ năng. Nghiệp của địch đang ẩn.`);return}}
  const es=alive('dich').filter(u=>u.skills.length).sort((a,b)=>b.spd-a.spd); if(!es.length)return;
  const picks=S.picks.dich; let round=[...es],total=0;
  while(picks.length<5){
    if(!round.length)round=[...es];
    const u=round.shift(); let sk=SK[(u.bias&&RN()<0.6&&u.skills.find(k=>SK[k].can===u.bias))||u.skills[rng(0,u.skills.length-1)]]; let rch=reach(u);
    if(u.tuHuy)sk=SK.TBX;
    if(sk.bua){const b=U(sk.bua);if(b&&!b.absent&&b.hp>0&&b.age>=P.hcqTurns)sk=SK[b.hcSk]}
    if(sk.id==='LZ')rch=reachSk(u,'LZ');if(sk.kind==='single'&&!rch.length){const alt=u.skills.map(id=>SK[id]).find(x=>x.kind!=='single');if(alt)sk=alt}
    const kl=sk.id==='MLT'&&u.ql>=P.qlMax&&rch.length>0&&!picks.some(p=>p.u===u.id&&p.kl);const n=rng(...(kl?rr(P.klR):sk.range)); total+=n;
    const al=alive(u.side).filter(t=>supR(u,t));const tid=(sk.kind==='single'||kl)?(rch.length?rch[rng(0,rch.length-1)].id:null):sk.kind==='ally'?al[rng(0,al.length-1)].id:u.id;picks.push({u:u.id,sk:sk.id,n,kl,tien:picks.length<2,target:tid,tpos:tid&&U(tid)?U(tid).pos:null,...(sk.id==='TCA'?{loai:doanLoai(U(tid))}:{})});
    if(picks.length<2||total<P.minDuyen||total<(S.stage===2?P.quaT:S.stage===3?P.nsT:S.stage===6?P.svbT:S.stage===11?P.pvpT:P.enemyT))continue; break;
  }
  log(`Địch báo dùng ${picks.length} kỹ năng. Nghiệp của địch đang ẩn.`);
}
/* Tam Căn Chú Ấn: loại bẫy là Căn mà người mang ấn bị cấm dùng */
const LOAI=['Tham','San','Si'];
const doanLoai=t=>t&&t.bias&&RN()<.5?t.bias:LOAI[rng(0,2)];
function pickSlot(uid,i,lanhVal,tgt,loai){
  if(S.phase!==1&&S.phase!==3)return false;
  const u=U(uid); if(!canPick(u))return false;
  const s=S.slots[uid][i], sk=SK[s.sk], tien=S.phase===1;
  if(tien&&s.lanh&&lanhVal==null){S.lanhWait={uid,i};return false}
  const kl=sk.id==='MLT'&&u.ql>=P.qlMax;
  if(sk.kind==='dual'){const p0=S.picks.ta.find(p=>p.u===uid&&p.sk===sk.id);if(tgt==null&&p0)tgt=p0.target;if(tgt==null){S.lanhWait=null;S.tgtWait={uid,i,lanhVal,mode:'dual'};return false}if(!dualT(u).some(t=>t.id===tgt))return false}
  const needA=sk.kind==='ally'||sk.kind==='dual'&&U(tgt).side===u.side;
  const needT=(sk.kind==='single'||sk.kind==='multi'||kl||sk.kind==='dual'&&!needA);
  if(needA&&tgt==null){const prevA=S.picks.ta.find(p=>p.u===uid&&p.sk===sk.id);if(prevA)tgt=prevA.target;else{S.lanhWait=null;S.tgtWait={uid,i,lanhVal,mode:'ally'};return false}}
  if(needA&&!alive('ta').some(t=>t.id===tgt&&supR(u,t)))return false;
  const prev=S.picks.ta.find(p=>p.u===uid&&p.sk===sk.id&&!!p.kl===kl&&(sk.kind!=='dual'||p.mat===(needA?'ban':'dich')&&!p.jk&&!u.dvJ));const jk=sk.kind==='dual'&&u.dvJ?1:0;
  if(needT&&prev&&tgt==null)tgt=prev.target;
  if(needT&&tgt!=null&&!prev&&!reachSk(u,sk.id).some(t=>t.id===tgt))return false;
  if(needT&&tgt==null){const es=reachSk(u,sk.id);if(es.length>1){S.lanhWait=null;S.tgtWait={uid,i,lanhVal};return false}tgt=es[0]?es[0].id:null}
  if(sk.id==='TCA'&&tgt!=null){if(!loai&&prev&&prev.target===tgt)loai=prev.loai;if(!LOAI.includes(loai)){S.lanhWait=null;S.tgtWait={uid,i,lanhVal,mode:'bay',tgt};return false}}
  const n=tien?(s.lanh?lanhVal:s.n):rng(...(kl?rr(P.klR):sk.range));
  S.picks.ta.push({u:uid,sk:sk.id,n,tien,lanh:tien&&s.lanh,target:(needT||needA)?tgt:uid,tpos:(needT||needA)&&tgt!=null&&U(tgt)?U(tgt).pos:null,kl,...(sk.id==='TCA'?{loai}:{}),...(sk.kind==='dual'?{mat:needA?'ban':'dich',jk}:{})});if(sk.kind==='dual'){if(jk)u.dvJ=0}dvDieu();
  S.lanhWait=null; S.tgtWait=null;
  S.slots[uid][i]=makeSlot(u,S.slots[uid],i);
  if(tien&&tienDone()>=tienMax()){
    alive('ta').forEach(x=>S.slots[x.id].forEach(sl=>{sl.n=null;sl.lanh=false}));
    S.cho=true;globalThis.Pvp?.tienXong();
  } else if(!tien&&sumN('ta')>P.nguong+S.mod.ta.thr){stopLieu()}
  else if(!tien&&S.picks.ta.length>=5) stopLieu();
  autoOpen();
  return true;
}
function khaiMon(){
  S.phase=2;
  for(const side of HAI){
    const seen=new Set();
    for(const p of S.picks[side].filter(p=>p.tien)){
      const key=p.u+p.sk; if(seen.has(key))continue; seen.add(key);
      const u=U(p.u),m=SK[p.sk].mon,out=[];
      if(m.thr){S.mod[side].thr+=m.thr}
      if(m.thrDich){S.mod[side==='ta'?'dich':'ta'].thr-=P.dvMonNg}
      if(m.hoiYeu){const t=alive(side).filter(x=>x!==u).sort((a,b)=>a.hp/a.maxhp-b.hp/b.maxhp)[0];if(t)heal(t,t.maxhp*P.dvMonH/100,'dòng Môn của David',u)}
      if(m.min){S.mod[side].min+=m.min}
      if(m.nhiet&&u.nhiet<3){u.nhiet=Math.min(3,u.nhiet+m.nhiet)}
      if(m.lv){u.lv=Math.min(P.hfMax,u.lv+m.lv)}
      if(m.dinh){u.dinh=Math.min(5,u.dinh+m.dinh)}
      if(m.ql){u.ql=Math.min(P.qlMax,u.ql+m.ql)}
      if(m.defTurn){u.defB.push({pct:0.1,turns:1,src:'LSIm'})}
      if(m.dmgTurn){u.atkB.push({pct:P.mlsBuff/100,turns:1,src:'MLSmon'})}
      if(m.no){u.no=Math.min(P.noMax,u.no+m.no)}
      if(m.mui){u.mui=Math.min(P.muiMax,u.mui+m.mui)}
      if(m.thiphi){const t=U(p.target);if(t&&t.hp>0&&t!==u){t.thiPhi=Math.min(5,t.thiPhi+m.thiphi)}}
      if(m.bleed){const t=U(p.target);if(t&&t.hp>0&&t!==u){addBleed(u,t,m.bleed)}}
      if(m.thiphiAll){alive(u.side==='ta'?'dich':'ta').forEach(t=>{t.thiPhi=Math.min(5,t.thiPhi+1)})}
      if(m.thieuBurning){const fs=alive(u.side==='ta'?'dich':'ta').filter(t=>t.thieu>0);fs.forEach(t=>addThieu(u,t,1,true))}
      if(m.thiphiMostBurn){const fs=alive(u.side==='ta'?'dich':'ta').filter(t=>t.thieu>0).sort((a,b)=>b.thieu-a.thieu||a.hp-b.hp);const t=fs[0];if(t){t.thiPhi=Math.min(5,t.thiPhi+1)}}
      if(m.thiphiRand){const fs=alive(u.side==='ta'?'dich':'ta');const t=fs[rng(0,fs.length-1)];if(t){t.thiPhi=Math.min(5,t.thiPhi+1)}}
      if(m.quyetHanh||m.quyetHanhRand){let hs=alive(u.side).filter(x=>x.mon==='Hành');if(m.quyetHanhRand)hs=[hs[rng(0,hs.length-1)]];hs.forEach(x=>{if(x)x.quyet=Math.min(3,x.quyet+1)})}
      if(m.quyetTeam){alive(u.side).forEach(x=>{x.quyet=Math.min(3,x.quyet+1)})}
      if(m.quyet){u.quyet=Math.min(3,u.quyet+m.quyet)}
    }
  }
  const s1=coSong('ta'),s2=coSong('dich');
  if(s1||s2){
    S.duyenMong=S.dichMong=false;S.res={song:true,ta1:s1,dich1:s2}; S.phase=6;
    if(globalThis.onResolve){onResolve(true);return}
    for(const a of songActs()){if(S.over)break;execAct(a)}let q;while(!S.over&&(q=anhKe()))anhDanh(q);
    endTurn(); return;
  }
  S.phase=3;
}
function stopLieu(){ if(S.phase!==3||S.cho)return; S.cho=true;S.tgtWait=null;globalThis.Pvp?.dung() }
function resolve(){
  S.phase=4;
  phanDinh();
  if(!S.over){S.phase=6;for(const a of orderActs()){if(S.over)break;execAct(a);let g;while(!S.over&&(g=goiKe()))goiDanh(g)}let q;while(!S.over&&(q=anhKe()))anhDanh(q)}
  endTurn();
}
function phanDinh(){
  S.phase=5;
  const r={};
  for(const side of HAI){
    const tot=sumN(side),thr=P.nguong+S.mod[side].thr,min=P.minDuyen+S.mod[side].min,c=S.picks[side].length;
    const bust=tot>thr,vm=c===5&&!bust,non=!bust&&!vm&&tot<min; r[side]={tot,thr,min,bust,vm,non};
  }
  let first=null; const a=r.ta,b=r.dich;
  if(a.vm&&b.vm)first=null; else if(a.vm)first='ta'; else if(b.vm)first='dich'; else if(a.bust&&!b.bust)first='dich'; else if(b.bust&&!a.bust)first='ta';
  else if(!a.bust&&!b.bust){if(a.tot>b.tot)first='ta'; else if(b.tot>a.tot)first='dich'}
  r.first=first; S.res=r;
  for(const side of HAI){
    const x=r[side];
    if(x.bust){
      alive(side).forEach(u=>{
        if(u.dinh){u.dinh=0}if(u.lv){u.lv=0;log(`${u.name} mất hết lông vũ vì Nghiệp báo.`)}
        if(u.quyet>0){u.quyet=Math.min(3,u.quyet+1)}
        if(u.kind==='jin'&&u.bongCu<3){u.bongCu++}
      });
    }
  }
  checkOver();
  S.duyenMong=r.ta.non;S.dichMong=r.dich.non;
}
function buildActs(side,ampAll){
  const out=[],map=new Map();
  S.picks[side].forEach((p,idx)=>{const k=p.u+p.sk+(p.kl?'K':'')+(p.mat||'')+(p.jk?'J':'')+(p.loai?p.target+p.loai:''),v=ampAll?amp(p.n):p.n;
    if(map.has(k))map.get(k).n+=v; else {const a={u:p.u,sk:p.sk,n:v,target:p.target,tpos:p.tpos,kl:p.kl,idx,side,mat:p.mat,jk:p.jk,loai:p.loai};map.set(k,a);out.push(a)}});
  return out;
}
function orderActs(){
  const r=S.res; let ta=buildActs('ta',r.ta.vm), di=buildActs('dich',r.dich.vm);
  const bySpd=(x,y)=>spdOf(U(y.u))-spdOf(U(x.u))||x.idx-y.idx; ta.sort(bySpd); di.sort(bySpd);
  const mix=()=>[...ta,...di].sort((x,y)=>spdOf(U(y.u))-spdOf(U(x.u))||(x.side===y.side?x.idx-y.idx:((x.side===CHU)===(S.turn%2===1)?-1:1)));
  let seq; if(r.ta.bust&&r.dich.bust)seq=mix(); else if(r.first==='ta')seq=[...ta,...di]; else if(r.first==='dich')seq=[...di,...ta]; else seq=mix();
  const pri=a=>!!SK[a.sk].prio, hasQ=a=>U(a.u).quyet>0;
  const lv=a=>SK[a.sk].prio===true?1:(SK[a.sk].prio||0), M=mix(), head=M.filter(a=>lv(a)>0).sort((x,y)=>lv(y)-lv(x)), tail=M.filter(a=>lv(a)<0).sort((x,y)=>lv(y)-lv(x)), rest=seq.filter(a=>!pri(a)), qs=rest.filter(hasQ).sort(bySpd);
  /* Quyết chỉ kéo lên trước theo Tốc độ, không bao giờ đẩy xuống sau chỗ vốn có */
  for(const q of qs){const sp=spdOf(U(q.u)),j=rest.indexOf(q),i=rest.findIndex(x=>spdOf(U(x.u))<sp);if(i>=0&&i<j){rest.splice(j,1);rest.splice(i,0,q)}}
  return [...head,...rest,...tail];
}
const spdOf=u=>u.spd*(u.dvCham?1-P.dvSpd2/100:1)*(u.dvNhanh?1+P.dvSpd2/100:1)*(u.tieLiet?0.5:1)*(u.slow?1-P.htaSlow/100:1)*(u.spdUp?1+u.spdUp.pct:1);
const chaosOf=a=>{const r=S.res;if(!r||r.song)return false;if(!r[a.side].bust)return false;const q=Math.min(3,U(a.u).quyet);if(q&&RN()<q*P.qMiss/100){return false}return true};
function randUnits(k){const pool=[...alive()],out=[];while(pool.length&&out.length<k){const w=pool.map(u=>1+P.tpW*u.thiPhi+(u.taunt===S.turn?P.tauntW:0)),tot=w.reduce((a,b)=>a+b,0);let r=RN()*tot,i=0;while(r>=w[i]&&i<w.length-1){r-=w[i];i++}out.push(pool.splice(i,1)[0])}return out}
const nhatGan=u=>!!u.minion&&S.units.some(b=>b.boss&&b.side===u.side&&b.hp<=0);
const defOf=u=>u.def*(1+P.gkPt/100*(u.an||0)+u.defB.reduce((a,b)=>a+b.pct,0)+0.05*u.dinh+P.tdefPct/100*(u.tdef||0))*(nhatGan(u)?1-P.ngDef/100:1);
function burn(u,n){const cost=Math.floor(u.maxhp*P.burnPct/100*n*(1-P.batKhuat/100*Math.min(5,u.dinh)));const v=Math.min(cost,u.hp-1);if(v>0){u.hp-=v}
  u.no=Math.min(P.noMax,u.no+1)}
const buaUp=c=>{const b=S.units.find(x=>x.id===c);return !!(b&&!b.absent&&b.hp>0)};
const prot=(t,c)=>t.side&&(t.bua===c||(t.bossSau&&buaUp(c)));
const ccImm=t=>(t.anhC>0&&t.anhC===S.cast)||prot(t,'bx')||t.la===2||!!t.khoa||!!(t.la&&t.prep);
function ccMsg(t){}
/* Thống kê trận: st sát thương gây ra, ch sát thương phải chịu (gồm phần giáp ảo đỡ), ho máu đã hồi, ha số địch hạ, mx chiêu mạnh nhất và mn tên chiêu đó */
function tke(id){const t=S.tk||(S.tk={});return t[id]||(t[id]={st:0,ch:0,ho:0,ha:0,mx:0,mn:'',c:'',cv:0})}
function ghiHit(att,tgt,v,label){if(v<=0)return;tke(tgt.id).ch+=v;if(att.side===tgt.side)return;const a=tke(att.id),n=S.nguoi===att.id?S.dung:label||'',c=S.cast+n;a.st+=v;if(a.c!==c){a.c=c;a.cv=0}a.cv+=v;if(a.cv>a.mx){a.mx=a.cv;a.mn=n}}
function ghiDot(by,u,v){tke(u.id).ch+=v;const b=by&&U(by);if(b&&b.side!==u.side){tke(by).st+=v;if(u.hp<=0)tke(by).ha++}}
function addBleed(att,t,k){if(prot(t,'bd')){return}t.bleedBy=att.id;t.bleed=Math.min(P.bleedMax,t.bleed+k);t.bleedAtk=Math.max(t.bleedAtk,att.atk)}
function addThieu(att,t,k,refresh){if(prot(t,'bd')){return}t.thieuBy=att.id;t.thieu=Math.min(P.thieuMax,t.thieu+k);t.thieuAtk=att.atk;if(refresh!==false)t.thieuT=2;else if(!t.thieuT)t.thieuT=1}
function heal(u,v,label,by){if(u.hp<=0)return;v=Math.floor(v*(u.dvChan?1-P.dvTB/100:1)*(1-P.bleedHeal/100*u.bleed));if(v<=0)return;tke((by||u).id).ho+=Math.min(v,u.maxhp-u.hp);u.hp=Math.min(u.maxhp,u.hp+v);log(`${u.name} hồi ${v} máu${label?' ('+label+')':''}.`)}
/* Thủ vệ Blue Wings đỡ thay: cả kỹ năng đầu tiên nhắm vào đồng đội được che dồn sang Thủ vệ */
function doiMuc(att,t){if(att.bayC||!t.che||att.side===t.side||t.hp<=0||(t.cheC!=null&&t.cheC!==S.cast))return t;const g=U(t.che);if(!g||g.hp<=0)return t;
  if(t.cheC==null){t.cheC=S.cast;g.xong=1;log(`${g.name} đỡ thay ${t.name}.`,'imp');if(g.tang>1)g.hoiSau=1}return g}
function hit(att,tgt,coef,label,opt={}){
  tgt=doiMuc(att,tgt);if(S.trung)S.trung.push(att.id+'>'+tgt.id);
  if(tgt.hp<=0||tgt.khoa)return 0;
  if(att.la===2&&S.res&&S.res.first==='dich')opt={...opt,pen:P.laPen/100};
  let crit=false;const cb=att.atkB.reduce((x,b)=>x+(b.crit||0),0);
  let v=coef*att.atk*(1+0.05*att.dinh)*(att.weak?1-att.weak.pct:1)*(1+att.tlNow+att.atkB.reduce((x,b)=>x+b.pct,0))*(1+P.muiPct/100*att.mui)*(opt.trueDmg?1:100/(100+defOf(tgt)*(1-(opt.pen||0))));
  if(att.thiPhi&&P.joGiam&&tgt.mon==='Ngôn'&&att.side!==tgt.side&&S.units.some(x=>x.kind==='jo'&&x.side===tgt.side&&x.hp>0))v*=1-P.joGiam/100*att.thiPhi;/* Jonas: địch mang Thị Phi đánh phe Ngôn nhẹ tay */
  if(tgt.stance)v*=1-(tgt.nhiet>0?P.nvRed:P.nvRed0)/100;
  if(tgt.giuKhien&&att!==tgt)v*=1-P.tvRed/100;
  if(tgt.phanGiap&&att!==tgt)v*=1-P.rmRed/100;
  if(tgt.bongCu)v*=1-0.1*tgt.bongCu;
  if(tgt.wolf&&tgt.bleed)v*=1+P.huyetNhuoc/100;
  if(tgt.thiPhi){const lieu=S.picks[tgt.side].filter(p=>!p.tien).length;v*=1+P.tpPct/100*tgt.thiPhi*lieu}
  if(att.kind==='seki'&&RN()<(P.critBase+P.critPer*tgt.bleed)/100+cb){v*=P.critMult/100;crit=true}
  if(att.id==='sn'){const cu=att.snUp?att.snUp.n:0;if(opt.forceCrit||RN()<(P.snCrit+P.snCritN*cu)/100+cb){v*=(150+P.snCdN*cu)/100;crit=true}}
  if(cb&&att.kind!=='seki'&&att.id!=='sn'&&RN()<cb){v*=P.critMult/100;crit=true}
  if(att.la===1)v*=(1+P.laKi/100*att.ki)*(1+P.laiAtk/100*att.phanN);
  if(tgt.la===1){if(tgt.gio)v*=1-P.laPrep/100;if(taThuong()&&att!==tgt)v*=1-P.laTp/100}
  if(tgt.la===2)v*=1-P.laCc/100*tgt.dau.length;
  if(att.am)v*=1+P.amPct/100*att.am;
  if(prot(tgt,'bv'))v*=1-P.buaVangRed/100;
  if(tgt.id==='cn')v*=1-P.cnRed/100;
  if(tgt.hanhMark===S.turn&&att.mon==='Hành'&&att.side!==tgt.side)v*=1+P.hanhMk/100;
  if(tgt.revived&&S.units.some(x=>x.id==='chs'&&x.hp>0))v*=1-P.chsRed/100;
  if(nhatGan(att))v*=1-P.ngDmg/100;
  if(tgt.kind==='nor'&&att.side!==tgt.side&&(tgt.loiAnh>0||(tgt.anhC>0&&tgt.anhC===S.cast))){if(tgt.anhC!==S.cast){tgt.loiAnh--;tgt.anhC=S.cast;log(`Lôi Ảnh đỡ thay ${tgt.name}: nhận ${P.anhDo}% sát thương và mọi khống chế, rồi tan biến.`,'imp')}v*=1-P.anhDo/100}
  if(opt.flat)v+=opt.flat;
  if(tgt.flatRed&&att!==tgt)v-=tgt.flatRed;
  v=Math.max(1,Math.floor(v)); if(tgt.batTu)v=Math.min(v,tgt.hp-1+(tgt.shield||0));let toHp=v;const d0=(tgt.shield||0)+tgt.hp;
  if(tgt.shield>0){const ab=Math.min(tgt.shield,toHp);tgt.shield-=ab;toHp-=ab;if(tgt.hnShield&&tgt.shield<=0){tgt.hnShield=false;tgt.shieldT=0;queueBurst(tgt,'Giáp Hồn Thuẫn vỡ')}}
  if(tgt.lv>0&&att.side!==tgt.side&&tgt.lvC!==S.cast){tgt.lvC=S.cast;tgt.lv--;log(`${tgt.name} rụng 1 lông vũ (còn ${tgt.lv}).`)}
  const real=Math.min(toHp,tgt.hp); tgt.hp=Math.max(0,tgt.hp-toHp);ghiHit(att,tgt,d0-(tgt.shield||0)-tgt.hp,label);
  if(tgt.la===1&&tgt.hp<=0){tgt.hp=1;tgt.khoa=1;log('Lancelot trụ lại ở nửa thanh máu: không nhận thêm sát thương hay khống chế đến hết lượt.','imp')}
  if(att.la&&att.side!==tgt.side&&!att.dau.includes(tgt.id))att.dau.push(tgt.id);
  if(tgt.la===1&&att.side!==tgt.side&&!opt.phan&&tgt.kC!==S.cast){tgt.kC=S.cast;tgt.ki=Math.min(P.laKiMax,tgt.ki+1)}
  if(tgt.kind==='sieg'&&att.side!==tgt.side)att.hitSieg=S.turn;
  if(att.kind==='mg'&&att.side!==tgt.side&&att.hp>0)themAn(att,tgt.hp<=0?P.gkMax:1);
  if(tgt.kind==='ich'&&att!==tgt&&tgt.hp>0){if(tgt.dh<5)tgt.dh++;if(tgt.taunt===S.turn&&tgt.tdef<5){tgt.tdef++}}
  if(tgt.boss&&att.side!==tgt.side&&tgt.hp>0&&tgt.am<P.amMax){tgt.am++}
  log(`${att.name} → ${tgt.name}: −${v}${label?' ('+label+')':''}.${tgt.hp<=0?' '+tgt.name+' gục!':''}`);
  if(crit&&att.kind==='seki'&&att.side!==tgt.side){if(tgt.hp>0)addBleed(att,tgt,1);const os=alive(tgt.side).filter(x=>x!==tgt);if(os.length)addBleed(att,os[rng(0,os.length-1)],1)}
  if(att.wolf&&att.hp>0)heal(att,real*P.huyetLang/100,'Huyết Lang');
  if(att.kind==='fy'&&tgt.side!==att.side&&tgt.hp>0){if(tgt.fyLock===S.turn&&tgt.fyHitT===S.turn&&!opt.lockSrc){fyStealAtk(att,tgt,'Khóa Mục Tiêu');tgt.fyLock=0}tgt.fyHitT=S.turn}
  const pursuit=tgt.truyNa>0&&att.mon==='Hành'&&att.kind!=='fy'&&att.side!==tgt.side&&!opt.pursuit;
  if(tgt.hp<=0)onKill(att,tgt);
  if(pursuit&&tgt.hp>0){const f=S.units.find(x=>x.kind==='fy'&&x.hp>0&&x.side===att.side);if(f&&RN()<P.tnChance/100){log(`Truy Nã: Fynn truy kích ${tgt.name}!`,'imp');hit(f,tgt,P.tnC,'truy kích',{pursuit:true});if(tgt.hp<=0&&f.fyGain<5){f.fyGain++;f.atkB.push({pct:P.tnGain/100,turns:999,src:'TN'});log(`Fynn hạ mục tiêu Truy Nã bằng truy kích: +${P.tnGain}% Tấn công vĩnh viễn (${f.fyGain}/5).`,'imp')}}}
  pack();return real;
}
let burstQ=[];function queueBurst(u,why){burstQ.push([u,why])}
function flushBurst(){while(burstQ.length){const [u,why]=burstQ.shift();if(u.hp<=0)continue;const fs=alive(u.side==='ta'?'dich':'ta');const t=fs[rng(0,fs.length-1)];if(t){log(`${why}: bắn vào ${t.name}.`);hit(u,t,P.chtBurst,'Hồn Thuẫn')}}}
function fyStealAtk(f,t,why){S.fyCuop=[...(S.fyCuop||[]).slice(-3),t.id];const amt=t.atk*P.fySteal/100;t.atkB.push({pct:-P.fySteal/100,turns:2,src:'FYst'});f.atkB.push({pct:amt/f.atk,turns:2,src:'FYst'});log(`${why}: Fynn cướp ${Math.round(amt)} Tấn công của ${t.name} (2 lượt).`)}
function onKill(att,tgt){
  S.deathT=S.turn;pack();if(att.side!==tgt.side)tke(att.id).ha++;
  {const h=S.units.find(x=>x.id==='hcs'&&x.hp>0&&x.side===tgt.side&&x!==tgt);if(h){log(`Đồng đội của ${h.name} hi sinh: huyết chú bùng lên!`,'imp');alive(h.side==='ta'?'dich':'ta').forEach(o=>hit(h,o,P.hcsDeath,'Nội tại Huyết Chú Sư'))}}
  if(tgt.tanBinh){const al=alive(tgt.side);if(al.length){al.forEach(x=>{x.atkB.push({pct:P.hsAtk/100,turns:999,src:'HS'});x.defB.push({pct:P.hsDef/100,turns:999,src:'HS'})});log(`${tgt.name} hi sinh.`,'imp')}}
  const marked=tgt.loiAn>0, by=marked&&U(tgt.loiAnBy); tgt.loiAn=0;
  if(marked&&by){log(`Lôi Ấn trên ${tgt.name} nổ!`,'imp');S.anNo=[...(S.anNo||[]).slice(-4),tgt.id];alive(tgt.side).forEach(o=>hit(by,o,P.laBoom/100,'Lôi Ấn nổ'))}
}
/* Nội tại Lôi Ảnh của Norman: tạo ra khi đặt Lôi Ấn hoặc đánh kẻ có Lôi Ấn; đỡ đòn, hoặc cuối lượt đánh thay */
function taoAnh(u){if(u.kind!=='nor'||u.loiAnh>=P.anhMax)return;u.loiAnh++;log(`${u.name} để lại 1 Lôi Ảnh.`)}
function datAn(u,t,m){if(t.side===u.side)return;if(t.hp>0){t.loiAn=2;t.loiAnBy=u.id}if(m||t.hp>0)taoAnh(u)}
function anhKe(){for(const u of S.units){if(u.kind!=='nor'||!u.loiAnh)continue;const f=u.hp>0?foesOf(u).filter(t=>t.loiAn>0):[],d=u.anhL&&u.anhL.turn===S.turn?u.anhL.ds:[];
  if(!f.length||!d.length){u.loiAnh=0;if(u.hp>0)log('Lôi Ảnh tan biến.');continue}
  const k=d[rng(0,d.length-1)];return{u,t:f[rng(0,f.length-1)],sk:k.sk,n:k.n}}return null}
function anhDanh({u,t,sk,n}){S.cast=(S.cast||0)+1;S.trung=[];S.nguoi=u.id;S.dung='Lôi Ảnh';u.loiAnh--;log(`Lôi Ảnh dùng ${SK[sk].name} lên ${t.name}.`,'imp');t=doiMuc(u,t);
  const c=sk==='LZ'?P.lzC*(1+P.laBonus/100):sk==='KIC'?P.kicC:sk==='HQP'?P.hqpC:sk==='DHC'?P.dhcC:P.ldC;hit(u,t,c*n,'Lôi Ảnh');if(t.hp>0){if(sk==='LZ')kichSat(u,t);else{t.loiAn=2;t.loiAnBy=u.id}}flushBurst();checkOver()}
function kichSat(att,t){if(t.hp>0&&!t.bossSau&&!t.la&&t.hp<t.maxhp*P.ksPct/100){const v=t.hp;t.hp=0;ghiHit(att,t,v,'Kích Sát');log(`${att.name} Kích Sát ${t.name} (còn ${v} máu)!`,'imp');onKill(att,t)}}
/* Norman Mystic Scholar.
   Buff xóa được: tăng chỉ số có thời hạn, Nhanh, Giáp ảo, Định, Quyết, Tụ Lực, rễ lành. Không đụng tới nội tại và tài nguyên riêng. */
const BUFF=[['Tấn công',u=>u.atkB.some(b=>(b.pct>0||b.crit)&&b.turns<900),u=>{u.atkB=u.atkB.filter(b=>!((b.pct>0||b.crit)&&b.turns<900))}],['Phòng thủ',u=>u.defB.some(b=>b.pct>0&&b.turns<900),u=>{u.defB=u.defB.filter(b=>!(b.pct>0&&b.turns<900))}],
 ['Tốc độ',u=>u.dvNhanh>0||!!(u.spdUp&&u.spdUp.turns<900),u=>{u.dvNhanh=0;if(u.spdUp&&u.spdUp.turns<900)u.spdUp=null}],['Giáp ảo',u=>u.shield>0,u=>{u.shield=0;u.shieldT=0;u.hnShield=false}],['Định',u=>u.dinh>0,u=>{u.dinh=0}],['Quyết',u=>u.quyet>0,u=>{u.quyet=0}],['Tụ Lực',u=>u.tlNow>0||u.tlNext>0,u=>{u.tlNow=0;u.tlNext=0}],['Mài Đao',u=>!!u.snUp,u=>{u.snUp=null}],['rễ lành',u=>u.reT>0,u=>{u.reT=0;u.reN=0}]];
function xoaBuff(t){const o=BUFF.filter(b=>b[1](t));if(!o.length)return'';const b=o[rng(0,o.length-1)];b[2](t);log(`${t.name} bị xóa ${b[0]}.`,'imp');return b[0]}
/* Debuff chuyển được: [tên, đang có?, chuyển sang t (false nếu t miễn: chỉ tan đi)] */
const ccOK=t=>!ccImm(t),dotOK=t=>!prot(t,'bd'),giam=k=>u=>u[k].some(b=>b.pct<0&&b.turns<900),doiB=k=>(u,t)=>{const x=u[k].filter(b=>b.pct<0&&b.turns<900);t[k].push(...x);u[k]=u[k].filter(b=>!x.includes(b));return true};
const dem=(k,ok)=>(u,t)=>{const c=!ok||ok(t);if(c)t[k]=Math.max(t[k],u[k]);u[k]=0;return c};
const DEBUFF=[['Chảy máu',u=>u.bleed>0,(u,t)=>{const c=dotOK(t);if(c){t.bleed=Math.min(P.bleedMax,t.bleed+u.bleed);t.bleedAtk=Math.max(t.bleedAtk,u.bleedAtk);t.bleedBy=u.id}u.bleed=0;u.bleedAtk=0;u.bleedT=0;return c}],
 ['Thiêu đốt',u=>u.thieu>0,(u,t)=>{const c=dotOK(t);if(c){t.thieu=Math.min(P.thieuMax,t.thieu+u.thieu);t.thieuAtk=Math.max(t.thieuAtk,u.thieuAtk);t.thieuT=Math.max(t.thieuT,u.thieuT);t.thieuBy=u.id}u.thieu=0;u.thieuAtk=0;u.thieuT=0;return c}],
 ['Thị Phi',u=>u.thiPhi>0,(u,t)=>{t.thiPhi=Math.min(5,t.thiPhi+u.thiPhi);u.thiPhi=0;return true}],
 ['Tê Liệt',u=>u.tieLiet>0,dem('tieLiet',ccOK)],['Chậm',u=>u.slow>0,dem('slow',ccOK)],['Chậm 50%',u=>u.dvCham>0,dem('dvCham',ccOK)],['Chặn hồi máu',u=>u.dvChan>0,dem('dvChan')],
 ['Suy yếu',u=>!!u.weak,(u,t)=>{t.weak=u.weak;u.weak=null;return true}],['giảm Tấn công',giam('atkB'),doiB('atkB')],['giảm Phòng thủ',giam('defB'),doiB('defB')],
 ['Rễ trói',u=>u.troiT>0,(u,t)=>{const c=!t.khoa;if(c)Object.assign(t,{troiN:u.troiN,troiT:u.troiT,troiAtk:u.troiAtk,troiBy:u.id});u.troiT=0;u.troiN=0;return c}],
 ['Lôi Ấn',u=>u.loiAn>0,(u,t)=>{t.loiAn=Math.max(t.loiAn,u.loiAn);t.loiAnBy=u.id;u.loiAn=0;return true}],['Truy Nã',u=>u.truyNa>0,dem('truyNa')],['Chú Ấn',u=>!!u.bay,(u,t)=>{t.bay={...u.bay,by:u.id};u.bay=null;return true}]];
/* chuyển 1 loại debuff ngẫu nhiên của u sang t, mang theo cả số tầng */
function chuyenDebuff(u,t){const o=DEBUFF.filter(d=>d[1](u));if(!o.length)return'';const d=o[rng(0,o.length-1)],c=d[2](u,t);log(c?`${u.name} chuyển ${d[0]} sang ${t.name}.`:`${u.name} gỡ được ${d[0]}, ${t.name} miễn nhiễm.`,'imp');return d[0]}
/* choáng của Norman: mất các chiêu còn lại trong lượt này và cả lượt sau. Lượt kế đó kẻ địch cảnh giác, Norman không làm choáng được nữa (chống khóa cứng) */
function choang(t){if(t.hp<=0||t.nmK)return false;if(ccImm(t)){ccMsg(t);return false}t.stun=Math.max(t.stun,2);t.nmK=P.nmKhang;return true}
const congTay=u=>u.atk*(1+0.05*u.dinh)*(1+u.tlNow+u.atkB.reduce((x,b)=>x+b.pct,0));
/* trước khi u ra chiêu: Chú Ấn trên người u nổ, rồi tới Thấu Thị của Norman phe kia. Trả về true nếu chiêu bị chặn */
function chanChieu(u,sk,a){S.chan=null;
  const b=u.bay;if(b&&(a.jk||b.loai===sk.can)){u.bay=null;const c=U(b.by);S.chan={kieu:'bay',by:b.by,t:u.id,loai:b.loai};log(`Chú Ấn ${CAN[b.loai]} trên ${u.name} nổ!`,'imp');
    if(c)hit({...c,bayC:1,kind:'bay',atk:Math.max(1,congTay(u)),dinh:0,weak:null,tlNow:0,atkB:[],mui:0,thiPhi:0,am:0,la:0,wolf:false},u,P.tcaC*b.n,'Tam Căn Chú Ấn',{phan:1});
    flushBurst();if(u.hp<=0)return true;if(choang(u)){log(`${u.name} bị Choáng, ${sk.name} không ra được.`,'imp');return true}}
  if(sk.can==='Tham')for(const m of foesOf(u)){if(m.kind!=='nm'||m.stun||m.nmT===S.turn||u.nmK||ccImm(u)||RN()>=P.ttPct/100)continue;
    m.nmT=S.turn;choang(u);S.chan={kieu:'nt',by:m.id,t:u.id};log(`Thấu Thị: ${m.name} chặn ${sk.name} của ${u.name}.`,'imp');heal(m,m.maxhp*P.ttHoi/100,'Thấu Thị');return true}
  return false}
/* Miles Gem Knight. Ấn chỉ tích ở nội tại của chính anh, nên phiên bản khác mượn chiêu thì không có Ấn. */
const MA_TEN={GKT:'Bất Hoại Ma Giáp',GKS:'Thập Ác Kiếm Trận',GKI:'Ma Niệm Tuyệt Trảm'};
function themAn(u,k){if(u.kind!=='mg'||u.ma||u.hp<=0)return;u.an=Math.min(P.gkMax,u.an+k)}
/* Nhất Niệm Trảm: kẻ bị rình vừa định ra chiêu thì bị chém trước, kể cả chiêu ưu tiên. Trả về true nếu hắn gục */
function chemTruoc(u){const g=u.rinh,m=U(g.by);u.rinh=null;if(!m||m.hp<=0||m.stun)return false;
  S.chem={by:m.id,t:u.id,ma:g.ma};hit(m,u,P.gkiC*g.n,g.ma?MA_TEN.GKI:'Nhất Niệm Trảm',{trueDmg:!!g.ma,phan:1});flushBurst();return u.hp<=0}
/* cuối lượt: kẻ bị rình mà không ra chiêu. Bùa không bao giờ tự ra chiêu nên không cho Ấn */
function rinhHut(){for(const t of S.units){const g=t.rinh;if(!g)continue;t.rinh=null;const m=U(g.by);if(!m||m.hp<=0||t.hp<=0||t.side===m.side)continue;
    if(g.ma){if(!ccImm(t))t.dvCham=Math.max(t.dvCham,1);t.weak={pct:P.nvWeak/100,turns:1};log(`${t.name} không ra chiêu: −50% Tốc độ và Suy yếu ở lượt sau.`,'imp')}
    else if(!t.bua&&m.kind==='mg'&&!m.ma){themAn(m,P.gkAn);log(`${t.name} không ra chiêu: ${m.name} +${P.gkAn} Tích Ác Ấn.`,'imp')}}}
/* đủ Ấn thì hóa Bất Diệt Ma Tâm đến hết trận. Trả về danh sách người vừa biến hình */
function hoaMa(){const o=[];for(const u of alive())if(u.kind==='mg'&&!u.ma&&u.an>=P.gkMax){u.ma=1;u.maT=S.turn;u.rg+=P.gkTam;u.atkB.push({pct:P.gkTang/100,turns:999,src:'MA'});o.push(u.id);log(`${u.name} hóa Bất Diệt Ma Tâm!`,'imp')}return o}
/* dịch chuyển ngay lúc biến hình: đổi chỗ với đồng đội ở vị trí p */
function dichCho(id,p){const u=U(id),o=u&&alive(u.side).find(x=>x.pos===p);if(!o||o===u)return false;o.pos=u.pos;u.pos=p;log(`${u.name} dịch chuyển tới vị trí ${p}, đổi chỗ với ${o.name}.`);return true}
/* hỏi người chơi thì dừng trước lượt mới, chọn xong gọi tiepLuot(); còn lại (tính thử) đi tiếp luôn */
let dungMa=false;const choMa=b=>{dungMa=b};
function tiepLuot(){S.hoaMa=[];if(!S.over){S.turn++;startTurn()}}
function counter(att,tgt){
  if(tgt.red==='m'&&att.side!==tgt.side){
    if(tgt.hp<=0||att.hp<=0)return;
    if(tgt.phanGiap&&tgt.phanCon>0){tgt.phanCon--;hit(tgt,att,P.rmPhan*tgt.phanGiap,'Hỏa Giáp Phản Kích');if(att.hp>0)addThieu(tgt,att,1)}
    goi(tgt,att);return}
  if(tgt.phan&&tgt.hp>0&&att!==tgt&&att.hp>0){
    if(tgt.la===1)tgt.phanN++;else if(tgt.la===2)tgt.defB.push({pct:P.laiDef/100,turns:1,src:'LSI'});
    hit(tgt,att,P.laiC*tgt.phan,'phản đòn',{phan:1});return}
  if(tgt.stance&&tgt.nhiet>0&&tgt.hp>0&&att!==tgt&&att.hp>0){
    tgt.nhiet--; hit(tgt,att,P.nvC*tgt.stance.n,'phản đòn');
    att.weak={pct:P.nvWeak/100,turns:2};
  }
}
/* Ý Chí Sắc Đỏ: chạm kẻ địch có đủ tầng Thiêu đốt thì gọi 1 đồng đội Red Brothers, mỗi người 1 lần mỗi lượt */
let goiQ=[];
function goi(u,t){if(!u.red||u.side===t.side||u.hp<=0||t.hp<=0||u.stun||t.thieu<P.rbNg||u.goiT===S.turn)return;
  if(!alive(u.side).some(x=>x!==u&&x.red&&!x.stun))return;u.goiT=S.turn;goiQ.push([u.id,t.id])}
function goiKe(){while(goiQ.length){const [a,b]=goiQ.shift(),u=U(a),t=U(b);if(!u||!t||t.hp<=0)continue;const o=alive(u.side).filter(x=>x!==u&&x.red&&!x.stun);if(!o.length)continue;const z=o[rng(0,o.length-1)];return{u,z,t,ten:z.red==='m'?'Phá Môn':'Tàn Hỏa'}}return null}
function goiDanh({u,z,t,ten}){
  log(`Ý Chí Sắc Đỏ: ${u.name} gọi ${z.name} dùng ${ten} lên ${t.name}.`,'imp');
  if(z.red==='m'){hit(z,t,P.rbLao,ten);if(t.hp>0&&!ccImm(t)&&RN()<P.rbChoang/100){t.stunNext=1;log(`${t.name} sẽ bị Choáng ở lượt sau.`,'imp')}}
  else{const v=Math.max(1,Math.floor(P.rbTan*P.rbTanX*P.thieuPct/100*z.atk)),ab=Math.min(t.shield||0,v),h0=t.hp;t.shield-=ab;t.hp=Math.max(0,t.hp-(v-ab));ghiHit(z,t,ab+h0-t.hp,ten);t.thieu=Math.max(0,t.thieu-P.rbTan);log(`${z.name} → ${t.name}: −${v} (${ten}).${t.hp<=0?' '+t.name+' gục!':''}`);if(t.hp<=0)onKill(z,t);else addThieu(z,t,1)}
  checkOver()}
let bayDan=null;/* Bầy đàn đánh sau phản đòn */
function execAct(a){
  S.cast=(S.cast||0)+1;S.nham=0;S.sgD=null;S.chan=null;S.chem=null;S.nmXoa='';S.nmChuyen='';S.trung=[];/* ai đánh trúng ai trong lần ra tay này */
  const u=U(a.u),sk=SK[a.sk];
  if(u.hp<=0){return}
  if(u.stun){log(`${u.name} bị Choáng, ${sk.name} không ra được.`,'imp');return}
  if(u.tieLiet&&sk.kind!=='self'&&RN()<P.tePct/100){return}
  if(u.rinh&&chemTruoc(u)){S.nguoi=null;checkOver();return}
  if(chanChieu(u,sk,a)){if(S.chan)S.chan.chan=1;S.nguoi=null;checkOver();return}
  u.actedT=S.turn;S.nguoi=u.id;S.dung=a.jk?'Joker':u.ma&&MA_TEN[sk.id]||sk.name;
  const chaos=chaosOf(a); let tg;S.nham=chaos?1:0;
  if(chaos){tg=sk.kind==='all'?randUnits(3):sk.kind==='aoe'?randUnits(2):sk.kind==='rand3'?randUnits(3):randUnits(1)}
  else{const rch=reachSk(u,sk.id);tg=a.kl?pickPos(rch,a):sk.kind==='far'?foesOf(u).sort((x,y)=>y.pos-x.pos).slice(0,1):sk.kind==='all'?foesOf(u):sk.kind==='aoe'?rch:sk.kind==='rand3'?(()=>{const pool=[...rch],o=[];while(pool.length&&o.length<3)o.push(pool.splice(rng(0,pool.length-1),1)[0]);return o})():a.mat==='ban'?pickPos(banT(u),a):sk.kind==='ally'?pickPos(alive(u.side).filter(t=>supR(u,t)),a):sk.kind==='self'?[u]:pickPos(rch,a);
    if((sk.kind==='single'||a.mat==='dich')&&rch.some(t=>t.taunt===S.turn)){const w=rch.map(t=>1+(t.taunt===S.turn?P.tauntW:0)),tot=w.reduce((x,y)=>x+y,0);let r=RN()*tot,i=0;while(r>=w[i]&&i<w.length-1){r-=w[i];i++}if(tg[0]!==rch[i]){tg=[rch[i]];log(`${u.name} bị khiêu khích, chuyển sang đánh ${rch[i].name}.`)}}
    if(sk.kind!=='self'&&sk.kind!=='ally'&&!tg.length){return}
    log(`${u.name} dùng ${a.jk?'Joker':u.ma&&MA_TEN[sk.id]||sk.name} (${a.n} Nghiệp).`)}
  if(!tg.length)return;
  if(u.side==='ta'||tg.some(t=>t.che))tg=tg.map(t=>doiMuc(u,t));
  const self=tg.length===1&&tg[0]===u;
  if(u.kind==='nor'&&sk.id!=='TCA'){if(!u.anhL||u.anhL.turn!==S.turn)u.anhL={turn:S.turn,ds:[]};u.anhL.ds.push({sk:a.sk,n:a.n})}
  if(sk.id==='NB'){const sp=u.nhiet;u.nhiet=0;const c=P.nbC*a.n*(1+P.nbNhiet/100*sp);tg.forEach(t=>hit(u,t,c));}
  else if(sk.id==='VT'){tg.forEach(t=>{t.defB=t.defB.filter(b=>b.src!=='VT');t.defB.push({pct:P.vtDef/100*a.n,turns:2,src:'VT'})});u.nhiet=Math.min(3,u.nhiet+1)}
  else if(sk.id==='NV'){tg.forEach(t=>{t.stance={n:a.n}})}
  else if(sk.id==='DDT'){tg.forEach(t=>{t.defB=t.defB.filter(b=>b.src!=='DDT');t.defB.push({pct:P.ddtDef/100*a.n,turns:2,src:'DDT'})})}
  else if(sk.id==='TL'){u.tlNext=Math.max(u.tlNext,P.tlPct/100*a.n);u.mui=Math.min(P.muiMax,u.mui+2)}
  else if(sk.id==='NT'){const k=u.mui;const c=P.ntC*a.n;tg.forEach(t=>hit(u,t,c,'phát chính'));
    for(let i=0;i<k;i++){const pool=chaos?alive():reach(u);if(!pool.length)break;const t=chaos?randUnits(1)[0]:pool[rng(0,pool.length-1)];hit(u,t,c,`mũi ${i+1}/${k}`);if(!tg.includes(t))tg.push(t);if(u.kind==='mi'){u.mst=Math.min(P.mstMax,(u.mst||0)+1);u.atkB=u.atkB.filter(x=>x.src!=='MST');u.atkB.push({pct:P.mstPct/100*u.mst,turns:999,src:'MST'})}}
    u.mui=0}
  else if(sk.id==='LT'){tg.forEach(t=>{hit(u,t,P.ltC*a.n);if(t.hp>0&&ccImm(t))ccMsg(t);else if(t.hp>0){t.tieLiet=2}})}
  else if(sk.id==='SGT'){tg.forEach(t=>{S.sgD=t.id;t.defB=t.defB.filter(b=>b.src!=='SGT');t.defB.push({pct:P.sgtDef/100*a.n,turns:2,src:'SGT'});t.reN=a.n;t.reT=2;t.reBy=u.id})}
  else if(sk.id==='SGS'){const k=P.sgsGoc+(u.kind==='jg'?u.moc:0);tg=[];for(let i=0;i<k;i++){const pool=chaos?alive():reach(u);if(!pool.length)break;const t=chaos?randUnits(1)[0]:pool[rng(0,pool.length-1)];hit(u,t,P.sgsC*a.n,`Mộc Long ${i+1}/${k}`);if(t.hp>0&&t!==u&&!t.khoa)t.weak={pct:P.sgWeak/100,turns:2};if(!tg.includes(t))tg.push(t)}}
  else if(sk.id==='SGI'){tg.forEach(t=>{if(t.khoa)return;S.sgD=t.id;t.troiN=a.n;t.troiT=2;t.troiAtk=u.atk*(1+u.atkB.reduce((x,b)=>x+b.pct,0));t.troiBy=u.id;const ok=RN()<P.sgiTroi/100*a.n;if(ccImm(t))ccMsg(t);else if(ok){t.stunNext=1;log(`Rễ trói chặt ${t.name}: mất lượt sau.`,'imp')}else log(`${t.name} gỡ được rễ, vẫn bị hút sinh lực.`)})}
  else if(sk.id==='GB'){const w=U('soi');if(w&&(w.absent||w.hp<=0)&&!chaos){Object.assign(w,{absent:false,pos:Math.max(0,...alive('dich').map(x=>x.pos))+1,hp:w.maxhp,bleed:0,bleedAtk:0,thiPhi:0,quyet:0,dinh:0,atkB:[],defB:[],weak:null,tieLiet:0})}
    else tg.forEach(t=>heal(t,t.maxhp*P.gbHeal/100*a.n,'Gọi bầy'))}
  else if(sk.id==='CXL'||sk.id==='CX'){const c=sk.id==='CXL'?P.cxlC:P.cxC;tg.forEach(t=>{const k=3+(RN()<0.2?1:0);for(let i=0;i<k;i++)hit(u,t,c*a.n,`${i+1}/${k}`);if(sk.id==='CXL'&&k===4&&t.hp>0)addBleed(u,t,1)})}
  else if(sk.id==='LK'){tg.forEach(t=>heal(t,t.maxhp*P.lkHeal/100*a.n,'Lang Khiếu'));const foes=alive(u.side==='ta'?'dich':'ta');foes.forEach(f=>{f.defB.push({pct:-P.lkDef/100,turns:1,src:'LK'})})}
  else if(sk.id==='HC'){const ns=U('ns');if(ns&&ns.hp>0&&!chaos){ns.atkB=ns.atkB.filter(b=>b.src!=='HC');ns.atkB.push({pct:P.hcPct/100*a.n,turns:2,src:'HC'});heal(ns,ns.maxhp*P.hcHeal/100*a.n,'Hộ Chủ')}else tg.forEach(t=>heal(t,t.maxhp*P.hcHeal/100*a.n,'Hộ Chủ'))}
  else if(sk.id==='HV'){tg.forEach(t=>{hit(u,t,P.hvC*a.n);if(t.hp>0)addBleed(u,t,2)})}
  else if(sk.id==='HTA'){tg.forEach(t=>{const b=t.bleed;hit(u,t,P.htaC*a.n);if(t.hp<=0)return;if(P.htaBleed)addBleed(u,t,P.htaBleed);if(ccImm(t)){ccMsg(t);return}t.slow=2;
    if(b>3&&RN()<P.stunPct/100){t.stun=2}})}
  else if(sk.id==='HS'){tg.forEach(t=>{const v=hit(u,t,P.hsC*a.n,'',{trueDmg:t.bleed>=5});if(P.hsLs)heal(u,v*P.hsLs/100*a.n,'Huyết Sát')})}
  else if(sk.id==='MLT'){if(a.kl){tg.forEach(t=>hit(u,t,P.klC*a.n,'Quang Lôi Tiễn',{trueDmg:true}));u.ql=0}else{u.ql=Math.min(P.qlMax,u.ql+1)}}
  else if(sk.id==='MLS'){tg.forEach(t=>{hit(u,t,P.mlsC*a.n);if(t.hp<=0&&t.side!==u.side){u.ql=Math.min(P.qlMax,u.ql+1)}})}
  else if(sk.id==='MLI'){const t=tg[0];if(t){const g=Math.floor(u.maxhp*P.gaPct/100*a.n);
      if(t===u){u.shield+=2*g;u.shieldT=2}
      else{if(t.side===u.side){const pp=u.pos;u.pos=t.pos;t.pos=pp}
        [u,t].forEach(x=>{x.shield+=g;x.shieldT=2})}}}
  else if(sk.id==='CC'){burn(u,a.n);u.atkB=u.atkB.filter(b=>b.src!=='CC');u.atkB.push({pct:P.ccPct/100*a.n,turns:2,src:'CC'});u.defB=u.defB.filter(b=>b.src!=='CC');u.defB.push({pct:P.ccPct/100*a.n,turns:2,src:'CC'})}
  else if(sk.id==='TA'){burn(u,a.n);tg.forEach(t=>{hit(u,t,P.taC*a.n);if(t.hp>0&&t.hitSieg===S.turn&&u.kind==='sieg'&&ccImm(t))ccMsg(t);else if(t.hp>0&&t.hitSieg===S.turn&&u.kind==='sieg'){t.stunNext=1}})}
  else if(sk.id==='NK'){const k=u.no;tg.forEach(t=>{const v=hit(u,t,P.nkC*a.n,k?`+${k} Nộ Lực`:'',{flat:k*P.noDmg});heal(u,v*P.nkLs/100,'hút máu')});u.no=0}
  else if(sk.id==='SNT'){u.snUp={n:a.n,turns:2}}
  else if(sk.id==='SNS'){tg.forEach(t=>{hit(u,t,P.snsC*a.n,'Cắt Mạch',{trueDmg:t.bleed>=5});if(t.hp>0)addBleed(u,t,1)})}
  else if(sk.id==='SNI'){const cnt={};for(let i=0;i<3;i++){const pool=chaos?alive().filter(x=>x!==u):reach(u);if(!pool.length)break;const t=pool[rng(0,pool.length-1)];cnt[t.id]=(cnt[t.id]||0)+1;hit(u,t,P.sniC*a.n,`Loạn Đao ${i+1}/3`,{forceCrit:cnt[t.id]>1})}}
  else if(sk.id==='CNT'){u.defB=u.defB.filter(b=>b.src!=='CNT');u.defB.push({pct:P.cntDef/100*a.n,turns:2,src:'CNT'})}
  else if(sk.id==='CNS'){tg.forEach(t=>{hit(u,t,P.cnsC*a.n,'Cự Quyền');if(t.hp>0&&RN()<P.cnStun/100){if(ccImm(t))ccMsg(t);else{t.stun=2}}})}
  else if(sk.id==='CNI'){u.taunt=S.turn;tg.forEach(t=>{if(t!==u)hit(u,t,P.cniC*a.n,'Cự Hống')})}
  else if(sk.id==='FYT'||sk.id==='FYS'||sk.id==='FYI'){const dbl=RN()<(P.fyDbl+P.fyDblQ*Math.min(3,u.quyet))/100;
    for(let rep=0;rep<(dbl?2:1);rep++){
      if(sk.id==='FYT'){const fs=chaos?randUnits(1):foesOf(u).sort((x,y)=>y.atk-x.atk).slice(0,1);fs.forEach(t=>{if(t===u)return;fyStealAtk(u,t,'Lệnh Truy Nã');if(t.side!==u.side){t.truyNa=2}})}
      else if(sk.id==='FYS'){tg.forEach(t=>{if(t.hp>0)hit(u,t,P.fysC*a.n,'Xuyên Giáp',{pen:P.fyPen/100})})}
      else{tg.forEach(t=>{if(t.hp<=0)return;hit(u,t,P.fyiC*a.n,'Khóa Mục Tiêu',{lockSrc:rep===0});if(rep===0)t.fyLock=S.turn})}}}
  else if(sk.id==='HCT'){const want=Math.round(u.maxhp*P.hctHeal/100*a.n);const al=alive(u.side).filter(x=>x!==u&&!x.bua);if(al.length){const per=Math.ceil(want/al.length);let got=0;al.forEach(x=>{const v=Math.min(per,x.hp);x.hp-=v;got+=v;log(`${u.name} rút ${v} máu của ${x.name}.${x.hp<=0?' '+x.name+' gục!':''}`);if(x.hp<=0)onKill(u,x)});heal(u,got,'Huyết Tế')}else heal(u,want*P.hctAlone/100,'Huyết Tế (không có đồng đội)')}
  else if(sk.id==='HCK'){const cost=Math.min(Math.floor(u.maxhp*P.hcsCost/100*a.n),u.hp-1);if(cost>0){u.hp-=cost}tg.forEach(t=>{hit(u,t,P.hcsC*a.n,'Huyết Chú');if(t.hp>0)addBleed(u,t,2)})}
  else if(sk.id==='HCB'){tg.forEach(t=>{hit(u,t,P.hcbC*a.n,'Huyết Vũ Chú');if(t.hp>0){addBleed(u,t,1);t.thiPhi=Math.min(5,t.thiPhi+1)}})}
  else if(sk.id==='ICT'){u.flatRed=P.icFlat;heal(u,u.maxhp*P.icHeal/100*a.n,'Thiết Thuẫn')}
  else if(sk.id==='ICS'){tg.forEach(t=>{const k=u.dh;S.icDh=k;hit(u,t,P.icsC*a.n*(1+P.dhPct/100*k),'Phá Trận Thương');u.dh=0;if(t.hp>0&&t.side!==u.side){t.hanhMark=S.turn}})}
  else if(sk.id==='ICK'){u.taunt=S.turn;u.tdef=0;log(`${u.name} hét lên khiêu khích!`,'imp')}
  else if(sk.id==='CHT'){const g=Math.floor(u.maxhp*P.chtGa/100*a.n);u.shield+=g;u.shieldT=2;u.hnShield=true}
  else if(sk.id==='CHS'){tg.forEach(t=>{const w=!!t.weak;hit(u,t,P.chsC*a.n*(w?1+P.chsWeakB/100:1),'Oán Hồn Kích')})}
  else if(sk.id==='CHR'){const dead=S.units.filter(x=>x.tanBinh&&x.side===u.side&&x.hp<=0);if(dead.length){const t=dead[0];Object.assign(t,{hp:Math.round(t.maxhp*P.chrHp/100),pos:Math.max(0,...alive(u.side).map(x=>x.pos))+1,bleed:0,bleedAtk:0,thieu:0,thieuT:0,thiPhi:0,tieLiet:0,slow:0,stun:0,stunNext:0,loiAn:0,atkB:[],defB:[],weak:null,shield:0,tuHuy:false,revived:true});log(`${u.name} hồi sinh Tân Binh ${t.name}.`,'imp')}
    else{const tb=alive(u.side).filter(x=>x.tanBinh&&!x.tuHuy);const t=tb[rng(0,tb.length-1)];if(t){t.tuHuy=true;log(`${u.name} khắc chú Tự Hủy lên ${t.name}.`,'imp')}}}
  else if(sk.id==='TBX'){tg.forEach(t=>hit(u,t,P.tbxC*a.n,'Tự Hủy'));if(u.hp>0){u.hp=0;u.tuHuy=false;log(`${u.name} tự hủy.`,'imp');onKill(u,u)}}
  else if(sk.id==='HFT'){u.lv=Math.min(P.hfMax,u.lv+P.hftLv);u.shield+=Math.floor(u.maxhp*P.hftGa/100*a.n);u.shieldT=2}
  else if(sk.id==='HFS'){tg.forEach(t=>{hit(u,t,P.hfsC*a.n,'Phi Vũ');if(t.hp<=0&&t.side!==u.side&&u.lv<P.hfMax){u.lv=P.hfMax;log(`${u.name} hạ ${t.name}: đầy lông vũ!`,'imp')}})}
  else if(sk.id==='HFI'){const k=u.lv,ds=new Set(),f=(t,l)=>{hit(u,t,P.hfiC*a.n,l);if(t.hp>0&&!ds.has(t)){ds.add(t);t.defB=t.defB.filter(b=>b.src!=='HFI');t.defB.push({pct:-P.hfiDef/100,turns:2,src:'HFI'})}};
    tg.forEach(t=>f(t,'phát chính'));for(let i=0;i<k;i++){const pool=chaos?alive():reach(u);if(!pool.length)break;f(chaos?randUnits(1)[0]:pool[rng(0,pool.length-1)],`lông ${i+1}/${k}`)}
    u.lv=Math.min(P.hfMax,u.lv+P.hfiLv)}
  else if(sk.id==='RMT'){tg.forEach(t=>{t.phanGiap=a.n;t.phanCon=P.rmLan})}
  else if(sk.id==='RMI'){u.taunt=S.turn;log(`${u.name}: Giỏi thì đến đây!`,'imp')}
  else if(sk.id==='RWI'){tg.forEach(t=>{hit(u,t,P.rwiC*a.n);if(t.hp>0&&t!==u){addThieu(u,t,P.rwiThieu);goi(u,t)}})}
  else if(sk.id==='RWS'){[...tg].sort((x,y)=>x.pos-y.pos).forEach(t=>{const k=t.thieu;hit(u,t,P.rwsC*a.n*(1+P.rwsTang/100*k),k?`${k} tầng Thiêu đốt`:'');goi(u,t)})}
  else if(sk.id==='TVT'){u.giuKhien=1;const o=alive(u.side).filter(x=>x!==u&&!x.che).sort((x,y)=>x.hp-y.hp)[0];if(o&&!chaos){o.che=u.id;o.cheC=null;log(`${u.name} che cho ${o.name}.`)}
    if(u.tang>2){const g=Math.floor(u.maxhp*P.tvGa/100*a.n);[u,o].forEach(x=>{if(x){x.shield+=g;x.shieldT=2}})}}
  else if(sk.id==='TVS'){tg.forEach(t=>{hit(u,t,P.tvsC*a.n,'',{trueDmg:u.tang>2});if(t.hp<=0)return;t.weak={pct:P.tvWeak/100,turns:2};if(u.tang>1){t.defB=t.defB.filter(b=>b.src!=='TVS');t.defB.push({pct:-P.tvDef2/100,turns:2,src:'TVS'})}})}
  else if(sk.id==='XTS'||sk.id==='XTI'){const t=tg[0],sau=u.tang>2?alive(t.side).filter(x=>x.pos===t.pos+1&&x!==u)[0]:null,them=u.tang>2&&!sau?1+P.xtThem/100:1;
    if(t.side!==u.side&&t.hp<t.maxhp*P.xtNguong/100)u.xong=1;
    const pt=x=>{if(x.hp<=0||ccImm(x))return;x.slow=2;if(u.tang>1)x.tieLiet=2};
    if(sk.id==='XTS')for(let i=0;i<(u.tang>1?2:1);i++){const c=P.xtsC*a.n*(i?P.xtBan2/100:1)*them;if(t.hp>0)hit(u,t,c,i?'phát 2':'',{pen:P.xtPen/100});if(sau&&sau.hp>0){hit(u,sau,c*P.xtLan/100,'lan',{pen:P.xtPen/100});if(!tg.includes(sau))tg.push(sau)}}
    else{hit(u,t,P.xtiC*a.n*them);pt(t);if(sau&&sau.hp>0){hit(u,sau,P.xtiC*a.n,'lan');pt(sau);tg.push(sau)}}}
  else if(sk.id==='LPT'){u.gio=1}
  else if(sk.id==='LTH'){tg.forEach(t=>{heal(t,t.maxhp*P.latHeal/100*a.n,'Chiến Mã Hồi Nguyên');t.atkB.push({pct:P.latBuff/100,turns:2,src:'LTH'});t.defB.push({pct:P.latBuff/100,turns:2,src:'LTH'});t.spdUp={pct:P.latBuff/100,turns:2};if(t===u)u.thamT=2})}
  else if(sk.id==='LSI'){tg.forEach(t=>{if(t===u)t.phan=a.n;else log(`${u.name} mất kiểm soát, không vào được thế Hồi Mã Thương.`,'imp')})}
  else if(sk.id==='LSA'){const k=Math.min(5,Math.floor(a.n/4)),ds=foesOf(u).sort((x,y)=>x.pos-y.pos),tr=[];let c=P.lasC*a.n,tong=0;
    for(let i=0;i<k&&ds.length;i++){const lech=chaos&&RN()<0.5,t=lech?u:ds[i%ds.length];if(t.hp>0){const v=hit(u,t,c,`đòn ${i+1}/${k}`+(lech?', tự trúng':''));if(t!==u){tong+=v;if(!tr.includes(t))tr.push(t)}}c*=P.lasFall/100}
    if(tong)heal(u,tong*P.lasHeal/100,'Chiến Mã Liên Kích');tg=tr}
  else if(sk.id==='TBT'){const al=alive(u.side).filter(x=>x!==u&&!x.bua);const t=chaos?randUnits(1)[0]:(al.length?al[rng(0,al.length-1)]:u);if(t){t.atkB=t.atkB.filter(b=>b.src!=='TBT');t.atkB.push({pct:P.tbBuff/100*a.n,turns:2,src:'TBT'})}}
  else if(sk.id==='TBS'){tg.forEach(t=>{hit(u,t,P.tbC*a.n,'Chém Nhụt Chí');if(t.hp>0){t.weak={pct:P.tbWeak/100,turns:2}}})}
  else if(sk.id==='KIC'){u.spdUp={pct:P.kicSpd/100*a.n,turns:2};tg.forEach(t=>{if(t===u)return;const m=t.loiAn>0;hit(u,t,P.kicC*a.n,'Kích Lôi');datAn(u,t,m)})}
  else if(sk.id==='LDI'){tg.forEach(t=>{const m=t.loiAn>0;hit(u,t,P.ldC*a.n,'Lôi Điểu');datAn(u,t,m)})}
  else if(sk.id==='LZ'){tg.forEach(t=>{const m=t.loiAn>0;hit(u,t,P.lzC*a.n*(m?1+P.laBonus/100:1),m?'Lôi Diệt, Lôi Ấn':'Lôi Diệt');if(m&&t.side!==u.side)taoAnh(u);kichSat(u,t)})}
  else if(sk.id==='GKS'){
    if(u.ma){if(!chaos)tg=foesOf(u);tg.forEach(t=>hit(u,t,P.gksM*a.n,MA_TEN.GKS))}
    else{const k=rng(2,5),o=[];for(let i=0;i<k;i++){const p=chaos?alive():reach(u);if(!p.length)break;const t=p[rng(0,p.length-1)];hit(u,t,P.gksC*a.n,`kiếm khí ${i+1}/${k}`);if(!o.includes(t))o.push(t)}if(o.length)tg=o}}
  else if(sk.id==='GKT'){tg.forEach(t=>{t.shield+=Math.floor(t.maxhp*P.gktGa/100*a.n);t.shieldT=2;if(t!==u)return;if(u.ma)heal(u,u.maxhp*P.gktHoi/100*a.n,MA_TEN.GKT);else themAn(u,P.gkAn)})}
  else if(sk.id==='GKI'){tg.forEach(t=>{S.sgD=t.id;t.rinh={by:u.id,n:a.n,ma:u.ma?1:0};log(`${u.name} rình ${t.name}.`)})}
  else if(sk.id==='DHC'){tg.forEach(t=>{hit(u,t,P.dhcC*a.n,'Di Họa Chú');if(t.hp<=0||t===u)return;S.nmXoa=xoaBuff(t);S.nmChuyen=chuyenDebuff(u,t)})}
  else if(sk.id==='HQP'){const k=P.hqpChoang/100,ch=foesOf(u).filter(x=>x.stun>0);tg.forEach(t=>hit(u,t,P.hqpC*a.n*(t.stun>0?1+k:1),t.stun>0?'Hồn Quang, đang Choáng':'Hồn Quang'));ch.forEach(t=>{if(!tg.includes(t)&&t.hp>0){hit(u,t,P.hqpC*a.n*k,'Hồn Quang lan');tg.push(t)}})}
  else if(sk.id==='TCA'){tg.forEach(t=>{S.sgD=t.id;t.bay={loai:a.loai||LOAI[rng(0,2)],n:a.n,turns:2,by:u.id};log(`${u.name} đặt Chú Ấn ${CAN[t.bay.loai]} lên ${t.name}.`)})}
  else if(sk.kind==='dual'){const ban=a.mat==='ban';S.dvT=tg.map(t=>t.id);tg.forEach(t=>{const atk=p=>{t.atkB=t.atkB.filter(b=>b.src!=='DV'||b.pct*p<0);t.atkB.push({pct:p,turns:2,src:'DV'})};
    const co=k=>a.jk||sk.id===k;
    if(co('DVS')){if(ban){heal(t,t.maxhp*P.dvSH/100*a.n,'Hồng Gai',u);t.dvNhanh=2}else{hit(u,t,P.dvSC*a.n,'Hồng Gai');if(t.hp>0){if(ccImm(t))ccMsg(t);else t.dvCham=2}}}
    if(co('DVI')&&t.hp>0)atk(ban?P.dvIA/100*a.n:-Math.min(.6,P.dvIB/100*a.n));
    if(co('DVT')&&t.hp>0){if(ban)heal(t,t.maxhp*P.dvTH/100*a.n,'Lục Cúc',u);else{hit(u,t,P.dvTC*a.n,'Lục Cúc');if(t.hp>0)t.dvChan=2}}});
    if(P.dvMoi){u.dvDem+=a.n;if(u.dvDem>=P.dvJk&&!u.dvJ){u.dvDem-=P.dvJk;u.dvJ=1;log(`${u.name} rút được lá Joker.`,'imp')}}}
  else if(sk.id==='JT'||sk.id==='JS'){if(sk.id==='JT'&&!chaos)tg=alive(u.side);tg.forEach(t=>{if(sk.id==='JT')heal(t,t.maxhp*P.jtHeal/100*a.n,'Khích Lệ',u);else{t.atkB=t.atkB.filter(b=>b.src!=='JS');t.atkB.push({pct:P.jsAtk/100*a.n,crit:P.jsCrit/100*a.n,turns:2,src:'JS'})}});}
  else if(sk.id==='JC'){tg.forEach(t=>{hit(u,t,P.jcC*a.n,'Áp Đảo Tinh Thần');if(t.hp<=0)return;t.thiPhi=Math.min(5,t.thiPhi+1);
    if(t.actedT===S.turn){}else if(ccImm(t))ccMsg(t);else{t.stun=Math.max(t.stun,1);log(`${t.name} chưa ra tay: bị Choáng, mất lượt này!`,'imp')}})}
  else if(sk.id==='PHN'){const g=Math.floor(u.maxhp*P.phnGa/100*a.n);u.shield+=g;u.shieldT=2;u.pxHeal=S.turn}
  else if(sk.id==='NH'){tg.forEach(t=>{hit(u,t,P.nhC*a.n);if(t.hp>0&&t.side!==u.side)addThieu(u,t,2)})}
  else if(sk.id==='PHG'){tg.forEach(t=>{hit(u,t,P.phgC*a.n,'Phượng hoàng');if(t.hp>0&&t.side!==u.side)addThieu(u,t,1)})}
  else if(sk.bua){const b=U(sk.bua);
    if(b.absent||b.hp<=0){const pct=Math.max(P.buaMin,100-P.buaDecay*b.summons)/100;b.summons++;alive('dich').forEach(x=>x.pos++);Object.assign(b,{absent:false,pos:1,maxhp:Math.round(P.buaHp*pct*(P.heSo[S.stage]||1)),bleed:0,bleedAtk:0,thieu:0,thieuT:0,thiPhi:0,tieLiet:0,slow:0,stun:0,stunNext:0,atkB:[],defB:[],age:0});b.hp=b.maxhp;log(`Sâu Vẽ Bùa vẽ ${b.name}.`,'imp')}
    else heal(b,b.maxhp*P.buaHeal/100*a.n,'vẽ lại');
    const pool=chaos?alive().filter(x=>x!==b):alive('ta').filter(t=>inR(b,t));const t=pool[rng(0,pool.length-1)];
    if(t){
      if(b.id==='bv')hit(b,t,P.bvC*a.n,'Bùa Vàng',{trueDmg:true});
      else if(b.id==='bd'){hit(b,t,P.bdC*a.n,'Bùa Đỏ');if(t.hp>0){if(RN()<0.5)addThieu(b,t,2);else addBleed(b,t,2)}}
      else{hit(b,t,P.bxC*a.n,'Bùa Xanh');if(t.hp>0){if(ccImm(t))ccMsg(t);else{t.tieLiet=2;if(RN()<P.bxStun/100){t.stun=2}}}}}}
  else if(sk.id==='HCV'||sk.id==='HCD'||sk.id==='HCX'){tg.forEach(t=>hit(u,t,P.hcqC*a.n,'Hắc Cầu'));const b=S.units.find(x=>x.hcSk===sk.id);if(b){b.age=0}}
  else if(sk.id==='TD'){tg.forEach(t=>{t.atkB=t.atkB.filter(b=>b.src!=='TD');t.atkB.push({pct:P.tdPct/100*a.n,turns:2,src:'TD'})})}
  else if(sk.id==='MO'){tg.forEach(t=>{hit(u,t,P.moC*a.n);
    const others=alive('dich').filter(x=>x.crow&&x!==u&&inR(x,t));
    if(u.crow&&others.length&&t.hp>0&&RN()<P.bayDan/100){bayDan=[t,a.n]}})}
  else if(sk.id==='LH'){tg.forEach(t=>{const k=3+(RN()<0.25?1:0);for(let i=0;i<k;i++)hit(u,t,P.lhC*a.n,`${i+1}/${k}`)})}
  else tg.forEach(t=>hit(u,t,P.dmC*a.n));
  if(u.kind==='ml'&&u.ql>0&&u.hp>0&&sk.kind!=='self'&&sk.kind!=='ally'||u.kind==='ml'&&a.kl&&u.ql>0){const k=u.ql;for(let i=0;i<k;i++){const pool=(chaos?alive():reach(u)).filter(x=>x.side!==u.side||chaos);const t=(tg[0]&&tg[0].hp>0&&tg[0].side!==u.side)?tg[0]:pool[rng(0,pool.length-1)];if(!t)break;hit(u,t,P.qlStrike/100,`Quang Lôi ${i+1}/${k}`)}}
  if(u.kind==='jo'&&u.hp>0&&P.joTp){const dc=alive(u.side==='ta'?'dich':'ta').filter(x=>!x.khoa),t=sk.id==='JC'&&tg[0]&&tg[0].side!==u.side?tg[0]:dc[rng(0,dc.length-1)];if(t&&t.hp>0)t.thiPhi=Math.min(5,t.thiPhi+P.joTp)}
  flushBurst();
  tg.forEach(t=>{if(t!==u&&S.trung.includes(u.id+'>'+t.id))counter(u,t)});/* chỉ đòn đánh mới bị phản, kỹ năng hỗ trợ thì không */
  if(bayDan){const [t,n]=bayDan;bayDan=null;const o=alive('dich').filter(x=>x.crow&&x!==u&&inR(x,t));if(t.hp>0&&o.length){const c=o[rng(0,o.length-1)];hit(c,t,P.moC*n,'Bầy đàn');counter(c,t)}}
  S.units.forEach(x=>{if(x.hoiSau){x.hoiSau=0;if(x.hp>0)heal(x,x.maxhp*P.tvHeal/100,'Vì Một Tương Lai Xanh')}});
  checkOver();
}
function checkOver(){
  if(S.over)return;
  const sv=S.units.find(x=>x.bossSau);if(sv&&sv.hp<=0)S.units.filter(x=>x.bua&&x.hp>0&&!x.absent).forEach(x=>{x.hp=0});
  const A=alive('ta').length,B=alive('dich').length;
  if(!A&&!B)S.over='hoa';else if(!B)S.over='win';else if(!A)S.over='lose'
}
function endTurn(){
  S.phase=7; ev('phase',{p:7}); log('Hết lượt','ph');
  S.units.forEach(u=>{if(u.bay&&--u.bay.turns<=0)u.bay=null;if(u.nmK)u.nmK--;for(const k of['dvCham','dvNhanh','dvChan'])if(u[k])u[k]--;u.defB=u.defB.map(b=>({...b,turns:b.turns-1})).filter(b=>b.turns>0);if(u.weak){u.weak.turns--;if(u.weak.turns<=0)u.weak=null}u.atkB=u.atkB.map(b=>({...b,turns:b.turns-1})).filter(b=>b.turns>0);if(u.shieldT){u.shieldT--;if(!u.shieldT){if(u.hnShield&&u.shield>0&&u.hp>0)queueBurst(u,'Hồn Thuẫn hết hạn');u.hnShield=false;u.shield=0}}u.am=0;u.che=null;u.cheC=null;u.giuKhien=0;if(u.bw&&u.xong){u.xong=0;if(u.hp>0&&u.tang<P.bwMax){u.tang++;if(u.tang===3&&P.bwSm){const k=P.bwSm/100;u.atkB.push({pct:k,turns:999,src:'SM'});u.defB.push({pct:k,turns:999,src:'SM'});u.spdUp={pct:k,turns:999};const h=Math.round(u.maxhp*k);u.maxhp+=h;u.hp+=h}log(`${u.name} mở tầng ${u.tang}: ${u.tang===3?'Hoàn Thành Sứ Mệnh':'Vì Một Tương Lai Xanh'}.`,'imp');S.moTang=(S.moTang||[]).concat([[u.name,u.tang]])}}u.phanGiap=0;u.phanCon=0;u.flatRed=0;u.tdef=0;if(u.loiAn)u.loiAn--;if(u.truyNa)u.truyNa--;if(u.snUp){u.snUp.turns--;if(u.snUp.turns<=0)u.snUp=null}if(u.spdUp){u.spdUp.turns--;if(u.spdUp.turns<=0)u.spdUp=null}if(u.quyet)u.quyet--;if(u.slow)u.slow--;if(u.stun)u.stun--;if(u.stunNext){u.stun=1;u.stunNext=0}u.stance=null;u.tlNow=u.tlNext;u.tlNext=0;if(u.tieLiet)u.tieLiet--});
  for(const sd of HAI){const d=S.units.find(x=>x.kind==='dv'&&x.side===sd&&x.hp>0),t=sumN(sd);if(d&&P.dvHoi&&t&&!S.res?.[sd]?.bust)heal(d,d.maxhp*P.dvHoi/100*t,'Lá Bài Tẩy')}/* David: het luot hoi theo Nghiep luc phe ta */
  const pxs=alive().filter(x=>x.kind==='px');
  for(const px of pxs){const os=px.side==='ta'?'dich':'ta';const lieu=S.picks[os].filter(p=>!p.tien).length;const add=Math.min(P.hnMax,lieu);if(add>0)alive(os).filter(t=>t.thieu>0).forEach(t=>{addThieu(px,t,add,false);log(`Hỏa Ngôn: phe địch Liều ${lieu} lần → ${t.name} +${add} Thiêu đốt.`)})}
  rinhHut();
  flushBurst();
  let burnDealt=0;const burnBy={};
  alive().filter(u=>u.thieu>0&&!prot(u,'bd')).forEach(u=>{const v=Math.min(u.hp,Math.max(1,Math.floor((u.la===2?1-P.laDot/100:1)*P.thieuPct/100*u.thieuAtk*u.thieu*(1+P.tpDot/100*u.thiPhi))));{const d0=(u.shield||0)+u.hp;const ab=Math.min(u.shield||0,v);u.shield-=ab;u.hp=Math.max(0,u.hp-(v-ab));ghiDot(u.thieuBy,u,d0-u.shield-u.hp)}burnDealt+=v;burnBy[u.side]=(burnBy[u.side]||0)+v;if(u.hp<=0)S.deathT=S.turn;log(`${u.name} mất ${v} máu vì Thiêu đốt (${u.thieu} tầng${u.thiPhi?`, Thị Phi +${P.tpDot*u.thiPhi}%`:''}).${u.hp<=0?' '+u.name+' gục!':''}`);ev('hit',{tgt:u.id,v,label:'Thiêu đốt',dead:u.hp<=0});u.thieuT--;if(u.thieuT<=0){log(`Thiêu đốt trên ${u.name} tắt (mất ${u.thieu} tầng).`);ev('fx',{tgt:u.id,t:'Tắt lửa',c:'#c9b79c'});u.thieu=0;u.thieuAtk=0;u.thieuT=0}});
  for(const px of pxs){const bd=burnBy[px.side==='ta'?'dich':'ta']||0;if(px.pxHeal===S.turn&&bd>0)heal(px,bd*P.phnHeal/100,'Phượng Hoàng Nhập Thể')}
  alive().filter(u=>u.bleed>0&&!prot(u,'bd')).forEach(u=>{const v=Math.max(1,Math.floor((u.la===2?1-P.laDot/100:1)*P.bleedPct/100*u.bleedAtk*u.bleed*(1+P.tpDot/100*u.thiPhi)));{const d0=(u.shield||0)+u.hp;const ab=Math.min(u.shield||0,v);u.shield-=ab;u.hp=Math.max(0,u.hp-(v-ab));ghiDot(u.bleedBy,u,d0-u.shield-u.hp)}if(u.hp<=0)S.deathT=S.turn;log(`${u.name} mất ${v} máu vì Chảy máu (${u.bleed} tầng${u.thiPhi?`, Thị Phi +${P.tpDot*u.thiPhi}%`:''}).${u.hp<=0?' '+u.name+' gục!':''}`);ev('hit',{tgt:u.id,v,label:'Chảy máu',dead:u.hp<=0});u.bleedT=(u.bleedT||0)+1;if(u.bleedT>=2){u.bleedT=0;u.bleed--;if(!u.bleed)u.bleedAtk=0}});
  /* Sacred Grove: rễ hút máu địch, rễ lành nuôi đồng đội, rồi Mộc Thần Mệnh lớn thêm */
  alive().filter(u=>u.troiT>0).forEach(u=>{u.troiT--;if(u.khoa)return;const b=U(u.troiBy),v=Math.max(1,Math.floor((u.la===2?1-P.laDot/100:1)*P.sgiHut*u.troiN*u.troiAtk)),d0=(u.shield||0)+u.hp,ab=Math.min(u.shield||0,v);u.shield-=ab;u.hp=Math.max(0,u.hp-(v-ab));const m=d0-u.shield-u.hp;ghiDot(u.troiBy,u,m);if(u.hp<=0)S.deathT=S.turn;log(`Rễ hút ${m} máu của ${u.name}.${u.hp<=0?' '+u.name+' gục!':''}`);ev('hit',{tgt:u.id,v:m,label:'Rễ hút máu',dead:u.hp<=0});if(b&&b.hp>0)heal(b,m,'Triền Mộc Đoạt Mệnh',b)});
  alive().filter(u=>u.reT>0).forEach(u=>{u.reT--;heal(u,u.maxhp*P.sgtHoi/100*u.reN,'Sinh Mộc Hộ Mệnh',U(u.reBy)||u)});
  S.mocT=null;alive().filter(u=>u.kind==='jg').forEach(u=>{u.mocD++;if(u.mocD%P.mocT||u.moc>=P.mocMax)return;u.moc++;u.atkB=u.atkB.filter(b=>b.src!=='MTM');u.atkB.push({pct:P.mocAtk/100*u.moc,turns:999,src:'MTM'});S.mocT=u.id;log(`Mộc Thần Mệnh lên tầng ${u.moc}: cả đội hồi máu và nhận Giáp ảo.`,'imp');alive(u.side).forEach(t=>{heal(t,t.maxhp*P.mocHoi/100,'Mộc Thần Mệnh',u);t.shield+=Math.floor(t.maxhp*P.mocGa/100);t.shieldT=Math.max(t.shieldT||0,2)})});
  S.doi=0;{const u=S.units.find(x=>x.la);if(u){if(u.la===1&&u.hp<=0){u.hp=1;u.khoa=1}
    u.phanN=0;u.gio=0;u.dau=[];if(u.thamT)u.thamT--;u.step=(u.step+1)%4;S.units.forEach(x=>{x.phan=0});
    if(u.khoa&&alive('ta').length){S.doi=1;log('Lancelot cởi bỏ mặt nạ: phase 2!','imp');Object.assign(u,{khoa:0,la:2,prep:0,maxhp:P.laHp2,hp:P.laHp2,atk:P.laAtk2,def:P.laDef2,spd:P.laSpd2,ki:0,thamT:0,atkB:[],defB:[],spdUp:null,bay:null,bleed:0,bleedAtk:0,bleedT:0,thieu:0,thieuT:0,thieuAtk:0,thiPhi:0,tieLiet:0,slow:0,stun:0,stunNext:0,quyet:0,weak:null,loiAn:0,truyNa:0,fyLock:0,shield:0,shieldT:0,troiT:0})}}}
  S.xa=0;alive().filter(h=>h.lv>=P.hfMax).forEach(h=>{const os=foesOf(h);if(!os.length)return;h.lv=0;S.xa=1;log(`${h.name}: Vạn Vũ Tán Hoa!`,'imp');os.forEach(t=>hit(h,t,P.hfXa,'Vạn Vũ Tán Hoa'))});
  {const sn=S.units.find(x=>x.id==='sn'&&x.hp>0);if(sn&&S.deathT===S.turn){heal(sn,sn.maxhp*P.snHeal/100,'Khát Máu');sn.atkB.push({pct:P.snAtkUp/100,turns:1,src:'SNP'});log(`Khát Máu: có kẻ gục trong lượt, Sát Nhân +${P.snAtkUp}% Tấn công lượt sau.`,'imp');ev('fx',{tgt:sn.id,t:`Khát Máu +${P.snAtkUp}% Công`,c:'#ff5a5a'})}}
  S.units.forEach(u=>{u.thiPhi=0;if(u.bua&&!u.absent&&u.hp>0)u.age++});
  for(const sd of HAI){const al=alive(sd).sort((a,b)=>a.pos-b.pos);let moved=false;al.forEach((x,i)=>{if(x.pos!==i+1){x.pos=i+1;moved=true}});if(moved){log(`Phe ${sd==='ta'?'ta':'địch'} dồn vị trí lên.`)}}
  ev('calm'); checkOver();
  if(!S.over&&S.turn>=tLim()){S.over='hoa';log(`Hòa: hết ${tLim()} lượt.`,'imp')}
  S.hoaMa=S.over?[]:hoaMa();if(dungMa&&S.hoaMa.length)return;
  tiepLuot();
}

