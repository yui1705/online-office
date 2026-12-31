// 2028 admissions · 5-grade cohort only. No student data leaves the existing class transaction.
function student30(r,scale){
 return scale===5&&db.scale===5&&db.students.find(s=>s.id===r.id&&s.name===r.name)
}
function mark30(button,r,scale,rows){
 let s=student30(r,scale);
 if(!s||room!==r.id.slice(1,3)||!loaded)return;
 button.hidden=false;
 button.textContent=s.review30?'분석 완료 갱신':'분석 완료 저장';
 button.onclick=async()=>{
  if(s!==student30(r,scale)||room!==s.id.slice(1,3)||!loaded||conflict||saving)return alert('명단과 동기화 상태를 확인하세요.');
  if(!confirm('보고서 검토를 완료했나요? 완료 시각과 현재 학급 변경사항을 함께 저장합니다. 보고서 원문은 저장하지 않습니다.'))return;
  s.review30=Date.now();dirty=true;await commit27();
  button.textContent=dirty?'저장 재시도':'완료 저장됨'
 }
}
let dist30='',sort30=0;
function chief30(){
 if(room!=='00')return '';
 const summary=a=>{
  let n=a.length,done=0,consult=0,count=0,apply=0,apps=[],planned=0;
  for(let x of a){
   if(Number.isSafeInteger(x.review30)&&x.review30>0)done++;
   let visits=x.notes.filter(t=>t.memo?.trim());
   if(visits.length)consult++;
   count+=visits.length;
   let sent=x.apps.filter(y=>y.school?.trim()&&statuses.slice(1).includes(y.status));
   if(sent.length)apply++;
   apps.push(...sent);planned+=x.apps.filter(y=>y.status==='검토').length
  }
  return {n,done,consult,count,apply,apps,planned}
 };
 const groups=Array.from({length:10},(_,i)=>({key:pad(i+1),...summary(db.students.filter(x=>x.id.slice(1,3)===pad(i+1)))}));
 const all=summary(db.students),chosen=groups.find(x=>x.key===dist30)||all;
 const meter=(k,n,color)=>n?'<b>'+k+' / '+n+' · '+Math.round(100*k/n)+'%</b><div style="background:#eef2fa;border-radius:6px;min-width:100px;margin-top:5px"><div style="border-radius:6px;height:6px;width:'+100*k/n+'%;background:'+color+'"></div></div>':'—';
 const row=x=>'<tr><td><b>'+(x.key?+x.key+'반':'학년')+'</b></td><td>'+x.n+'</td><td>'+meter(x.done,x.n,'#2563eb')+'</td><td>'+meter(x.consult,x.n,'#099e88')+'</td><td>'+x.count+'회</td><td>'+meter(x.apply,x.n,'#8956db')+'</td><td>'+x.apps.length+'건</td><td>'+x.planned+'건</td></tr>';
 const counts=x=>{let m=new Map();for(let y of x.apps){let u=y.school.trim().replace(/대학교(?=$|\s|\()/,'대');m.set(u,(m.get(u)||0)+1)}return m};
 const maps=groups.map(counts),order=[...counts(chosen)].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'ko'));
 const opts=(a,v)=>a.map(([k,t])=>'<option value="'+k+'" '+(k==v?'selected':'')+'>'+t+'</option>').join('');
 return '<section class="card" style="padding:20px;margin:18px 0;min-width:0"><small>학년부장 전용　·　학급 저장 시 갱신　'+esc(latest)+'</small><h2>10개 학급 진학 현황</h2><p>등록 '+all.n+'명　 분석 완료 '+all.done+'명　 미상담 '+(all.n-all.consult)+'명　 지원 '+all.apps.length+'건</p><select aria-label="학급 정렬" onchange="sort30=+this.value;draw()">'+opts([[0,'학급순'],[1,'분석 미완료 많은 순'],[2,'미상담 많은 순']],sort30)+'</select>'+
 table('학급|등록|분석 완료|상담 학생|상담|지원 학생|지원|검토 중',[row(all),...groups.slice().sort((a,b)=>sort30?(b.n-b[sort30===1?'done':'consult'])-(a.n-a[sort30===1?'done':'consult']):0).map(row)])+
 '<p>분모는 등록 학생입니다. — 는 미등록 학급입니다. 보고서 생성 후 담임이 완료를 저장한 인원과 상담 요약이 있는 인원을 집계합니다. 기존 보고서는 다시 확인해 주세요.</p><h3>수시 지원 대학 분포　<select aria-label="지원 학급" onchange="dist30=this.value;draw()">'+opts([['','학년 전체'],...groups.map(g=>[g.key,+g.key+'반'])],dist30)+'</select></h3><p>검토 중 제외 · 지원 이후 포기 포함 · 복수 지원은 건별 집계 · 학급 선택 시 해당 반 지원 대학을 전 학급과 비교</p>'+
 (order.length?table('대학|선택 범위|'+groups.map(g=>+g.key+'반').join('|'),order.map(([u,n])=>'<tr><td>'+esc(u)+'</td><td>'+meter(n,chosen.apps.length,'#f48d2c')+'</td>'+maps.map((m,i)=>'<td style="background:rgba(37,99,235,'+Math.min(.28,(m.get(u)||0)*.045)+')">'+(m.get(u)||0)+'</td>').join('')+'</tr>')):'지원 기록이 없습니다.')+'</section>'
}

