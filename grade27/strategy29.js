// 2027 reference data. Access is controlled by staff27 in Firestore rules.
let catalog29=null, refStatus29='연결 대기', revision29=0;
const digest29='387d2285575dadfe7a0f68be663a526da9a35e1bc00cd8bb9301b2a4d5a21a46';
async function unpack29(payload){
 if(typeof payload!=='string'||payload.length!==199032)throw Error('파일 크기 확인');
 let hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(payload));
 if([...new Uint8Array(hash)].map(n=>n.toString(16).padStart(2,'0')).join('')!==digest29)throw Error('교내 자료 버전 확인');
 const bytes=Uint8Array.from(atob(payload),c=>c.charCodeAt(0));
 const data=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).json();
 let cohort=parse28(JSON.stringify(data.cases));
 if(data.rows.length!==12300||!data.rows.every(x=>x.length===8&&x[7]>=1&&x[7]<=9))throw Error('입결 자료 확인');
 return {cohort,rows:data.rows,links:data.links}
}
function notify29(status){
 refStatus29=status;
 if($('sync29'))$('sync29').textContent=status;
 window.dispatchEvent(new Event('office-reference'));
}
function watch29(){
 const k=room,uid=auth27.currentUser?.uid;
 if(!uid||!['00',...rooms].includes(k))return;
 const clear=msg=>{revision29++;catalog29=cohort28=null;notify29(msg)};
 clear('교내 자료 연결 중');
 const stop=ref27('cohort',k).onSnapshot({includeMetadataChanges:true},async d=>{
  if(d.metadata.hasPendingWrites||d.metadata.fromCache)return;
  if(!d.exists){clear('교내 자료 등록 대기');return}
  let n=++revision29;
  try{
   let data=await unpack29(d.data().payload);
   if(n!==revision29||room!==k||auth27.currentUser?.uid!==uid)return;
   catalog29=data;cohort28=data.cohort;notify29('선배 74명 · 전국 176개교 연결')
  }catch{if(n===revision29)clear('자료 검증 실패')}
 },()=>clear('교내 자료 권한 확인 필요'));
 watch.push(()=>{stop();revision29++;catalog29=cohort28=null})
}
function manage29(){
 openDlg('진학 참고 자료','<p>'+esc(refStatus29)+'</p><p>선배 74명의 129건과 전국 3개년 입결을 등록 교사에게 제공합니다. 이름과 원문은 포함하지 않습니다.</p>'+(room==='00'&&!catalog29?'<label>학년부장 최초 등록 · Hyoam_Reference_2027.h27<input id="pack29" type="file" accept=".h27"></label><p id="check29"></p><button class="primary" disabled id="publish29">등록 교사 전용 자료 게시</button>':''));
 if(!$('pack29'))return;
 let payload='';
 $('pack29').onchange=async e=>{
  const f=e.target.files[0];payload='';$('publish29').disabled=true;
  try{if(!f||f.size>201000)throw Error();const body=(await f.text()).trim();await unpack29(body);payload=body;
   $('check29').textContent='검증 완료 · 부장 및 담임 10개 반에 최초 1회 등록합니다.';$('publish29').disabled=false
  }catch{if($('check29'))$('check29').textContent='지정된 교내 자료 파일을 확인하세요.'}
 };
 $('publish29').onclick=async()=>{
  if(room!=='00'||!loaded||!payload||catalog29)return;
  $('publish29').disabled=true;
  try{
   const group=store27.batch();
   for(const key of ['00',...rooms])group.set(ref27('cohort',key),{season:2027,payload});
   await group.commit();
   if($('check29'))$('check29').textContent='게시 완료 · 교사 로그인 시 자동 연결됩니다.'
  }catch{if($('check29'))$('check29').textContent='등록되지 않았습니다. 권한과 기존 문서를 확인하세요.'}
 }
}

