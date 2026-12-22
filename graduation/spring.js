const $=s=>document.querySelector(s),d=$('dialog'),song=$('#song'),music=$('#music')
music.onclick=async()=>{if(!song.paused)return song.pause();try{await song.play()}catch{music.textContent='♫ 다시 듣기'}}
song.onplaying=()=>{music.textContent='Ⅱ　교가 멈춤';music.setAttribute('aria-pressed','true')}
song.onpause=()=>{music.textContent='♫　교가 듣기';music.setAttribute('aria-pressed','false')}
for(let i=0;i<17;i++){let p=document.createElement('i');p.style.cssText='left:'+Math.random()*98+'%;animation-duration:'+(10+Math.random()*12)+'s;animation-delay:-'+Math.random()*20+'s;scale:'+(.45+Math.random()*.75);$('#petals').append(p)}
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){let ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.style.animation='appear 1s both';ob.unobserve(e.target)}}));document.querySelectorAll('section,.panorama').forEach(el=>ob.observe(el))}
let pics=['벚꽃이 핀 교정','산 아래 학교 전경','등굣길','분홍 벚꽃','봄 하늘','꽃가지'],i=0,x
function show(n){i=(n+6)%6;let p=$('dialog img');p.src='spring'+i+'.jpg';p.alt=pics[i];$('dialog span').textContent=(i+1)+' / 6';if(!d.open)d.showModal()}
;[0,1,2,3,4,5].forEach(j=>{let b=document.createElement('button'),p=new Image();p.src='spring'+j+'.jpg';p.alt=pics[j]+' 확대';p.loading='lazy';b.append(p);b.onclick=()=>show(j);$('#grid').append(b)})
$('#next').onclick=()=>show(i+1);$('#prev').onclick=()=>show(i-1);$('#closePic').onclick=()=>d.close()
d.onkeydown=e=>{if(e.key==='ArrowRight')show(i+1);if(e.key==='ArrowLeft')show(i-1)}
d.ontouchstart=e=>x=e.touches[0].clientX;d.ontouchend=e=>{let z=x-e.changedTouches[0].clientX;if(Math.abs(z)>45)show(i+Math.sign(z))}
$('#address').onclick=async function(){let a='경상남도 양산시 서창로 144';try{await navigator.clipboard.writeText(a);this.textContent='복사했습니다';setTimeout(()=>this.textContent='주소 복사',2000)}catch{prompt('주소를 복사해 주세요',a)}}

