const $=s=>document.querySelector(s),song=$('#song'),music=$('#music')
let waiting=true
async function playSong(){
  try { await song.play() }
  catch(e){ if(song.paused && e.name!=='AbortError') music.textContent=e.name==='NotAllowedError'?'♫　교가 듣기':'♫　다시 듣기' }
}
function resumeOnGesture(e){
  if(!waiting || music.contains(e.target) || !song.paused) return
  playSong()
}
for(const type of ['click','touchend','keydown'])document.addEventListener(type,resumeOnGesture,{capture:true,passive:true})
music.onclick=()=>{waiting=false;if(song.paused)playSong();else song.pause()}
song.onplaying=()=>{waiting=false;music.textContent='Ⅱ　교가 멈춤';music.setAttribute('aria-pressed','true')}
song.onpause=()=>{music.textContent='♫　교가 듣기';music.setAttribute('aria-pressed','false')}
playSong()
for(let i=0;i<17;i++){let p=document.createElement('i');p.style.cssText='left:'+Math.random()*98+'%;animation-duration:'+(10+Math.random()*12)+'s;animation-delay:-'+Math.random()*20+'s;scale:'+(.45+Math.random()*.75);$('#petals').append(p)}
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){let ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.style.animation='appear 1s both';ob.unobserve(e.target)}}));document.querySelectorAll('section,.panorama').forEach(el=>ob.observe(el))}
$('#address').onclick=async function(){let a='경상남도 양산시 서창로 144';try{await navigator.clipboard.writeText(a);this.textContent='복사했습니다';setTimeout(()=>this.textContent='주소 복사',2000)}catch{prompt('주소를 복사해 주세요',a)}}

$('#share').onclick=async function(){
 const url=new URL('index.html',location.href).href, title='효암고등학교 졸업식에 초대합니다';
 if(navigator.share){try{await navigator.share({title,text:'2027년 1월 8일(금) 오후 1시 · 효암고등학교 효암헌',url});return}catch(e){if(e.name==='AbortError')return}}
 try{await navigator.clipboard.writeText(url);this.textContent='링크 복사 완료 · 카카오톡에 붙여넣기';setTimeout(()=>this.textContent='초대장 공유하기',3500)}catch{prompt('카카오톡에 공유할 주소',url)}
};
for(let v of [...'일월화수목금토',...Array(5).fill(''),...Array.from({length:31},(_,k)=>k+1)]){let s=document.createElement('span');s.textContent=v;if(v===8)s.className='chosen';$('#cal').append(s)}
const start=Date.parse('2027-01-08T13:00:00+09:00'),day=t=>Math.floor((t+32400000)/86400000)
function tick(){let t=Date.now(),n=day(start)-day(t),v=Math.ceil((start-t)/1000);$('#dd').textContent=n>0?'D − '+n:n===0?'D-DAY':'졸업을 축하합니다';$('#clock').textContent=v>0?[Math.floor(v/86400)+'일',Math.floor(v/3600)%24+'시간',Math.floor(v/60)%60+'분',v%60+'초'].join(' '):'';}
tick();setInterval(tick,1000)