const tracks29=[
 ['수리·정보',/수학|통계|데이터|정보|컴퓨터|인공지능|소프트웨어|AI|디지털/],
 ['공학·물리',/공학|건축|물리|전자|반도체|기계|에너지|로봇|전기/],
 ['생명·보건',/생명|화학|바이오|의약|간호|보건|재활|식품|의예|제약|치위생/],
 ['사회·경제',/경제|사회|경영|행정|법학|무역|금융|정치|회계|미디어|언론|국제/],
 ['언어·인문',/언어|문학|영어|국어|사학|역사|철학|인문|문화|교육|심리/],
 ['예체능',/음악|스포츠|체육|예술|디자인|미술|공연|영상/]
];
function normalize29(x){return x.replace(/대학교/g,'대').replace(/\(.*?\)|\s/g,'').replace('국립','')}
function plan29(r,scale,rows,filter,avoid,source=catalog29,peers=match28(r,scale)){
 if(!source||r.hold||r.flags.some(x=>x.includes('등급제 선택 오류')))return [];
 const match=tracks29[filter.field][1],keywords=filter.words.trim().split(/[,，]/).map(x=>x.trim().toLowerCase()).filter(Boolean);
 const reviewed=rows.filter(x=>x.done&&x.level),strong=reviewed.filter(x=>x.level>=4).length;
 const evidence=vector28(r),prefer=reviewed.length>=5?strong>=reviewed.length/2:r.auto.ok&&evidence.slice(0,3).reduce((a,b)=>a+b,0)>=95;
 const list=[];
 for(let i=0;i<source.rows.length;i++){
  const row=source.rows[i],[area,u,d,type,title,,,cut]=row,school=normalize29(u);
  if(avoid.has(i)||filter.region&&area!==filter.region||filter.route&&type!==filter.route)continue;
  if(keywords.length?!keywords.some(w=>d.toLowerCase().includes(w)):!match.test(d))continue;
  if(/농어촌|기회|특성화|저소득|장애|특수교육|유공|보훈|고른|사회배려|사회통합|만학|재직|다문화|한부모|특기자|취업|군사|정원외|위탁|탈북|다자녀|성인|군위탁|여대|여자대|사관학교|과학기술원|카이스트|유니스트|지스트|디지스트/.test(u+title))continue;
  if(!filter.local&&/지역인재|지역학생|지역우수/.test(title))continue;
  if(!filter.recommend&&/추천|지역균형/.test(title))continue;
  const support=peers.flatMap(x=>x.a).filter(a=>normalize29(a[0])===school);
  const depths=row.slice(5).filter(Number.isFinite).length;
  const sentences=[...r.se,...(r.activities||[])].filter(x=>match.test(x.text)).length;
  const aligned=match.test(d)&&sentences>0, same=support.some(a=>a[2]==='학생부'+type);
  let score=(same?5:support.length?3:0)+(aligned?2:0)+depths+(prefer&&type==='종합'?2:0);
  if(scale===9&&r.g>=1&&r.g<=9)score-=Math.min(5,Math.abs(cut-r.g)*1.8);
  list.push({i,row,school,score,support:support.length,same,aligned,depths,cut})
 }
 list.sort((a,b)=>a.cut-b.cut||a.i-b.i);
 const chosen=[],used=new Set();
 for(let j=0;j<6;j++){
  let group=Math.floor(j/2),type=filter.route||(j%2===Number(prefer)?'교과':'종합');
  let best=null,rank=-Infinity;
  list.forEach((c,k)=>{
   if(used.has(c.school))return;
   const band=Math.min(2,Math.floor(3*k/list.length)),v=c.score+(c.row[3]===type?4:0)-Math.abs(band-group)*12-Math.abs((k+.5)/list.length-(group+.5)/3);
   if(v>rank){rank=v;best={...c,band}}
  });
  if(best){used.add(best.school);chosen.push(best)}
 }
 return chosen;
}
function dashboard29({ui,q,r,rows,scale,rubric,terms,grade,dialog}){
 const h=esc, v=vector28(r), topics=v.slice(6),primary=topics.indexOf(Math.max(...topics));
 const filter={field:primary,words:'',route:'',region:'',local:false,recommend:false};
 const avoid=new Set(),checks=new Map();
 let data=[],activeTerm=terms.findLastIndex(x=>x.length),tab=0;
 q('board29').innerHTML=`<div class="summary29">
 <div><small>3학년 1학기까지 · ${scale}등급제</small><strong>${h(grade)}</strong><small>학점 가중 내신</small></div>
 <div><small>교과 · 창체 및 행동</small><strong>${r.se.length} <i>/</i> ${r.activities?.length||0}</strong><small>추출 문단</small></div>
 <div><small>교사 검토 현황</small><strong id="total29"></strong><small>31개 지표 중 확인</small></div>
 <div><small>비교 가능한 선배</small><strong id="peerCount29"></strong><small id="cloud29"></small></div></div>
 <nav id="tabs29">${['분석 요약','수시 6장','근거·AI 평가·PDF'].map((n,i)=>'<button id="tab29'+i+'">'+n+'</button>').join('')}</nav>
 <div id="summary29" class="grid">
 <article><h3>학기별 내신</h3><small>학기를 선택하면 반영 과목을 볼 수 있습니다.</small><div id="trend29"></div><div id="detail29"></div></article>
 <article><h3>활동 근거 탐색</h3><small>표현이 등장하는 문단의 비율 · 중복 가능</small><div id="bars29"></div><div id="evidence29"></div></article>
 <article><h3>교사 확인 역량</h3><div id="skills29"></div><small>채택된 지표 평균 · 미확인 항목 제외</small></article>
 <article><h3>관심 주제</h3><p>주제를 선택해 해당 분야의 수시 후보를 확인하세요.</p><div id="topic29"></div></article></div>
 <div id="six29" hidden>
 <h2>2028 수시 상담 초안</h2>
 <p>과거 입결의 분포를 나눠 지원 후보를 탐색합니다. 모집단위와 전형명은 2026 기준입니다. 지원 전 해당 연도 모집요강을 확인하세요.</p>
 <div class="filters29"><select aria-label="관심 분야" id="field29">${tracks29.map(([n],i)=>'<option value="'+i+'">'+n+'</option>').join('')}</select>
 <input id="words29" placeholder="학과 직접 지정 · 예) 통계, 데이터" aria-label="학과 검색">
 <select id="region29" aria-label="지역"></select><select id="route29" aria-label="유형"><option value="">교과 + 종합</option><option>교과</option><option>종합</option></select></div>
 <label><input type="checkbox" id="local29"> 지역인재 검토 포함</label>　<label><input type="checkbox" id="recommend29"> 학교추천·지역균형 검토 포함</label>
 <button class="on" id="plan29">후보 다시 찾기</button><button id="export29">상담표 저장</button>
 <div class="notice29" id="notice29"></div><div class="grid" id="results29"></div>
 <details><summary>자료와 추천 기준</summary><p>효암고 진학 도우미 수시 입결 중 2026 내신 70% 컷이 공개된 교과·종합 12,300개 조합과 이전 두 해의 동일 명칭 자료입니다. 동일 키의 중복은 첫 수치를 사용합니다. 과거 70% 컷 숫자 순서로 세 구간을 만들고 각 두 곳을 탐색합니다. 같은 대학 중복은 피하며 부족하면 다른 구간을 사용합니다.</p>
 <p>세특·창체 주제, 교사가 채택한 지표와 탐구 표현, 유사 선배의 동일 대학·전형유형 사례, 입결 연속성을 반영합니다. 9등급제만 단순 내신 거리도 보조로 봅니다. 교과 반영법과 모집단위별 차이가 있어 합격 확률이나 안전 지원으로 해석할 수 없습니다.</p>
 <p>학과 검색어가 있으면 분야보다 우선합니다. 여자대학·일부 특별전형 등은 보수적으로 제외합니다. 지역·추천 전형의 표시 선택은 자격 검증이 아닙니다. 선배 연계는 대학 또는 전형유형 단위입니다.</p></details></div>`;
 function switchTo(i){
  tab=i;[0,1,2].forEach(k=>{q('tab29'+k).className=k===i?'on':''});
  q('summary29').hidden=i!==0;q('six29').hidden=i!==1;q('work29').hidden=i!==2;
  q('bottom29').hidden=i!==2;
  if(i===1)render()
 }
 [0,1,2].forEach(i=>q('tab29'+i).onclick=()=>switchTo(i));
 function trend(){
  const values=terms.map(a=>a.length?Number(avg(a)):null);
  let dots=values.map((n,i)=>n==null?null:[28+i*77,15+(n-1)/(scale-1)*104]);
  q('trend29').innerHTML=`<svg viewBox="0 0 365 146" width="100%" aria-label="학기별 내신, 위가 1등급">${[15,67,119].map(y=>'<path d="M12 '+y+'H350" stroke="#dfe7f3" stroke-dasharray="4 4"/>').join('')}${dots.map((a,i)=>a?`${dots[i-1]?'<path d="M'+dots[i-1].join(' ')+' L'+a.join(' ')+'" stroke="#216bf1" stroke-width="3" fill="none"/>':''}<circle cx="${a[0]}" cy="${a[1]}" r="${i===activeTerm?7:5}" fill="${i===activeTerm?'#ff8c41':'#2467dd'}"/>`:'').join('')}</svg><div class="terms29">${values.map((n,i)=>'<button data-k="'+i+'" class="'+(i===activeTerm?'on':'')+'">'+(Math.floor(i/2)+1)+'-'+(1+i%2)+'<br><b>'+(n??'—')+'</b></button>').join('')}</div>`;
  q('trend29').querySelectorAll('button').forEach(b=>b.onclick=()=>{activeTerm=+b.dataset.k;trend()});
  q('detail29').textContent=terms[activeTerm]?.map(c=>c.subject+' '+c.rank+'등급').join(' · ')||'반영 자료 없음'
 }
 function bars(id,labels,vals,click){
  q(id).innerHTML=labels.map((t,i)=>`<button class="bar29"><span>${t}</span><i><u style="width:${vals[i]}%"></u></i><b>${vals[i]}%</b></button>`).join('');
  q(id).querySelectorAll('button').forEach((b,i)=>b.onclick=()=>click(i))
 }
 bars('bars29',signals28.map(x=>x[0]),v.slice(0,6),i=>{
  let a=[...r.se,...(r.activities||[])].filter(x=>x.text.length>=20&&signals28[i][1].test(x.text.replace(/\s/g,'')));
  q('evidence29').innerHTML='<b>'+signals28[i][0]+' · '+a.length+'개 문단</b>'+a.map(x=>'<p>'+h(x.year+'학년 '+x.subject+' · p.'+x.page)+'<br>'+h(x.text)+'</p>').join('')
 });
 bars('topic29',tracks29.map(x=>x[0]),topics,i=>{q('field29').value=i;q('words29').value='';avoid.clear();switchTo(1)});
 function update(){
  q('total29').textContent=rows.filter(x=>x.done).length+' / 31';
  q('peerCount29').textContent=cohort28?match28(r,scale).length+'명':'—';
  q('cloud29').textContent=catalog29?'교내 자료 연결':cohort28?'선배 파일만 연결':refStatus29;
  q('skills29').innerHTML=['학업','진로','공동체'].map((n,k)=>{
   let a=rows.filter((x,i)=>x.done&&x.level&&rubric[i].g===k);
   return '<button class="skill29">'+n+'역량 · '+a.length+'개 <b>'+(a.length?(a.reduce((s,x)=>s+x.level,0)/a.length).toFixed(2)+' / 5':'검토 대기')+'</b></button>'
  }).join('');
  q('skills29').querySelectorAll('button').forEach((b,k)=>b.onclick=()=>{switchTo(2);let d=q('review').children[rubric.findIndex(v=>v.g===k)];if(d){d.open=true;d.scrollIntoView({block:'center'})}});
  if(tab===1)render()
 }
 function render(prior=null){
  const reg=q('region29');if(reg.options.length<2)reg.innerHTML='<option value="">전국</option>'+[...new Set((catalog29?.rows||[]).map(x=>x[0]))].sort().map(s=>'<option>'+h(s)+'</option>').join('');
  Object.assign(filter,{field:+q('field29').value,words:q('words29').value,region:reg.value,route:q('route29').value,local:q('local29').checked,recommend:q('recommend29').checked});
  data=plan29(r,scale,rows,filter,avoid);
  if(prior){let keep=prior.filter(c=>!avoid.has(c.i)),next=data.find(c=>!keep.some(k=>k.school===c.school));data=prior.map(c=>avoid.has(c.i)?next:c).filter(Boolean)}
  q('notice29').textContent=!catalog29?'자료 미연결 · '+refStatus29:!data.length?'일치하는 후보가 없거나 원본 검토가 필요합니다. 조건과 추출 상태를 확인하세요.':data.length+' / 6개교　·　'+(scale===5?'5등급 내신과 과거 9등급 컷은 직접 비교하지 않습니다.':'9등급 전교과 내신은 참고용입니다.')+'　·　'+(match28(r,scale).length?'선배 사례 반영':'유사 선배 없음')+'　·　'+(rows.some(x=>x.done&&x.level)?'교사 확인 지표 반영':'기록 표현 기준');
  q('export29').disabled=!data.length;
  q('results29').innerHTML=data.map((c,j)=>{
   let [region,u,major,type,title,...cuts]=c.row,link=catalog29.links[u],checked=checks.get(c.i)||[false,false,false];
   checks.set(c.i,checked);
   return `<article class="pick29"><small>0${j+1}　·　${h(region)}　·　과거 컷 ${['1구간','2구간','3구간'][c.band]}</small><h3>${h(u)}　${h(major)}</h3><b>${h(title)}</b>
   <div class="cut29">${cuts.map((n,k)=>'<div><small>'+(2024+k)+'</small><strong>'+(n??'—')+'</strong></div>').join('')}</div>
   <small>내신 70% 컷 · 과거 9등급제</small><p>${c.aligned?'기록의 관심 분야와 연결':'검색 조건에 맞는 후보'} · ${c.depths}개년 자료<br>${c.same?'유사 선배의 같은 대학·전형유형 합격 기록':c.support?'유사 선배의 같은 대학 합격 기록':'같은 대학의 유사 선배 근거 없음'}</p>
   <p>2028 모집요강 확인표</p>${['지원 자격','수능 최저','전형·일정'].map((s,i)=>'<label><input type="checkbox" '+(checked[i]?'checked':'')+'>'+s+'</label>').join(' ')}
   <div>${link?.startsWith('https://')?'<a target="_blank" rel="noreferrer" href="'+h(link)+'">입학처 확인 ↗</a>':''} <button>후보 교체</button></div></article>`
  }).join('');
  q('results29').querySelectorAll('article').forEach((el,i)=>{
   const c=data[i];el.querySelectorAll('input').forEach((x,j)=>x.onchange=()=>checks.get(c.i)[j]=x.checked);
   el.querySelector('button').onclick=()=>{catalog29.rows.forEach((x,k)=>{if(normalize29(x[1])===c.school)avoid.add(k)});render(data)}
  })
 }
 q('plan29').onclick=()=>{avoid.clear();render()};
 for(let id of ['field29','region29','route29','words29','local29','recommend29'])q(id).onchange=()=>{avoid.clear();render()};
 q('export29').onclick=()=>download('Hyoam_Susi_2028.csv',[['상담 후보','지역','대학','모집단위','유형','전형','2024 컷','2025 컷','2026 컷','선배 근거','자격','최저','일정'],...data.map((c,i)=>[i+1,...c.row,c.same?'대학·유형':c.support?'대학':'없음',...checks.get(c.i).map(x=>x?'교사 확인':'미확인')])].map(a=>a.map(x=>'"'+String(x??'').replace(/^[=+\-@]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\r\n'));
 trend();switchTo(0);update();return {update,switchTo}
}
