const $=s=>document.querySelector(s),d=$('dialog'),pics=['꽃다발을 든 친구들','졸업장과 튤립','햇살 가득한 교실','하늘로 날아오른 학사모'],pos=['left top','right top','left bottom','right bottom']
let i=0,x
function show(n){i=(n+4)%4;let p=$('dialog .photo');p.style.backgroundPosition=pos[i];p.setAttribute('aria-label',pics[i]);$('dialog span').textContent=(i+1)+' / 4';if(!d.open)d.showModal()}
pics.forEach((a,j)=>{let b=document.createElement('button');b.className='photo';b.style.backgroundPosition=pos[j];b.setAttribute('aria-label',a+' 확대');b.onclick=()=>show(j);$('.grid').append(b)})
$('#next').onclick=()=>show(i+1);$('#prev').onclick=()=>show(i-1);$('#closePic').onclick=()=>d.close()
d.onkeydown=e=>{if(e.key==='ArrowRight')show(i+1);if(e.key==='ArrowLeft')show(i-1)}
d.ontouchstart=e=>x=e.touches[0].clientX;d.ontouchend=e=>{let z=x-e.changedTouches[0].clientX;if(Math.abs(z)>45)show(i+Math.sign(z))}
$('#address').onclick=async function(){let a='경상남도 양산시 서창로 144';try{await navigator.clipboard.writeText(a);this.textContent='복사했습니다';setTimeout(()=>this.textContent='주소 복사',2000)}catch{prompt('주소를 복사해 주세요',a)}}
let ac,timer,t,beat=0
function play(){let chords=[[48,55,64,67],[43,55,59,62],[45,52,60,64],[41,53,57,60],[50,57,62,65],[43,55,59,62],[48,55,60,64],[48,55,62,67]],melody=[76,79,81,79,74,71,74,0,72,76,79,76,69,72,77,0,77,76,74,69,71,74,79,77,76,74,72,0,67,72,74,0]
function note(n,v,time){if(!n)return;for(let h of [1,2,3]){let o=ac.createOscillator(),g=ac.createGain();o.frequency.value=440*2**((n-69)/12)*h;g.gain.setValueAtTime(0,time);g.gain.linearRampToValueAtTime(v/h**2,time+.018);g.gain.exponentialRampToValueAtTime(.00001,time+3/h);o.connect(g).connect(ac.destination);o.start(time);o.stop(time+3.1)}}
t=Math.max(t,ac.currentTime);while(t<ac.currentTime+.5){note(chords[beat>>3][[0,1,2,3,1,2,3,2][beat%8]],.063,t);if(beat%2===0)note(melody[beat/2],.083,t+.03);beat=(beat+1)%64;t+=.39}}
$('#music').onclick=async function(){if(timer){clearInterval(timer);timer=null;await ac.suspend()}else{if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();t=0}await ac.resume();play();timer=setInterval(play,170)}this.setAttribute('aria-pressed',String(!!timer));this.textContent=timer?'Ⅱ　음악 정지':'♫　음악 재생'}

$('#share').onclick=async function(){
 const url=location.origin+location.pathname, title='효암고등학교 졸업식에 초대합니다';
 if(navigator.share){try{await navigator.share({title,text:'2027년 1월 8일(금) 오후 1시 · 효암고등학교 효암헌',url});return}catch(e){if(e.name==='AbortError')return}}
 try{await navigator.clipboard.writeText(url);this.textContent='링크 복사 완료 · 카카오톡에 붙여넣기';setTimeout(()=>this.textContent='초대장 공유하기',3500)}catch{prompt('카카오톡에 공유할 주소',url)}
};