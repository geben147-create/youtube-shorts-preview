/* MASTER V13.1 exploration-opportunity score (separate from business-fit-v1 and the reproducibility rubric).
   20 indicators, 100 points. Unknown stays null (never 0, never full). Each indicator records its evidence kind:
   measured = directly observed public counts / real settlement / real work log
   assumed  = model estimate or observation-based estimate (not a pilot)
   reference= sample-level aggregate (popularity-biased sample, sector statistics)
   A = sum of confirmed points (conservative lower bound), W = confirmed weight, range = A ~ A+(100-W). */
(() => {'use strict';
const fin=Number.isFinite, DAY=864e5, nf=new Intl.NumberFormat('ko-KR');
const clip=v=>Math.max(0,Math.min(1,v));
const L=(x,a,b)=>x==null||!fin(x)?null:x<=0?0:clip(Math.log(x/a)/Math.log(b/a));
const qt=(a,p)=>{a=a.filter(fin).sort((x,y)=>x-y);if(!a.length)return null;const i=(a.length-1)*p,l=Math.floor(i),h=Math.ceil(i);return a[l]+(a[h]-a[l])*(i-l);};
const med=a=>qt(a,.5);
const day=s=>typeof s==='string'&&/^\d{4}-\d\d-\d\d/.test(s)?Date.parse(s.slice(0,10)+'T00:00:00Z'):NaN;
const W=[[1,'지속 월수익',12],[2,'시간당 순이익',10],[3,'AI 제작 용이성',9],[4,'반복 성공률',8],[5,'상품 판매·사업 확장성',7],[6,'빠른 수익화 가능성',7],[7,'영상당 수익',6],[8,'저구독 고조회',5],[9,'신생 채널 성공',5],[10,'적은 영상으로 높은 성과',4],[11,'최신 성장 속도',4],[12,'아웃라이어',4],[13,'중앙값·P25 안정성',3],[14,'최고 영상 의존도',3],[15,'독립 후발 채널 재현성',3],[16,'낮은 경쟁 강도',2],[17,'글로벌 진출 기회',2],[18,'시청자 구매력·의도',2],[19,'영상 길이 대비 제작 효율',2],[20,'최신성',2]];
const FORMULA={1:'12×clip(최근 3개월 최저 월수익÷300만). 정산 없으면 시나리오(편당 중앙값×월 업로드 가정)로 별도 표시·가정 근거',2:'10×L(시간당 순이익;1만,30만). (편당 중간 추정−제작비)÷작업시간. 손실=0',3:'9×(10항목 0·1·2점 합÷20). 10항목 모두 평가된 경우만',4:'8×(추정 10만원 이상 편수÷표본 편수). 표본 10편 이상. 최고작 제외값 별도',5:'7×증거 단계(0/0.25/0.5/0.75/1). 분야 단위 공개 근거',6:'7×(포맷 시작→수익화 승인 실제 경과일 단계). 승인일 공개 없으면 미확인. YPP 도달 전망은 별도',7:'6×L(편당 중간 추정 수익;10만,1000만)',8:'5×L(조회수÷구독자;1,1000)',9:'5×clip(1−포맷 시작 경과일÷365)×clip(D7÷10만). D7 없으면 미확인(누적 참고 별도)',10:'4×L(편당 추정;10만,1000만)÷sqrt(max(공개 영상 수,1))',11:'4×(같은 분야 실제 VPH 백분위). 관측 2회 이상만',12:'4×L(조회수÷채널 다른 영상 중앙값;1,30). 자기 제외, 현재 누적 참고',13:'3×clip(P25÷중앙값). 채널 표본 5편 이상',14:'3×(1−최고작 비중). 표본 4편 이상, 35% 초과 주의',15:'3×K÷n. 분야 첫 성공 채널보다 늦게 개설된 독립 채널 n(5곳 이상), 그중 중앙값 10만 조회 이상 K',16:'2×(1−(0.4A+0.3B+0.3C)). A=최근 30일 업로드, B=최근 90일 신규 채널, C=상위 채널 조회 집중도, 분야 간 백분위(조사 표본)',17:'2×(0.30D+0.25R+0.25C+0.20E). 확인된 하위 항목만 배점에 포함',18:'2×평균(구매력 백분위, 실제 구매전환율 백분위). 확인된 하위 항목만',19:'2×L(완성 길이(분)÷직접 작업(분);0.02,1)',20:'7일 2 · 30일 1.4 · 90일 0.8 · 365일 0.2 · 초과 0'};
/* ---------- country RPM DB (AIR, USD per 1,000 engaged views) ---------- */
const AIR0={US:.328,CH:.205,AU:.193,KR:.185,GB:.166,CA:.165,DE:.163,HK:.147,JP:.144,TW:.140,AT:.135,NZ:.113,FR:.102,BR:.045,MX:.040,TR:.024,PH:.023,ID:.012,IN:.008};
const CN={US:'미국',CH:'스위스',AU:'호주',KR:'한국',GB:'영국',CA:'캐나다',DE:'독일',HK:'홍콩',JP:'일본',TW:'대만',AT:'오스트리아',NZ:'뉴질랜드',FR:'프랑스',BR:'브라질',MX:'멕시코',TR:'튀르키예',PH:'필리핀',ID:'인도네시아',IN:'인도',AE:'UAE(두바이 포함)',SA:'사우디아라비아',ES:'스페인',IT:'이탈리아',VN:'베트남',TH:'태국'};
const M3USD={business:8,education:6,tech:5,general:3.5,animal:3,drama:2.5,music:1.5}, M3GEO={KR:.4,JP:.55,US:1};
let DB={air:{...AIR0},airMeta:{source_url:'https://air.io/en/monetization/what-rpm-can-you-expect-from-shorts-in-2026',published:null,updated:null,period:null,basis:'engaged views'},extra:[],ppp:{},pppMeta:null,niche:[]};
let PROD=[], EASE=new Map(), EASECH=new Map(), CTYPE_OVR={}, SITES=[], CASES=[];
let opts={iso:'KR',conv:50,fx:1400,jpy:9.33,cost:15000};
const KEY='geben147.youtube-shorts-preview.opp.v1';
try{Object.assign(opts,JSON.parse(localStorage.getItem(KEY)||'{}'));}catch{}
function setOpts(o){Object.assign(opts,o);try{localStorage.setItem(KEY,JSON.stringify(opts));}catch{}}
function airKRW(iso,conv=opts.conv,fx=opts.fx){const u=DB.air[iso];return fin(u)?u*(conv/100)*fx:null;}
/* ---------- market (content language proxy, not audience) ---------- */
function market(x){const t=(x.t||'')+' '+(x.ch||'');if(/[\uac00-\ud7a3]/.test(t))return 'KR';if(/[\u3040-\u30ff]/.test(t))return 'JP';const m=(x.markets||[]).filter(c=>/^[A-Z]{2}$/.test(c));if(m.length===1&&m[0]!=='KR'&&m[0]!=='JP')return m[0];return null;}
function lang(x){const t=(x.t||'');return /[\uac00-\ud7a3]/.test(t)?'KR':/[\u3040-\u30ff]/.test(t)?'JP':/[a-z]/i.test(t)?'EN':'기타';}
/* ---------- channel type (keyword + metadata, never final) ---------- */
const CT=['일반 독립 크리에이터','기업 공식 광고','정부·기관 홍보','방송사','음악·연예 공식','전문 제작 스튜디오','개인 AI 제작 채널','미분류'];
const CTM=new Map();
function chanType(x){const mk=x.id;if(CTM.has(mk))return CTM.get(mk);const res=chanType0(x);CTM.set(mk,res);return res;}
function chanType0(x){const k=x.chId||x.ch;const o=CTYPE_OVR[k]||CTYPE_OVR[x.ch];if(o)return{type:o.type,basis:['직접 확인: '+(o.basis||'')],sure:true};const n=x.ch||'',t=x.t||'',b=[];
 const corpN=/公式|official|証券|銀行|保険|株式会社|生命|\bInc\b|\bCorp\b|\bLtd\b|㈜|주식회사|증권|은행|카드|보험|GMO|\bBank\b/i,corpT=/\bCM\b|ＣＭ|TVCF|광고|#ad\b|sponsored|プロモーション|提供|キャンペーン/i;
 const gov=/정부|청와대|부처|시청|구청|군청|공단|공사$|국방부|대한민국|Ministry|government|\bgov\b|省|庁|県庁|市役所|警察|自衛隊|육군|해군|공군|Army|Navy|Air Force/i;
 const bc=/\bKBS\b|\bMBC\b|\bSBS\b|JTBC|tvN|\bEBS\b|YTN|채널A|MBN|TV조선|연합뉴스|NHK|日テレ|フジテレビ|TBS|テレ朝|テレビ東京|ABEMA|\bCNN\b|\bBBC\b|\bNBC\b|\bCBS\b|\bFOX\b|News|뉴스|ニュース/i;
 const mus=/Records|VEVO|SMTOWN|HYBE|JYP|YG ENT|엔터테인먼트|Entertainment|STARSHIP|official artist|Music Official/i;
 const st=/Studio|Studios|Pictures|Productions|Animation Studio|Media Group|Network|Kids TV|TV Kids|Cartoon/i;
 let type=null;
 if(corpN.test(n)&&corpT.test(t)){type='기업 공식 광고';b.push('채널명 기업 표기','제목 광고·CM 표기');}
 else if(corpT.test(t)&&/CM|ＣＭ|TVCF/.test(t)){type='기업 공식 광고';b.push('제목 CM 표기');}
 else if(gov.test(n)){type='정부·기관 홍보';b.push('채널명 기관 표기');}
 else if(bc.test(n)){type='방송사';b.push('채널명 방송·뉴스 표기');}
 else if(mus.test(n)){type='음악·연예 공식';b.push('채널명 음반·연예 표기');}
 else if(corpN.test(n)){type='기업 공식 광고';b.push('채널명 기업·공식 표기(광고 여부 미확인)');}
 else if(st.test(n)||(fin(x.chVideos)&&x.chVideos>=3000)){type='전문 제작 스튜디오';b.push(st.test(n)?'채널명 스튜디오·제작사 표기':'공개 영상 '+nf.format(x.chVideos)+'개(대량 제작)');}
 else if(x.ai==='ai'){type='개인 AI 제작 채널';b.push('업로더 AI 제작 고지');}
 else if(fin(x.subs)){type='일반 독립 크리에이터';b.push('기업·방송·기관 표기 없음');}
 else{type='미분류';b.push('메타데이터 부족');}
 return{type,basis:b,sure:false};}
const EXCLUDE=new Set(['기업 공식 광고','정부·기관 홍보','방송사','음악·연예 공식']);
/* ---------- sector statistics (sample-based) ---------- */
let SEC=null,SECk='';
function pct(map){const vals=[...map.values()].filter(fin).sort((a,b)=>a-b);const out=new Map();for(const [k,v] of map){if(!fin(v)){out.set(k,null);continue;}let lo=0;while(lo<vals.length&&vals[lo]<v)lo++;let hi=lo;while(hi<vals.length&&vals[hi]===v)hi++;out.set(k,vals.length>1?((lo+hi-1)/2)/(vals.length-1):.5);}return out;}
function sectors(rows,today){const k=rows.length+'|'+today;if(SEC&&SECk===k)return SEC;const by=new Map();for(const x of rows){const s=x.s||'미분류';let S=by.get(s);if(!S){S={s,ch:new Map(),vids:0,recent30:0,mk:new Map()};by.set(s,S);}S.vids++;const p=day(x.d);if(fin(p)&&today-p<=30*DAY)S.recent30++;const ck=x.chId||x.ch;let c=S.ch.get(ck);if(!c){c={vids:[],join:day(x.joinDate),type:chanType(x).type};S.ch.set(ck,c);}c.vids.push(x.v);if(!fin(c.join))c.join=day(x.joinDate);const m=market(x);if(m){const a=S.mk.get(m)||[];a.push(x.v);S.mk.set(m,a);}}
 const A=new Map(),B=new Map(),C=new Map();const res=new Map();
 for(const S of by.values()){const chs=[...S.ch.values()];if(chs.length<5)continue;for(const c of chs){c.med=med(c.vids);c.sum=c.vids.reduce((a,b)=>a+b,0);}const succ=chs.filter(c=>c.vids.length>=3&&c.med>=1e5&&fin(c.join)).sort((a,b)=>a.join-b.join);const first=succ[0]?.join;let n=0,K=0;if(fin(first)){for(const c of chs){if(c.vids.length<3||!fin(c.join)||c.join<=first||EXCLUDE.has(c.type))continue;n++;if(c.med>=1e5)K++;}}const tot=chs.reduce((a,c)=>a+c.sum,0);const top=Math.max(...chs.map(c=>c.sum));A.set(S.s,S.recent30);B.set(S.s,chs.filter(c=>fin(c.join)&&today-c.join<=90*DAY).length);C.set(S.s,tot>0?top/tot:null);res.set(S.s,{s:S.s,chN:chs.length,vids:S.vids,n,K,kn:n>=5?K/n:null,firstSuccess:fin(first)?new Date(first).toISOString().slice(0,10):null,mk:S.mk});}
 const pA=pct(A),pB=pct(B),pC=pct(C);for(const [s,r] of res){const a=pA.get(s),b=pB.get(s),c=pC.get(s);r.compA=a;r.compB=b;r.compC=c;r.comp=a!=null&&b!=null&&c!=null?.4*a+.3*b+.3*c:null;r.recent30=A.get(s);r.new90=B.get(s);r.conc=C.get(s);}
 /* demand percentile per market across sectors */
 const mkts=new Set();for(const r of res.values())for(const m of r.mk.keys())mkts.add(m);for(const m of mkts){const dm=new Map();for(const r of res.values()){const a=r.mk.get(m);if(a&&a.length>=5)dm.set(r.s,med(a));}const p=pct(dm);for(const r of res.values()){r.D=r.D||{};if(p.has(r.s))r.D[m]=p.get(r.s);}}
 SEC=res;SECk=k;return res;}
function rpmPct(iso){const v=DB.air[iso];if(!fin(v))return null;const all=Object.values(DB.air).filter(fin).sort((a,b)=>a-b);return all.length>1?all.indexOf(v)/(all.length-1):null;}
function pppPct(iso){const v=DB.ppp[iso];if(!fin(v))return null;const all=Object.values(DB.ppp).filter(fin).sort((a,b)=>a-b);return all.length>1?all.indexOf(v)/(all.length-1):null;}
/* ---------- product evidence mapping ---------- */
const PRODMAP=[[/연금/,'pensions'],[/보험/,'insurance'],[/시니어.*(재테크|돈|노후)|노후/,'senior personal finance'],[/건강|health|健康/,'health'],[/생활|꿀팁|life ?hack|tips/i,'life tips'],[/드라마|감동|사연|drama/i,'heartwarming drama'],[/AI.*(투자|주식)|AI invest/i,'AI investing'],[/ETF/i,'ETFs'],[/코인|crypto|bitcoin|仮想通貨/i,'crypto'],[/주식|stock|株/i,'stocks'],[/창업|startup|起業|副業/i,'AI startups'],[/마케팅|marketing/i,'marketing'],[/자동화|automation/i,'automation'],[/전투기|fighter|戦闘機/i,'fighter jets'],[/잠수함|submarine/i,'submarines'],[/재난|disaster|폭발|사고/i,'industrial disasters'],[/전쟁|war|戦争|군사|military/i,'war'],[/성역사|성문화/,'sex culture'],[/야담/,'historical folk tales'],[/역사|history|歴史/i,'history'],[/건축|architecture|建築/i,'architecture'],[/과학|science|科学|공학/i,'science'],[/영어|english|phonics/i,'kids English'],[/동물|animal|고양이|강아지|cat|dog|猫|犬|hamster/i,'animals'],[/여행|travel|旅/i,'travel'],[/뷰티|beauty|メイク|화장/i,'beauty'],[/교육|education|공부/i,'education']];
function prodFor(x){const t=[x.s,x.t,(x.groups||[]).join(' ')].join(' ');for(const [re,f] of PRODMAP)if(re.test(t)){const p=PROD.find(r=>r.field===f);if(p)return p;}return null;}
/* ---------- revenue models ---------- */
function genreOf(x){const t=[x.s,x.t].join(' ');return /AI.*(사업|창업|비즈)|business|창업|마케팅|自動化|副業/i.test(t)?'business':/교육|education|영어|english|과학|science|역사|history|지식/i.test(t)?'education':/tech|기술|IT|AI/i.test(t)?'tech':/동물|animal|고양이|강아지|cat|dog/i.test(t)?'animal':/드라마|사연|drama/i.test(t)?'drama':/music|음악|노래|song/i.test(t)?'music':'general';}
function m2(iso){const cur=iso==='JP'?'JPY':iso==='KR'?'KRW':null;if(!cur)return null;const by=new Map();for(const c of CASES){if(c.currency!==cur||c.shorts_or_longform!=='shorts')continue;const v=c.derived_rpm_per_1000;const n=v&&typeof v==='object'?v.value:v;if(!fin(+n))continue;const a=by.get(c.channel)||[];a.push(+n);by.set(c.channel,a);}const per=[...by.values()].map(a=>med(a));if(per.length<2)return{n:per.length,cur};const k=cur==='JPY'?opts.jpy:1;return{n:per.length,cur,p25:qt(per,.25)*k,p50:qt(per,.5)*k,p75:qt(per,.75)*k};}
function models(x,iso=opts.iso){const v=x.v;if(!fin(v))return[];const out=[];const g=genreOf(x);const a=airKRW(iso);out.push({id:'AIR-'+iso,label:'AIR '+(CN[iso]||iso)+' · 참여조회 '+opts.conv+'%',rpm:a,basis:a==null?'이 국가 AIR 단가 미확인':'USD '+DB.air[iso]+'×'+opts.conv+'%×'+opts.fx+'원'});
 const m3=fin(M3GEO[iso])?M3USD[g]*M3GEO[iso]*.02*opts.fx:null;out.push({id:'M3',label:'M3 vidIQ 참고('+g+')',rpm:m3,basis:m3==null?'국가계수 공식 출처 미확인(KR·JP·US만)':'USD '+M3USD[g]+'×'+M3GEO[iso]+'×0.02×'+opts.fx});
 out.push({id:'M5',label:'M5 P1 고정',rpm:250,basis:'250원/천회 고정 시나리오'});const r2=m2(iso);out.push({id:'M2',label:'M2 유사 채널 공개 진술',rpm:r2?.p50??null,lo:r2?.p25,hi:r2?.p75,basis:r2&&r2.p50!=null?'독립 '+r2.n+'채널 P25/P50/P75 · 증빙 없는 진술'+(r2.cur==='JPY'?' · 1엔='+opts.jpy+'원 가정':''):'비교 가능한 독립 채널 2곳 미만'});out.push({id:'M1',label:'M1 동일 채널 실측',rpm:null,basis:'같은 채널 실정산 자료 없음'});
 for(const m of out){if(m.rpm!=null){m.mid=v/1000*m.rpm;m.low=m.lo!=null?v/1000*m.lo:m.mid*.6;m.high=m.hi!=null?v/1000*m.hi:m.mid*1.6;m.breakeven=opts.cost>0?Math.ceil(opts.cost/m.rpm*1000):null;m.net=m.mid-opts.cost;}}return out;}
/* ---------- the 20 indicators ---------- */
function calc(x,f,g,ctx){const today=ctx.today,meta=ctx.meta?.(x)||{},rows=ctx.rows;const sec=sectors(rows,today).get(x.s||'미분류');const vs=g.map(y=>y.v).filter(fin);const amts=g.map(y=>ctx.amount(y)).filter(fin);const am=f.amt;const it={};const put=(id,v,kind,note,kw)=>{const w=W[id-1][2];it[id]={id,name:W[id-1][1],wt:w,kw:v==null?0:(kw??w),v,pts:v==null?0:v*(kw??w),kind:v==null?null:kind,note};};
 /* 1 */ if(fin(meta.steadyFloor))put(1,clip(meta.steadyFloor/3e6),'measured','최근 3개월 최저 정산 '+nf.format(Math.round(meta.steadyFloor))+'원');else if(f.mon!=null)put(1,clip(f.mon/3e6),'assumed','시나리오 월 '+nf.format(Math.round(f.mon))+'원(정산 아님)');else put(1,null,null,'채널 표본 3편 미만');
 /* 2 */ {const wk=fin(meta.work)?{m:meta.work,k:'measured',src:'입력 작업시간'}:(()=>{const e=EASE.get(x.id)||(EASECH.get(x.chId)||EASECH.get(x.ch));return e&&fin(e.edit_min_est)?{m:e.edit_min_est,k:'assumed',src:'공개 영상 관찰 추정 '+e.edit_min_est+'분'}:null;})();const cost=fin(meta.cost)?meta.cost:opts.cost;if(wk&&fin(am)&&wk.m>0){const h=(am-cost)/(wk.m/60);f.hourly=h;put(2,h<=0?0:L(h,1e4,3e5),wk.k,'시간당 '+nf.format(Math.round(h))+'원 · '+wk.src);}else put(2,null,null,'작업시간 미확인');}
 /* 3 */ {const e=EASE.get(x.id),ec=e||(EASECH.get(x.chId)||EASECH.get(x.ch));if(ec){const vals=Object.values(ec.items||{}).map(o=>o?.v);const known=vals.filter(v=>v===0||v===1||v===2);if(known.length===10)put(3,known.reduce((a,b)=>a+b,0)/20,'assumed',(e?'이 영상':'같은 채널 대표 영상')+' 관찰 10항목 '+known.reduce((a,b)=>a+b,0)+'/20(파일럿 아님)');else put(3,null,null,'관찰 '+known.length+'/10항목만 평가');}else put(3,null,null,'제작 관찰 기록 없음');}
 /* 4 */ {const n=amts.length;if(n>=10){const r=t=>amts.filter(a=>a>=t).length/n;const s=[...amts].sort((a,b)=>b-a).slice(1);f.rep10=r(1e5);f.rep50=r(5e5);f.rep100=r(1e6);f.rep10x=s.filter(a=>a>=1e5).length/s.length;put(4,f.rep10,'reference','10만원+ '+Math.round(f.rep10*100)+'% · 50만+ '+Math.round(f.rep50*100)+'% · 100만+ '+Math.round(f.rep100*100)+'% · 최고작 제외 '+Math.round(f.rep10x*100)+'% ('+n+'편, 인기 위주 표본·연속 아님)');}else put(4,null,null,'표본 '+n+'편(10편 미만)');}
 /* 5 */ {const p=prodFor(x);if(p&&p.stage!=null)put(5,p.stage,'reference','분야 '+p.field+' 증거 단계 '+p.stage);else put(5,null,null,p?'분야 '+p.field+' 미조사':'분야 매핑 없음');}
 /* 6 */ {let proj=null;if(fin(f.subs)&&f.age>0){const rate=f.subs/f.age;proj=f.subs>=1000?'구독 1천 도달(조회 1천만/90일 조건은 미확인)':rate>0?'구독 1천까지 약 '+Math.ceil((1000-f.subs)/rate)+'일 전망':null;}f.yppProj=proj;put(6,null,null,'수익화 승인일 공개 자료 없음'+(proj?' · 전망: '+proj:''));}
 /* 7 */ put(7,fin(am)?L(am,1e5,1e7):null,'assumed',fin(am)?'편당 중간 추정 '+nf.format(Math.round(am))+'원':'추정 불가');
 /* 8 */ put(8,f.xm!=null?L(f.xm,1,1000):null,'measured',f.xm!=null?'X '+(Math.round(f.xm*100)/100)+'배':'구독자 미확인');
 /* 9 */ {const fs=meta.age;const d7=meta.d7;if(fin(fs)&&fin(d7))put(9,clip(1-fs/365)*clip(d7/1e5),'measured','포맷 시작 '+fs+'일 · D7 '+nf.format(d7));else{const ref=f.age!=null&&f.post>0?(f.age<=365?'채널 개설 '+f.age+'일 · 누적 일평균 '+nf.format(Math.round(x.v/Math.max(f.post,1)))+'회(참고)':'개설 1년 초과'):'개설일 미확인';put(9,null,null,'D7 미확인 · '+ref);}}
 /* 10 */ {if(fin(am)&&f.vids!=null){const v=L(am,1e5,1e7)/Math.sqrt(Math.max(f.vids,1));put(10,clip(v),'assumed','수익 정규화÷√영상 '+nf.format(f.vids)+'개');}else put(10,null,null,'공개 영상 수 미확인');f.eff=vs.length?vs.reduce((a,b)=>a+b,0)/vs.length:null;}
 /* 11 */ {const vph=meta.vph;if(fin(vph)&&ctx.vphPct){const p=ctx.vphPct(x,vph);put(11,p,'measured','실제 VPH '+nf.format(Math.round(vph)));}else put(11,null,null,'관측 1회(누적÷경과일은 실제 VPH 아님)');}
 /* 12 */ put(12,f.outl!=null?L(f.outl,1,30):null,'reference',f.outl!=null?'중앙값 대비 ×'+(Math.round(f.outl*100)/100)+'(현재 누적, 동일 경과일 아님)':'비교 영상 없음');
 /* channel distribution */ const n=vs.length;if(n>=1){const s=[...vs].sort((a,b)=>b-a),sum=s.reduce((a,b)=>a+b,0);f.p25=qt(vs,.25);f.p75=qt(vs,.75);f.cmed=med(vs);f.cmean=sum/n;f.top1=s[0]/sum;f.top3=s.slice(0,3).reduce((a,b)=>a+b,0)/sum;f.outlMean=f.cmean>0?x.v/f.cmean:null;const others=g.filter(y=>y.id!==x.id).map(y=>y.v);const om=med(others);f.outRatio=om>0?[2,3,5,10].map(k=>[k,g.filter(y=>{const o=med(g.filter(z=>z.id!==y.id).map(z=>z.v));return o>0&&y.v/o>=k;}).length/g.length]):null;const dts=g.map(y=>day(y.d)).filter(fin).sort((a,b)=>a-b);if(dts.length>=3){const iv=dts.slice(1).map((d,i)=>(d-dts[i])/DAY);const mu=iv.reduce((a,b)=>a+b,0)/iv.length;f.intStd=Math.sqrt(iv.reduce((a,b)=>a+(b-mu)**2,0)/iv.length);f.intMean=mu;}}
 /* 13 */ put(13,n>=5&&f.cmed>0?clip(f.p25/f.cmed):null,'measured',n>=5?'P25÷중앙값 '+(f.cmed>0?(f.p25/f.cmed).toFixed(2):'-'):'채널 표본 5편 미만');
 /* 14 */ put(14,n>=4?clip(1-f.top1):null,'measured',n>=4?'최고작 '+Math.round(f.top1*100)+'%'+(f.top1>.35?'(집중 주의)':'')+' · TOP3 '+Math.round(f.top3*100)+'%':'표본 4편 미만');
 /* 15 */ put(15,sec?.kn??null,'reference',sec?.kn!=null?'K/n '+sec.K+'/'+sec.n+'(첫 성공 '+sec.firstSuccess+' 이후 개설, 중앙값 10만+)':'후발 독립 채널 '+(sec?.n??0)+'곳(5곳 미만)');
 /* 16 */ put(16,sec?.comp!=null?1-sec.comp:null,'reference',sec?.comp!=null?'경쟁 '+(sec.comp*100).toFixed(0)+'%(30일 업로드 '+sec.recent30+' · 90일 신규 '+sec.new90+' · 집중 '+Math.round((sec.conc||0)*100)+'%)':'분야 채널 5곳 미만');
 /* 17 */ {const m=market(x);const D=m&&sec?.D?.[m],R=m?rpmPct(m):null,C=sec?.comp!=null?1-sec.comp:null;const parts=[[.30,D],[.25,R],[.25,C],[.20,null]];const kw=parts.filter(p=>p[1]!=null).reduce((a,p)=>a+p[0],0)*2;const pts=parts.filter(p=>p[1]!=null).reduce((a,p)=>a+p[0]*p[1],0)*2;if(kw>0){it[17]={id:17,name:W[16][1],wt:2,kw,v:pts/kw,pts,kind:'reference',note:'시장 '+(m||'미상')+' · D '+(D!=null?D.toFixed(2):'?')+' R '+(R!=null?R.toFixed(2):'?')+' C '+(C!=null?C.toFixed(2):'?')+' E 미확인'};}else put(17,null,null,'시청국 추정 불가(영어 등) 또는 자료 없음');f.glob=kw>0?pts/kw:null;}
 /* 18 */ {const m=market(x);const P=m?pppPct(m):null;if(P!=null)it[18]={id:18,name:W[17][1],wt:2,kw:1,v:P,pts:P,kind:'reference',note:'시장 '+m+' 1인당 GDP(PPP) 백분위 '+P.toFixed(2)+' · 구매전환율 미확인'};else put(18,null,null,'시장·구매력 자료 없음');}
 /* 19 */ {const e=EASE.get(x.id)||(EASECH.get(x.chId)||EASECH.get(x.ch));const wm=fin(meta.work)?meta.work:e&&fin(e.edit_min_est)?e.edit_min_est:null;if(wm>0&&f.dur>0){put(19,L((f.dur/60)/wm,.02,1),fin(meta.work)?'measured':'assumed','완성 '+(f.dur/60).toFixed(1)+'분÷작업 '+wm+'분');}else put(19,null,null,'작업시간 또는 길이 미확인');}
 /* 20 */ put(20,f.post==null?null:f.post<=7?1:f.post<=30?.7:f.post<=90?.4:f.post<=365?.1:0,'measured',f.post==null?'게시일 미확인':'게시 '+f.post+'일 전');
 const items=W.map(([id])=>it[id]);const A=items.reduce((a,o)=>a+o.pts,0),Wk=items.reduce((a,o)=>a+o.kw,0);const Wm=items.filter(o=>o.kind==='measured').reduce((a,o)=>a+o.kw,0);const Wa=Wk-Wm;
 const tier=Wk>=80?'근거 충족 후보':Wk>=60?'추가 검증 후보':'잠정 탐색 후보';
 f.biz=it[5].v;f.comp=it[16].v;f.newg=f.age!=null&&f.age<=365&&f.post>0?x.v/Math.max(f.post,1):null;f.few=it[10].v;f.monA=it[1].v;f.aiEase=it[3].v;
 return{items,A,W:Wk,Wm,Wa,score:Wk?A/Wk*100:null,range:[A,A+100-Wk],tier,type:chanType(x),market:market(x),lang:lang(x)};}
/* ---------- loading ---------- */
async function j(u){try{const r=await fetch(u,{cache:'no-store'});return r.ok?await r.json():null;}catch{return null;}}
async function load(){const [a,p,e,c,s,k]=await Promise.all([j('air-country-rpm.json'),j('product-evidence.json'),j('ease-audit.json'),j('channel-type.json'),j('compare-sites.json'),j('earnings-cases.json')]);
 if(a){if(a.air_country?.rows)for(const r of a.air_country.rows)if(fin(r.usd_rpm))DB.air[r.iso]=r.usd_rpm;DB.airMeta={...DB.airMeta,...(a.air_country||{}),rows:undefined};DB.extra=a.extra_country||[];for(const r of a.extra_country||[])if(fin(r.usd_rpm)&&r.format==='shorts'&&/measured/i.test(r.metric||'')&&!/model/i.test(r.metric||''))DB.air[r.iso]=r.usd_rpm;for(const r of a.ppp?.rows||[])if(fin(r.value))DB.ppp[r.iso]=r.value;DB.pppMeta=a.ppp||null;DB.niche=a.air_niche?.rows||[];DB.nicheMeta=a.air_niche||null;}
 if(Array.isArray(p))PROD=p;if(Array.isArray(e))for(const r of e){if(!EASE.has(r.id))EASE.set(r.id,r);for(const ck of [r.chId,r.channel])if(ck&&!EASECH.has(ck))EASECH.set(ck,r);if(r.kind==='ad'&&r.channel&&!CTYPE_OVR[r.channel]&&!CTM.clear())CTYPE_OVR[r.channel]={type:'기업 공식 광고',basis:'영상 관찰: 광고 표기('+r.id+')'};}if(c&&typeof c==='object')CTYPE_OVR=c.overrides||c;CTM.clear();if(Array.isArray(s))SITES=s;if(Array.isArray(k))CASES=k;SEC=null;}
window.ShortsOpp={W,FORMULA,calc,models,chanType,EXCLUDE,CT,sectors,market,lang,load,setOpts,opts:()=>({...opts}),db:()=>DB,airKRW,CN,M3USD,M3GEO,sites:()=>SITES,prod:()=>PROD,ease:()=>[...EASE.values()],L,clip,qt};
})();
