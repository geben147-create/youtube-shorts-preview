(function(){
'use strict';
var LS='v16.layout';var L={};try{L=JSON.parse(localStorage.getItem(LS)||'{}')}catch(e){}
var save=function(){try{localStorage.setItem(LS,JSON.stringify(L))}catch(e){}};
var CATS=[['01','종합 분석','📊'],['02','수익 분석','💰'],['03','분야별','🗂'],['04','국가별','🌍'],['05','신생·급성장','🚀'],['06','검색·정렬','🔎'],['07','조사 기록','🧾'],['08','분석 도구','🧰']];
var MAP=[]; /* feature map rows: {id,name,orig,cat,kind} */
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function txt(e){return (e.textContent||'').replace(/\s+/g,' ').trim()}
function ready(cb){var n=0;var t=setInterval(function(){if(document.querySelector('#sw-hero .sw-v9 button')&&document.getElementById('sw-rail')&&document.querySelector('#sw-hero .sw-hgrid')){clearInterval(t);cb()}else if(++n>160){clearInterval(t);cb()}},500)}
ready(function(){
var H=document.getElementById('sw-hero'),shell=document.getElementById('sw-shell'),rail=document.getElementById('sw-rail');
if(!H||!shell||!rail)return;
document.body.classList.add('v16');
if(L.c1icon)document.body.classList.add('v16-c1-icon');
if(L.c2hidden)document.body.classList.add('v16-c2-hidden');
if(L.c2w)document.documentElement.style.setProperty('--v16c2',L.c2w+'px');
/* columns */
var c1=el('nav','');c1.id='v16-c1';
var brand=el('div','v16-brand');brand.innerHTML='<span>YOUTUBE SHORTS · V16</span>';c1.append(brand);
var c2=el('aside','');c2.id='v16-c2';
var head=el('div','v16-c2head');var ttl=el('b','','');var bC=el('button','','접기');var bH=el('button','','숨기기');head.append(ttl,bC,bH);c2.append(head);
var secs={};CATS.forEach(function(c){var s=el('section','v16-sec');s.dataset.cat=c[0];var h=el('h4','',c[0]+' '+c[1]);s.append(h);secs[c[0]]=s;c2.append(s)});
var common=el('section','v16-sec common');common.append(el('h4','','표시·보기 설정(공통)'));c2.append(common);
shell.insertBefore(c2,shell.firstChild);shell.insertBefore(c1,shell.firstChild);
var main=shell.querySelector('main');
/* record + move helper */
var seq=0;
function mv(node,cat,name,orig){if(!node)return;seq++;var id='F'+String(seq).padStart(3,'0');node.dataset.v16id=id;node.dataset.v16cat=cat;MAP.push({id:id,name:name,orig:orig,cat:cat});(secs[cat]||common).append(node)}
/* classify hero children */
var kids=[].slice.call(H.children);
kids.forEach(function(e,i){var t=txt(e),c=e.className||'';var o='#sw-hero 자식 '+i;
 if(e.classList.contains('sw-viewbar'))return mv(e,'common','보기 방식(썸네일+설명 등)',o);
 if(e.classList.contains('sw-bigrow'))return mv(e,'01','TOP 추천 큰 버튼(종합·지금 제작·신생·잠정·고수익·저구독·AI·반복·조건직접검색·분야 10종 비교)',o);
 if(/^V8-2 분야/.test(t))return mv(e,'03','V8-2 분야 10종 목록',o);
 if(e.classList.contains('sw-v9'))return mv(e,'04','해외 신생 고수익(V9) 국가 버튼',o);
 if(e.classList.contains('sw-v8'))return mv(e,'07','V8 신규 1,000 목록(1A·2A·2B·2C)',o);
 if(e.classList.contains('sw-hq-t'))return mv(e,'06','빠른 조건 제목',o);
 if(/^구독자 이하/.test(t))return mv(e,'05','빠른 조건: 구독자 이하',o);
 if(/^X배수 이상/.test(t))return mv(e,'05','빠른 조건: X배수 이상',o);
 if(/^개설 일 이내/.test(t))return mv(e,'05','빠른 조건: 개설 N일 이내',o);
 if(/^영상 수익 이상/.test(t))return mv(e,'02','빠른 조건: 영상 수익 이상',o);
 if(/^채널 월수익/.test(t))return mv(e,'02','빠른 조건: 채널 월수익 시나리오',o);
 if(e.tagName==='H3'&&/범위 검색/.test(t))return mv(e,'06','범위 검색 안내(양끝 포함·0은 실제 0·미확인 제외)',o);
 if(e.classList.contains('sw-rf'))return mv(e,'06','범위 검색 18개 항목(구독자·X배수·개설경과·추정수익·조회수·아웃라이어·중앙값·월수익·좋아요·댓글·길이·영상수·월업로드·게시경과·A점수·W·환산·시간당이익)',o);
 if(/^검색·표본/.test(t))return mv(e,'06','검색·표본(전체/최신4편·제작유형·채널당 1편·조건 지우기·조건 링크 복사)',o);
 if(e.classList.contains('sw-m13'))return mv(e,'06','순위 메뉴 13개(종합~최신)',o);
 if(e.classList.contains('sw-arrows'))return mv(e,'06','정렬 화살표 ↑↓ 세트',o);
 if(e.classList.contains('sw-sortbar'))return mv(e,'06','정렬 선택·오름/내림차순·열 수·재생 방식·동시 재생',o);
});
/* siblings of hero in gallery */
var gal=H.parentElement;
[].slice.call(gal.children).forEach(function(e,i){var o='#sw-gallery 자식 '+i+' ('+e.tagName+(e.id?'#'+e.id:'')+')';
 if(e.id==='sw-bar')mv(e,'06','기존 상단 바(sw-bar)',o);
 else if(e.id==='filters')mv(e,'06','기존 필터 폼(분야·시청국·날짜 등)',o);
 else if(e.classList&&e.classList.contains('sw-legacy'))mv(e,'06','기존 레거시 필터(sw-legacy)',o);
 else if(e.id==='sw-manual-samples')mv(e,'08','수동 표본 패널',o);
 else if(e.id==='sw-compare-panel')mv(e,'08','비교 패널',o);
});
/* original rail inside col2 (all menus preserved) */
var rd=el('details','');rd.open=false;var rs=el('summary','','원본 왼쪽 메뉴 전체(보관함·V2·테마·V9·GitHub 포함)');rd.append(rs);rd.append(rail);seq++;MAP.push({id:'F'+String(seq).padStart(3,'0'),name:'원본 왼쪽 메뉴(#sw-rail) 전체',orig:'#sw-shell > aside',cat:'07'});rd.dataset.v16id='F'+String(seq).padStart(3,'0');secs['07'].append(rd);
/* rail link shortcuts */
var links=[].slice.call(rail.querySelectorAll('nav a'));
function shortcut(cat,re){links.forEach(function(a){if(re.test(a.textContent+' '+a.getAttribute('href'))){var b=el('a','v16-link',txt(a));b.href=a.getAttribute('href');b.addEventListener('click',function(ev){ev.preventDefault();a.click()});secs[cat].append(b);seq++;MAP.push({id:'F'+String(seq).padStart(3,'0'),name:'바로가기: '+txt(a),orig:'#sw-rail nav a '+a.getAttribute('href'),cat:cat})}})}
shortcut('01',/전체 쇼츠 바둑판|내 보관함/);shortcut('02',/수익 재현|광고수익|문턱/);shortcut('03',/테마|투자·역사|POV/);shortcut('05',/신생 한국/);shortcut('07',/GitHub/);shortcut('08',/수익 재현|테마 비교|광고수익/);
/* country filter (04) */
var cs=el('div','v16-country');var cH=secs['04'];var v9b=[].slice.call(document.querySelectorAll('#v16-c2 .sw-v9 button'));
['독일','이탈리아','일본','사우디','두바이'].forEach(function(n){var b=el('button','',n);var o=v9b.filter(function(x){return txt(x).indexOf(n)===0})[0];if(o){b.title=txt(o);b.textContent=n+' · '+(txt(o).split('·').slice(1).join('·').trim());b.addEventListener('click',function(){o.click()})}else{b.disabled=true;b.title='아직 수집·반영된 데이터 없음(수집 중)'}cs.append(b)});
cH.insertBefore(cs,cH.children[1]);seq++;MAP.push({id:'F'+String(seq).padStart(3,'0'),name:'국가 필터(신규): 독일·이탈리아·일본·사우디·두바이 → V9 국가 버튼 연결',orig:'신규',cat:'04'});
/* country sort proxy */
var sortSel=document.querySelector('#v16-c2 .sw-sortbar select');var dirB=[].slice.call(document.querySelectorAll('#v16-c2 .sw-sortbar button'));
if(sortSel){var box=el('div','v16-quick');box.append(el('div','v16-note','국가를 고른 뒤 정렬(원본 정렬 선택기와 연동):'));var ms=el('select');[].slice.call(sortSel.options).forEach(function(o){ms.add(new Option(o.text,o.value))});ms.value=sortSel.value;ms.addEventListener('change',function(){sortSel.value=ms.value;sortSel.dispatchEvent(new Event('change',{bubbles:true}))});sortSel.addEventListener('change',function(){ms.value=sortSel.value});box.append(ms);dirB.forEach(function(b){var x=el('button','',txt(b));x.addEventListener('click',function(){b.click()});box.append(x)});cH.append(box);seq++;MAP.push({id:'F'+String(seq).padStart(3,'0'),name:'국가별 정렬 바로가기(원본 정렬 선택기·방향 연동)',orig:'신규(원본 sw-sortbar 프록시)',cat:'04'})}
/* recommendation lists (01) */
var rec=el('div','v16-quick');secs['01'].append(el('h4','','추천 목록 10종(기존 계산 연결)'),rec);
var bigs=[].slice.call(document.querySelectorAll('#v16-c2 .sw-big'));var m13=[].slice.call(document.querySelectorAll('#v16-c2 .sw-m13 button'));
function findBtn(list,re){return list.filter(function(b){return re.test(txt(b))})[0]}
var RECS=[['종합 사업 추천 TOP100',findBtn(bigs,/종합 제작·수익 기회/),'기존 TOP30(점수 하한 순). TOP100 개수 확장은 미구현(partial)',1],['지금 제작 TOP20',findBtn(bigs,/지금 바로 제작할/),'기존 TOP20 그대로',0],['신생 고수익 TOP100',findBtn(bigs,/신생·저구독/),'기존 신생·저구독 TOP100',0],['지속 월수익 TOP100',findBtn(m13,/지속 월수익/),'기존 순위 메뉴 2(전체 목록 정렬, TOP100 컷 아님)',1],['편당 수익 TOP100',findBtn(bigs,/전체 고수익/),'기존 전체 고수익 TOP30(partial)',1],['AI 제작 가능 TOP100',findBtn(bigs,/최근 AI 제작/),'기존 AI 제작 TOP30 + 순위 메뉴 3(partial)',1],['급성장 TOP100',findBtn(m13,/신생 급성장/),'기존 순위 메뉴 7',1],['구독자 대비 조회수 TOP100',findBtn(m13,/저구독 고조회/),'기존 순위 메뉴 6',1],['아웃라이어 TOP100',findBtn(m13,/아웃라이어/),'기존 순위 메뉴 9',1],['사업 확장 가능 TOP100',findBtn(m13,/사업 전환|글로벌 진출/),'기존 순위 메뉴 12(사업 전환)/11(글로벌 진출)',1]];
RECS.forEach(function(r){var b=el('button',r[3]?'partial':'',r[0]+(r[3]?' (기존 기준)':''));b.title=r[2];if(!r[1]){b.disabled=true;b.title='연결할 기존 계산 없음 — provisional'}else b.addEventListener('click',function(){r[1].click()});rec.append(b);seq++;MAP.push({id:'F'+String(seq).padStart(3,'0'),name:'추천 목록: '+r[0],orig:r[1]?'기존 버튼: '+txt(r[1]).slice(0,40):'없음',cat:'01',status:r[1]?(r[3]?'partial':'mapped'):'provisional'})});
secs['01'].append(el('div','v16-note','엄격 근거 충족(TOP30A·지금 제작 TOP20)과 잠정 후보 TOP100(근거 충족률 60% 미만)은 원본 버튼이 별도로 분리합니다. 점수·가중치·등급 공식은 변경하지 않았습니다.'));
/* top bar */
var top=el('div','');top.id='v16-top';var qWrap=el('div','v16-q');var qIn=[].slice.call(document.querySelectorAll('input')).filter(function(i){return /제목·채널·분야 검색/.test(i.placeholder||'')})[0];
if(qIn){qWrap.append(qIn);seq++;MAP.push({id:'F'+String(seq).padStart(3,'0'),name:'통합 검색 입력(제목·채널·분야)',orig:'#sw-hero 검색·표본',cat:'top'})}
var chipSort=el('span','chip'),chipFilter=el('span','v16-filters'),chipCount=el('span','chip'),colSel=[].slice.call(document.querySelectorAll('#v16-c2 select')).filter(function(s){return /자동 열/.test(s.options[0]&&s.options[0].text)})[0];
top.append(qWrap,chipSort,chipFilter,chipCount);if(colSel){var cw=el('span','chip','열 수 ');cw.append(colSel);top.append(cw);seq++;MAP.push({id:'F'+String(seq).padStart(3,'0'),name:'카드 열 수 선택',orig:'sw-sortbar',cat:'top'})}
main.insertBefore(top,main.firstChild);
function active(list){return list.filter(function(b){return b.classList.contains('on')||b.classList.contains('active')||b.classList.contains('sel')||b.getAttribute('aria-pressed')==='true'||b.classList.contains('is-on')})}
function refresh(){
 var a=active(m13);var prim=a.length?txt(a[0]):(sortSel?sortSel.options[sortSel.selectedIndex].text:'기본');
 var sec=sortSel&&a.length?sortSel.options[sortSel.selectedIndex].text:'없음';
 var d=active(dirB);var dir=d.length?txt(d[0]):'내림차순 ↓';
 chipSort.innerHTML='정렬 <b>주: '+prim+'</b> · 보조: '+sec+' · '+dir;
 chipFilter.textContent='';var f=[];[].slice.call(document.querySelectorAll('#v16-c2 .sw-rf-f')).forEach(function(r){var inp=r.querySelectorAll('input');var lo=inp[0]&&inp[0].value,hi=inp[1]&&inp[1].value;if(lo||hi){f.push((txt(r.querySelector('label'))||'').slice(0,18)+' '+(lo||'')+'~'+(hi||''))}});
 [].slice.call(document.querySelectorAll('#v16-c2 .sw-hq button')).forEach(function(b){if(active([b]).length&&!b.closest('.sw-m13')&&!b.closest('.sw-viewbar')&&!b.closest('.sw-arrows')&&!b.closest('.sw-sortbar'))f.push(txt(b).slice(0,22))});
 if(qIn&&qIn.value)f.push('검색: '+qIn.value);
 f.slice(0,8).forEach(function(s){chipFilter.append(el('span','chip',s))});if(!f.length)chipFilter.append(el('span','chip','적용 필터 없음'));
 var st=document.getElementById('status');var tt=H.querySelector('.sw-hgrid');var ht=tt&&tt.previousElementSibling;chipCount.innerHTML='결과 <b>'+(st?txt(st):'')+'</b>'+(ht&&/TOP|조건/.test(txt(ht))?' · '+txt(ht).slice(0,40):'');
}
var tm;var obs=new MutationObserver(function(){clearTimeout(tm);tm=setTimeout(refresh,250)});obs.observe(shell,{subtree:true,childList:true,attributes:true,attributeFilter:['class','aria-pressed'],characterData:true});['input','change','click'].forEach(function(ev){document.addEventListener(ev,function(){clearTimeout(tm);tm=setTimeout(refresh,350)},true)});
/* categories */
var cur=L.cat||'01';
function select(k){cur=k;L.cat=k;save();[].slice.call(c1.querySelectorAll('.v16-cat')).forEach(function(b){b.classList.toggle('on',b.dataset.k===k)});Object.keys(secs).forEach(function(x){secs[x].classList.toggle('on',x===k)});var c=CATS.filter(function(c){return c[0]===k})[0];ttl.textContent=c[0]+' '+c[1];if(L.c2hidden&&0){}}
CATS.forEach(function(c){var b=el('button','v16-cat');b.dataset.k=c[0];b.title=c[0]+' '+c[1];b.innerHTML='<span class="n">'+c[0]+'</span><span class="t">'+c[1]+'</span>';b.addEventListener('click',function(){select(c[0]);if(document.body.classList.contains('v16-c2-hidden')){document.body.classList.remove('v16-c2-hidden');L.c2hidden=0;save();place()}});c1.append(b)});
var tools=el('div','v16c1tools v16-c1tools');var bi=el('button','','아이콘/글씨');bi.title='1단 메뉴 아이콘 모드';bi.addEventListener('click',function(){document.body.classList.toggle('v16-c1-icon');L.c1icon=document.body.classList.contains('v16-c1-icon')?1:0;save();place()});var bs=el('button','','2단 열기/숨김');bs.addEventListener('click',function(){document.body.classList.toggle('v16-c2-hidden');L.c2hidden=document.body.classList.contains('v16-c2-hidden')?1:0;save();place()});tools.append(bi,bs);c1.append(tools);
bC.addEventListener('click',function(){var folded=c2.classList.toggle('v16-fold');[].slice.call(c2.children).forEach(function(x){if(x!==head)x.style.display=folded?'none':''});bC.textContent=folded?'펼치기':'접기'});
bH.addEventListener('click',function(){document.body.classList.add('v16-c2-hidden');L.c2hidden=1;save();place()});
/* grip drag */
var grip=el('div','');grip.id='v16-grip';document.body.append(grip);
function place(){var w1=document.body.classList.contains('v16-c1-icon')?52:156;var w2=document.body.classList.contains('v16-c2-hidden')?0:(L.c2w||340);grip.style.left=(w1+w2-3)+'px';grip.style.display=w2?'block':'none';document.documentElement.style.setProperty('--v16c1',w1+'px')}
grip.addEventListener('mousedown',function(e){e.preventDefault();var mv2=function(ev){var w1=document.body.classList.contains('v16-c1-icon')?52:156;var w=Math.max(220,Math.min(640,ev.clientX-w1));L.c2w=w;document.documentElement.style.setProperty('--v16c2',w+'px');place()};var up=function(){document.removeEventListener('mousemove',mv2);document.removeEventListener('mouseup',up);save()};document.addEventListener('mousemove',mv2);document.addEventListener('mouseup',up)});
select(cur);place();refresh();
window.V16={map:MAP,select:select,refresh:refresh,secs:secs};
});
})();