// Route scopes are explicit. Legacy names only provide a comparison, never eligibility.
const rules30=[];
function route30(u,title,old,source,items){
 for(let [label,pattern,min,formula] of items)rules30.push({u,title,old,source,label,pattern,min,formula})
}
const de30=[15,[60,45,30,15,0],15],sl30=[14,[100,97,92,85,76],10],ks30=[12,[100,96,92,88,84],1,'groups'];
route30('동의대','일반고교과','일반고교과','PDF 14·48–49',[
 ['한의예과',/^한의예과$/,[3,5,'평균'],[0,de30[1],15,'한문']],
 ['간호학과',/^간호학과$/,[2,7],de30],
 ['경찰행정·임상병리·치위생·방사선·물리치료',/^(경찰행정|임상병리|치위생|방사선|물리치료)학과$/,[2,8],de30],
 ['그 외 모집단위',/^(?!.*(?:한의|간호|경찰|임상|치위|방사|물리치료)).+$/,[],de30]
]);
route30('신라대','일반고교과','일반고교과','11–12·14쪽',[
 ['간호학과',/^간호학과$/,[2,9],sl30],['간호 외',/^(?!.*간호).+$/,[],sl30]
]);
route30('경성대','일반계고교과','일반계교과','5·16쪽',[
 ['약학과',/^약학과$/,[3,5,'과학'],[0,ks30[1],1,'credit']],
 ['간호학과',/^간호학과$/,[2,8],ks30],['약학·간호 외',/^(?!.*(?:약학|간호)).+$/,[],ks30]
]);
route30('동아대','교과성적우수자','교과성적','18쪽',[
 ['간호학과·석당인재학부',/^(간호학과|석당인재학부)$/,[2,7]],['인문·자연·자유전공',/^자유전공학부$/,[1,4]]
]);
route30('동아대','지역인재교과','지역인재','19쪽',[
 ['의예과',/^의예과$/,[3,4,'평균절사',false,false]],['인문·자연·자유전공',/^자유전공학부$/,[2,10]]
]);
route30('부산대','교과우수','학생부교과','9·25쪽',[
 ['경영학과',/^경영학과$/,[3,7,'상위',false,true]],
 ['의예과',/^의예과$/,[3,4,'평균',true,true]],
 ['치의예·한의학 학석사통합',/^치의예과$/,[3,4,'상위',true,true]],
 ['자연과학·공대·간호·정보의생명공학 등 해당 자연계',/^간호학과$/,[2,5,'상위',true,true]],
 ['인문·사회 등 해당 단위, 스포츠과학',/^(자유전공학부|스포츠과학과|예술문화영상학과|식품자원경제학과)$/,[2,5,'상위',false,true]],
 ['식품영양·생명자원과학 해당 단위',/^식품영양학과$/,[2,6,'상위',false,true]]
]);
route30('부산대','교과지역','지역인재','10·25쪽',[
 ['경영학과',/^경영학과$/,[3,7,'상위',false,true]],
 ['의예과',/^의예과$/,[3,4,'평균',true,true]],
 ['치의예·약학부',/^(치의예과|약학부)$/,[3,4,'상위',true,true]],
 ['자연과학·공대·간호·정보의생명공학 등 해당 자연계',/^간호학과$/,[2,5,'상위',true,true]],
 ['인문·사회·경제통상 해당 단위 및 자유전공학부',/^자유전공학부$/,[2,5,'상위',false,true]],
 ['생명자원과학 해당 단위',/^$/,[2,6,'상위',false,true]]
]);
for(let t of rules30)if(t.u==='부산대')t.formula=[0,[100,98,95,90,0],.8,'pnu'];
route30('동서대','일반계교과','일반계교과','15쪽',[['일반계교과 · 최저 확인 필요',/.+/,null,[14,[100,98,96,94,92],10]]]);
for(let [u,t,n,sum,p] of [['광운대','지역균형',2,6,35],['세종대','지역균형',2,5,36],['숭실대','교과우수자',2,6,37],['이화여대','고교추천',3,7,37]])
 route30(u,t,t,'대입정보 119 '+p+'쪽',[['인문·자연',/^(?!.*(?:의예|약학|특기|계약|군사)).+$/,[n,sum]]]);
