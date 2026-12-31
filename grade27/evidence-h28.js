// Evidence stays in the same browser session as the source PDF.
const areas28=['자율·자치활동','동아리활동','진로활동','행동특성 및 종합의견'];
function capture28(r,cells,page){
 const parts=r.activities??=[], a=cells.filter(z=>z.y>65&&z.y<783), flat=s=>s.replace(/\s/g,'');
 let group='',year=0,current=null;
 for(let i=0;i<a.length;i++){
  let {x,y,s}=a[i], t=flat(s);
  if(/^(?:\d+[.．])?창의적체험활동상황$/.test(t)||t==='영역'&&x<155&&a.slice(i+1,i+5).some(z=>flat(z.s)==='시간')){group='act';year=0;current=null;continue}
  if(/^(?:\d+[.．])?행동특성및종합의견$/.test(t)){group='op';year=0;current=null;continue}
  if(!group)continue;
  if((x<75&&t==='학년'&&current)||x<340&&/^(?:\d+[.．])?(봉사활동실적|교과학습발달상황|독서활동상황|수상경력|출결상황|학교폭력조치상황관리)/.test(t)){group='';current=null;continue}
  if(x<72&&/^[123]$/.test(t)){year=+t;current=null;if(group==='act')continue}
  if(!year)continue;
  let k=-1;
  if(group==='op'&&x<72&&/^[123]$/.test(t))k=3;
  if(group==='act'&&x>=70&&x<155){
   let label=t;
   for(let j=0;j<3&&!label.endsWith('활동')&&a[i+1]?.x>=70&&a[i+1].x<155;j++)label+=flat(a[++i].s);
   if(/^(자율|자치|자율[·ㆍ・･∙•\u2027-]?자치)활동$/.test(label))k=0;
   else if(label==='동아리활동')k=1;
   else if(label==='진로활동')k=2;
   else current=null;
  }
  if(k>=0){
   current=parts.find(z=>z.year===year&&z.kind===k);
   if(!current){current={year,kind:k,subject:areas28[k],page,end:page,text:''};parts.push(current)}
   continue
  }
  if(!current||x<(group==='act'?184:74)||/^(특기사항|희망분야|진로희망사항|해당사항없음|해당없음|시간|영역)$/.test(t))continue;
  current.text+=(current.text?' ':'')+s;current.end=page
 }
}
const signals28=[['탐구·분석',/탐구|분석|비교|자료|통계/],['실험·검증',/실험|가설|측정|검증/],['성찰·개선',/수정|개선|오차|한계|피드백/],['소통·협업',/경청|토의|협력|조율|협업|소통/],['기획·주도',/기획|제안|주도|스스로|이끌/],['배려·나눔',/배려|나눔|도움|도와|멘토/]];
const fields28=[['수리·정보',/수학|확률|통계|코딩|알고리즘|프로그램|인공지능|데이터/],['공학·물리',/공학|반도체|에너지|물리|전자|기계|회로|역학/],['생명·보건',/생명|생물|의료|질병|간호|세포|유전|화학|건강/],['사회·경제',/경제|경영|사회|정책|법률|사회문제|인권/],['언어·인문',/문학|언어|역사|문화|철학|심리|교육/],['예체능',/디자인|미술|음악|체육|스포츠|공연/]];
function vector28(r){
 const docs=[...r.se,...(r.activities||[])].filter(x=>x.text.trim().length>=20);
 return [...signals28,...fields28].map(([,re])=>Math.round(100*docs.filter(x=>re.test(x.text.replace(/\s/g,''))).length/Math.max(1,docs.length)))
}
function finish28(r){
 r.activities=(r.activities||[]).filter(x=>{x.text=x.text.replace(/\s+/g,' ').trim();return x.text.length>0});
 for(let x of r.activities)x.signals=signals28.filter(a=>a[1].test(x.text.replace(/\s/g,''))).map(a=>a[0]);
 r.pattern28=vector28(r);
}