$('#share').onclick=async function(){
 const url=location.origin+location.pathname, title='효암고등학교 졸업식에 초대합니다';
 if(navigator.share){try{await navigator.share({title,text:'2027년 1월 8일(금) 오후 1시 · 효암고등학교 효암헌',url});return}catch(e){if(e.name==='AbortError')return}}
 try{await navigator.clipboard.writeText(url);this.textContent='링크 복사 완료 · 카카오톡에 붙여넣기';setTimeout(()=>this.textContent='초대장 공유하기',3500)}catch{prompt('카카오톡에 공유할 주소',url)}
};
for(let v of [...'일월화수목금토',...Array(5).fill(''),...Array.from({length:31},(_,k)=>k+1)]){let s=document.createElement('span');s.textContent=v;if(v===8)s.className='chosen';$('#cal').append(s)}
const start=Date.parse('2027-01-08T13:00:00+09:00'),day=t=>Math.floor((t+32400000)/86400000)
function tick(){let t=Date.now(),n=day(start)-day(t),v=Math.ceil((start-t)/1000);$('#dd').textContent=n>0?'D − '+n:n===0?'D-DAY':'졸업을 축하합니다';$('#clock').textContent=v>0?[Math.floor(v/86400)+'일',Math.floor(v/3600)%24+'시간',Math.floor(v/60)%60+'분',v%60+'초'].join(' '):'';if(v<=0&&$('#rsvp button'))$('#rsvp').innerHTML='<p>참석 신청이 마감되었습니다.</p>'}
const api='https://firestore.googleapis.com/v1/projects/online-office-4fe31/databases/(default)/documents/site-settings/graduation2027/'
async function request(path,data){let res=await fetch(api+path,{method:data===null?'DELETE':data?'PATCH':'GET',cache:'no-store',signal:AbortSignal.timeout(15000),...(data?{headers:{'Content-Type':'application/json'},body:JSON.stringify({fields:data})}:{})});if(!res.ok)throw Error(res.status);return res.json()}
const form=$('#rsvp'),book=$('#book'),num=$('#count'),key='hyoam-2027-rsvp'
let saved;try{saved=JSON.parse(localStorage.getItem(key))}catch{}
function choice(){let no=form.attend.value==='no';$('#party').hidden=no;num.disabled=no}
form.onchange=choice
if(saved){form.attend.value=saved.n?'yes':'no';num.value=saved.n||1;choice();form.querySelector('button').textContent='응답 수정하기';form.querySelector('output').textContent='이 기기의 이전 응답 · '+(saved.n?saved.n+'명 참석':'불참')}
function submit(f,run){f.onsubmit=async e=>{e.preventDefault();let b=f.querySelector('button'),o=f.querySelector('output');if(b.disabled)return;b.disabled=true;o.textContent='저장 중입니다.';try{o.textContent=await run(b)}catch{o.textContent='저장을 확인하지 못했습니다. 연결을 확인하고 다시 시도해 주세요.'}finally{b.disabled=false}}}
function cancelButton(){
if($('#cancel'))return
let btn=document.createElement('button');btn.id='cancel';btn.type='button';btn.textContent='응답 취소';form.append(btn);btn.onclick=async()=>{if(!confirm('이 기기에서 보낸 참석 응답을 삭제할까요?'))return;try{await request('rsvp/'+id,null);localStorage.removeItem(key);btn.remove();form.reset();choice();form.querySelector('button').textContent='참석 여부 보내기';form.querySelector('output').textContent='응답을 취소했습니다.'}catch{form.querySelector('output').textContent='취소하지 못했습니다. 다시 시도해 주세요.'}}}
if(saved)cancelButton()
let id=saved?.id||crypto.randomUUID()
submit(form,async b=>{if(Date.now()>=start)return '참석 신청이 마감되었습니다.';let n=form.attend.value==='yes'?Number(num.value):0;await request('rsvp/'+id,{count:{integerValue:String(n)}});b.textContent='응답 수정하기';cancelButton();try{localStorage.setItem(key,JSON.stringify({id,n}))}catch{return '접수되었습니다. 이 기기에서는 새로고침 후 수정이 어렵습니다.'}return n?n+'명 참석으로 접수되었습니다.':'불참으로 접수되었습니다.'})
let entries=[],limit=5
function display(){let list=$('#notes');list.replaceChildren();if(!entries.length)list.textContent='첫 번째 축하 글을 남겨 주세요.';entries.slice(0,limit).forEach(doc=>{let a=document.createElement('article'),s=document.createElement('span');s.textContent=doc.fields.role.stringValue+' · '+new Date(doc.createTime).toLocaleDateString('ko-KR',{timeZone:'Asia/Seoul'});a.append(s,doc.fields.message.stringValue.slice(0,160));list.append(a)});$('#more').hidden=entries.length<=limit}
$('#more').onclick=()=>{limit+=5;display()}
let seq=0
async function refresh(){let k=++seq;try{let r=await request('messages?pageSize=100&orderBy=sent%20desc');if(k!==seq)return;entries=(r.documents||[]).filter(z=>typeof z.fields?.message?.stringValue==='string'&&[...$('#who').options].some(o=>o.value===z.fields?.role?.stringValue));display()}catch{$('#notes').textContent='축하 글을 불러오지 못했습니다.'}}
let messageID=crypto.randomUUID()
submit(book,async()=>{let msg=$('#msg').value.trim();if(!msg||/https?:|www\.|@|(?:\d[ .-]*){7}/i.test(msg))return '연락처와 링크 없이 축하 글을 적어 주세요.'
await request('messages/'+messageID,{message:{stringValue:msg},role:{stringValue:$('#who').value},sent:{timestampValue:new Date().toISOString()}});messageID=crypto.randomUUID();$('#msg').value='';limit=5;await refresh();return '축하 글이 등록되었습니다.'})
refresh();tick();setInterval(tick,1000)

async function summary(){if(location.hash!=='#summary')return;let panel=document.createElement('section');panel.id='summary';$('#reply').after(panel);panel.textContent='참석 인원 집계 중';panel.scrollIntoView();let sum=0,yes=0,no=0,token='';try{do{let page=await request('rsvp?pageSize=500&pageToken='+encodeURIComponent(token));for(let v of page.documents||[]){let n=Number(v.fields?.count?.integerValue);if(Number.isInteger(n)&&n>=0&&n<=50){if(n){yes++;sum+=n}else no++}}token=page.nextPageToken}while(token);panel.textContent='익명 응답 기준 · 참석 '+yes+'건 ('+sum+'명) · 불참 '+no+'건'}catch{panel.textContent='집계에 실패했습니다.'}}
summary()