function exam30(e,m){
 if(!m)return '기준 확인';
 if(!m.length)return '최저 없음';
 let [n,limit,mode,math,history]=m;
 let [k,b,a,s,c,h]=['kor','math','eng','social','sci','history'].map(key=>+e?.[key]);
 if(![k,b,a,s,c,...(history?[h]:[])].every(x=>Number.isInteger(x)&&x>=1&&x<=9))return '입력 확인';
 let q=mode==='평균'?(s+c)/2:mode==='평균절사'?Math.floor((s+c)/2):mode==='과학'?c:Math.min(s,c);
 let vals=[['국',k],['영',a],['탐',q]],y=['수',b];
 if(!math)vals.push(y);
 let pick=(math?[y]:[]).concat(vals.sort((x,y)=>x[1]-y[1]).slice(0,n-Number(!!math)));
 let sum=pick.reduce((v,x)=>v+x[1],0);
 return (sum<=limit?'충족':'미충족')+' · '+pick.map(x=>x.join('')).join('+')+' = '+sum+' / '+limit
}
function group30(subject){
 let a=subject.replace(/\s/g,'');
 return /영어|영미/.test(a)?'영':/국어|문학|화법|독서|작문|언어와매체/.test(a)?'국':/수학|기하|미적분|대수|확률과통계/.test(a)?'수':/사회|윤리|역사|한국사|세계사|지리|정치|경제|법과|도덕|동아시아|시민과/.test(a)?'사':/과학|물리|화학|생명|지구|세포|유전|역학|전자기|물질과|에너지/.test(a)?'과':/한문/.test(a)?'한':'제외'
}
function convert30(courses,f){
 if(!f)return '환산식 확인 필요';
 let [n,points,factor,mode]=f;
 let list=courses.filter(x=>(mode==='한문'?'국영수사과한':'국영수사과').includes(x.group)&&x.group).sort((a,b)=>a.rank-b.rank);
 let selected=mode==='groups'?['국','수','영','사과'].flatMap(g=>list.filter(x=>g.includes(x.group)).slice(0,3)):list.slice(0,n||list.length);
 if(!selected.length||selected.length<n)return '과목 부족 · 대체 기준 확인';
 let total=0,w=0;
 for(let x of selected){
  let v=mode==='credit'||mode==='pnu'?+x.credit:1;
  if(!Number.isInteger(+x.rank)||x.rank<1||x.rank>5||!Number.isFinite(v)||v<=0)return '등급·학점 확인';
  total+=points[x.rank-1]*v;w+=v
 }
 if(mode==='pnu')return Math.floor(Math.floor(total*10000/w)*4/5)/10000+' / 80점 · '+selected.length+'과목';
 return +(total/w*factor).toFixed(3)+' / '+points[0]*factor+'점 · '+selected.length+'과목'
}
function recent30(r,scale){
 let a=student30(r,scale)?.exams||[];
 return a.slice().reverse().sort((a,b)=>(b.date||'').localeCompare(a.date||'')).slice(0,3)
}
function label30(t){return t.u+' · '+t.title+' · '+t.label}
function minimum30(m){
 if(!m)return '기준 확인';
 return m.length?'국·수·영·탐 중 '+m[0]+'개 합 '+m[1]+' 이내 · 탐구 '+(m[2]||'상위 1')+(m[3]?' · 수학 포함':'')+(m[4]?' · 한국사 응시':''):'최저 없음'
}