// Private, teacher-selected comparison file. Never included in requests or stored on the server.
let cohort28=null;
function parse28(str){
 const db=JSON.parse(str);
 const safe=s=>typeof s==='string'&&s.length>0&&s.length<=50&&!/[<>\x00-\x1f]/.test(s);
 if(db?.format!=='HYOAM-27.2'||db.scale!==9||!Array.isArray(db.rows)||db.rows.length!==292)throw Error();
 for(const row of db.rows){
  if(!Array.isArray(row)||row.length!==3)throw Error();
  const [g,v,a]=row;
  if(!Number.isInteger(g)||g<1||g>9||!Array.isArray(v)||v.length!==12||!v.every(x=>Number.isInteger(x)&&x>=0&&x<=100)||!Array.isArray(a)||!a.every(z=>Array.isArray(z)&&z.length===3&&z.every(safe)))throw Error()
 }
 if(db.rows.filter(x=>x[2].length).length!==74||db.rows.reduce((n,row)=>n+row[2].length,0)!==129)throw Error();
 return db.rows;
}
function match28(r,scale,rows=cohort28){
 if(!rows||r.hold||r.se.length<5||r.flags.some(f=>f.includes('등급제 선택 오류')))return [];
 let v=vector28(r);
 if(v.filter(Boolean).length<3)return [];
 const mean=rows[0][1].map((_,i)=>rows.reduce((sum,z)=>sum+z[1][i],0)/rows.length);
 let useGrade=scale===9&&r.g>=1&&r.g<=9;
 const distance=(a,b,start)=>Math.sqrt(a.slice(start,start+6).reduce((acc,x,k)=>acc+((x-b[start+k])/Math.max(8,mean[start+k]))**2,0)/6);
 return rows.filter(x=>x[2].length&&!(scale===9&&x[0]===Math.floor(r.g)&&x[1].every((a,i)=>a===Math.round(v[i]/5)*5))).map(([g,w,a])=>{
  let act=distance(v,w,0),field=distance(v,w,6);
  let same=[...signals28,...fields28].flatMap(([title],i)=>v[i]&&w[i]?[{title,signal:Math.min(v[i],w[i])/Math.max(8,mean[i])}]:[]).sort((a,b)=>b.signal-a.signal);
  return {g,a,why:same.slice(0,3).map(t=>t.title),dist:.55*act+.45*field+(useGrade?.16*Math.abs(Math.floor(r.g)-g):0)}
 }).filter(m=>m.why.length>=2&&m.dist<=1.15).sort((a,b)=>a.dist-b.dist).slice(0,3)
}
function show28(r){
 let counts=areas28.map((name,k)=>[name,r.activities?.filter(x=>x.kind===k)||[]]);
 return '<div class="card" style="margin:14px 0"><h2>창의적 체험활동 · 행동특성</h2><p>학년별 관찰 기록과 관련 표현을 확인하세요. 20자 미만은 대조용으로만 표시하며 미추출은 활동이 없다는 의미가 아닙니다.</p>'+counts.map(([name,a])=>'<details><summary style="cursor:pointer;padding:10px 0"><b>'+name+'</b>　'+(a.length?a.length+'개 학년':'미추출 · 원본 대조')+'</summary>'+a.map(x=>'<p><b>'+x.year+'학년　'+x.page+(x.end>x.page?'–'+x.end:'')+'쪽</b>　'+esc(x.text.length<20?'짧은 기록 · 자동 해석 보류':x.signals.join(' · ')||'직접 검토')+'</p><p>'+esc(x.text)+'</p>').join('')+'</details>').join('')+'</div>'
}
function compare28(r,scale,small=false){
 if(!cohort28)return '';
 const list=match28(r,scale);
 let note=scale===5?'등급제가 달라 내신 제외':'9등급제 내신 구간 보조 반영';
 if(!list.length)return '<p>비교할 자료가 부족하거나 유사 기준을 충족하는 사례가 없습니다.</p>';
 return '<p>2027 수시　·　'+note+'　·　합격 확률 아님</p>'+list.map(({a,g,why},i)=>'<div class="peer"><b>사례 '+(i+1)+'　'+g+'등급대</b>　'+esc(why.join(' · '))+'<br>'+a.slice(0,small?1:10).map(z=>esc(z.join(' / '))).join('<br>')+(small&&a.length>1?' 외 '+(a.length-1)+'건':'')+'</div>').join('')
}