function lab30(q,r,scale,filter,render){
 const el=q('lab30'),exams=recent30(r,scale);
 const courses=r.course.filter(x=>[11,12,21,22,31].includes(10*x.year+Number(x.term))).map(x=>({...x,group:group30(x.subject)}));
 const keys=['kor','math','eng','social','sci','history'];
 el.innerHTML='<style>#lab30{padding:16px;background:#f2f6fc;border-radius:16px;margin:14px 0;overflow-wrap:anywhere}#lab30 input,#lab30 select{max-width:100%;min-width:0}#lab30 summary{cursor:pointer;font-weight:700}#lab30 a{display:block;padding:6px}#calc30{padding:14px;background:white;border-radius:12px;line-height:1.8;margin:10px 0}</style>'+
 '<details><summary>전국 시행계획 찾기 · 2028 자료 '+directory30.length+'건</summary><p>시행·기본계획과 주요사항 목록입니다. 최종 모집요강에서 변경 여부를 확인하세요.</p><input id="search30" placeholder="대학명 또는 권역"><div id="links30" style="max-height:215px;overflow:auto"></div></details>'+
 '<h3>내신 환산과 모의고사 최저</h3><p>저장된 최근 3회 · '+exams.length+'회 연결. 아래에 모두 입력하면 최신 가상 시험으로 추가해 최근 3회를 다시 계산합니다. 기존 탐구 순서는 사회·과학인지 확인하세요.</p>'+
 '<div style="display:flex;gap:6px;flex-wrap:wrap">'+keys.map((k,i)=>'<label>'+['국어','수학','영어','통합사회','통합과학','한국사'][i]+'<input style="width:63px" id="exam30'+k+'" type="number" min="1" max="9"></label>').join('')+'</div>'+
 '<p>자동 계산 범위 · 아래 교과전형 중 선택 (2028 졸업예정자)</p><select aria-label="계산 기준" id="rule30">'+rules30.map((t,i)=>'<option value="'+i+'">'+esc(label30(t))+'</option>').join('')+'</select><div id="calc30"></div>'+
 '<details><summary>다른 대학 · 요강 수치 직접 계산</summary><p>단순 배점식 전용입니다. 국수영사과 중 반영 교과는 아래에서 조정하세요. 별도 가산점·복합 최저는 제외합니다. 상담 후보에 자동 적용되지 않습니다.</p>'+
 '<div style="display:flex;flex-wrap:wrap;gap:8px">'+['1등급','2등급','3등급','4등급','5등급','상위 과목 수(0 전체)','평균에 곱할 수','최저 영역 수(1~4)','등급합 상한'].map((s,i)=>'<label>'+s+' <input type="number" style="width:78px" id="v30'+i+'"></label>').join('')+
 '<label><input type="checkbox" id="weight30">학점 가중(전체)</label><label><input type="checkbox" id="math30">수학 포함</label><label><input type="checkbox" id="his30">한국사 응시</label><label>탐구 <select id="mode30"><option>상위 1</option><option>평균</option><option>평균절사</option><option>과학</option></select></label></div><p id="manual30"></p></details>'+
 '<details><summary>반영 교과 확인 · PDF 석차등급 '+courses.length+'건</summary><p>과목명으로 추정한 교과군을 확인하세요. 3학년 1학기까지의 누락 과목과 학점을 원문과 대조하세요. 수정은 현재 창에서만 적용합니다.</p><div style="max-height:245px;overflow:auto">'+courses.map((x,i)=>'<div><select aria-label="교과군" id="group30'+i+'">'+['국','수','영','사','과','한','제외'].map(a=>'<option '+(a===x.group?'selected':'')+'>'+a+'</option>').join('')+'</select> '+x.year+'-'+x.term+' '+esc(x.subject)+' · '+esc(x.rank)+'등급 · '+esc(x.credit)+'학점</div>').join('')+'</div></details>';
 const links=()=>{q('links30').innerHTML=directory30.filter(a=>a.slice(0,4).join(' ').includes(q('search30').value.trim().replace('대학교','대'))).map(([area,u,c,t,id])=>'<a target="_blank" rel="noreferrer" href="https://drive.google.com/file/d/'+id+'/view">'+esc([area,u,c,t].filter(Boolean).join(' · '))+' ↗</a>').join('')||'목록에 없습니다.'};
 q('search30').oninput=links;links();
 function recalc(){
  let t=rules30[+q('rule30').value],f=t.formula;
  let e=Object.fromEntries(keys.map(k=>[k,q('exam30'+k).value]));
  filter.exams=(Object.values(e).some(Boolean)?[{...e,title:'가상 시험'},...exams]:exams).slice(0,3);
  filter.courses=scale===5&&!r.hold&&!r.flags.some(x=>x.includes('등급제 선택 오류'))?courses:null;
  q('calc30').innerHTML='<b>'+esc(label30(t))+'</b>　'+t.source+'<br>교과 추정 · '+(filter.courses?convert30(courses,f):'5등급제 원본 확인')+
   (f?'<br><small>국수영사과 '+(f[3]==='groups'?'국·수·영·사과 각 상위 3과목 평균':f[3]==='pnu'?'전과목 학점 가중 평균 × 0.8 · 한국사 편제 확인':f[3]==='credit'?'전과목 학점 가중 평균':f[3]==='한문'?'및 한문 전과목 평균 × 15':'상위 '+f[0]+'과목 평균 × '+f[2])+' · 1~5등급 배점 '+f[1].join(' / ')+' · 가감점 제외</small>':'')+
   '<br>'+minimum30(t.min)+'<br>'+filter.exams.map(e=>esc(e.date||e.title||'모의고사')+'　'+exam30(e,t.min)).join('<br>')+
   '<br><small>시행계획 기준 모의 계산 · 반영 교과와 예외 조건, 최종 모집요강 확인 필수</small>'
 }
 q('rule30').onchange=recalc;
 function manual(){
  let a=Array.from({length:9},(_,i)=>q('v30'+i).valueAsNumber),n=a[5],m=a[7],limit=a[8],weighted=q('weight30').checked;
  let grade=filter.courses&&a.slice(0,7).every(x=>Number.isFinite(x)&&x>=0)&&Number.isInteger(n)&&(!weighted||n===0)&&a[6]>0?convert30(courses,[n,a.slice(0,5),a[6],weighted?'credit':'']):'배점·과목 수·배수 확인';
  let detail=Number.isInteger(m)&&m>=1&&m<=4&&limit>=m&&limit<=9*m?filter.exams.map(e=>exam30(e,[m,limit,q('mode30').value,q('math30').checked,q('his30').checked])).join(' / ')||'시험 입력 필요':'최저 조건 입력 필요';
  q('manual30').textContent=grade+'　·　'+detail
 }
 el.addEventListener('input',manual);el.addEventListener('change',manual);
 courses.forEach((x,i)=>q('group30'+i).onchange=function(){x.group=this.value;recalc();manual();render()});
 keys.forEach(k=>q('exam30'+k).oninput=()=>{recalc();render()});recalc()
}
const bands30=['상향','적정','안정'];
function rank30(list,filter,prefer,r,scale,reviewed){
 const exams=filter.exams||[],quality=reviewed.length>=5?reviewed.reduce((s,x)=>s+Number(x.level),0)/reviewed.length:null;
 let means=exams.map(e=>[e.kor,e.math,e.eng,e.social,e.sci].map(Number)).filter(a=>a.every(n=>Number.isInteger(n)&&n>=1&&n<=9)).map(a=>a.reduce((s,n)=>s+n,0)/5);
 const avg=means.length?means.reduce((s,v)=>s+v,0)/means.length:null;
 const academic=scale===5&&r.g>=1&&r.g<=5?(3-r.g)/2:0;
 for(let c of list){
  let [,u,d,type,title]=c.row;
  const t=rules30.find(t=>t.u===u&&title==='교과('+t.old+')'&&t.pattern.test(d));
  const checks=exams.map(e=>exam30(e,t?.min));
  let pass=checks.filter(x=>x.startsWith('충족')).length,fail=checks.filter(x=>x.startsWith('미충족')).length;
  c.fail=fail;c.rule=t;c.info=t?label30(t)+' · '+minimum30(t.min)+(t.min?.length?' · '+pass+'회 충족 / '+fail+'회 미충족':'')+(t.formula&&filter.courses?' · '+convert30(filter.courses,t.formula):''):'2028 전형·최저 대조 필요';
  let profile=type==='종합'?(quality?(quality-3)/2:0):academic;
  c.score+=3*profile+(t?.min?.length?pass-3*fail:0);
  c.risk=c.cut-.12*(fail*2-pass)+.28*profile;
  c.note='내신 '+(r.g||'미확인')+' · 검토 지표 '+(quality?quality.toFixed(1)+'/5':'5개 미만')+' · 모의 평균 '+(avg?avg.toFixed(2):'미입력')
 }
 list.sort((a,b)=>a.risk-b.risk||a.i-b.i);
 let chosen=[],used=new Set();
 // Relative reach, target and reserve positions in the filtered pool, not probabilities.
 let shift=Math.max(-.15,Math.min(.15,-academic*.08+(avg===null?0:(avg-4)*.03)));
 for(let group of [2,1,0])for(let slot=0;slot<2;slot++){
  let best=null,rank=-Infinity,target=(group+.5)/3+shift;
  list.forEach((c,k)=>{
   if(used.has(c.school)||group===2&&c.fail)return;
   let pos=(k+.5)/list.length;
   if(group===2&&pos<.60||group===0&&pos>.40||group===1&&(pos<.20||pos>.80))return;
   let v=c.score+(c.row[3]===(slot===Number(prefer)?'교과':'종합')?2:0)-32*Math.abs(pos-target);
   if(v>rank){rank=v;best={...c,band:group}}
  });
  if(best){chosen.push(best);used.add(best.school)}
 }
 return chosen.sort((a,b)=>a.band-b.band)
}
