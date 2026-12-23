(() => {
'use strict';
const $=id=>document.getElementById(id);
const defaults={dust:0,cloud:0,bloom:0,energy:82,day:1,phase:0,unlocked:false,flowers:[]};
let state={...defaults};try{state={...defaults,...JSON.parse(localStorage.getItem('nebula-starfall-save')||'{}')}}catch{}
const save=()=>{try{localStorage.setItem('nebula-starfall-save',JSON.stringify(state))}catch{}};
const toast=message=>{const el=$('toast');el.textContent=message;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),2100)};
const journal=message=>$('journal').textContent=message;
const render=()=>{
$('dust').textContent=state.dust;$('dustCount').textContent=state.dust;$('cloudCount').textContent=state.cloud;$('bloomCount').textContent=state.bloom;
$('energyText').textContent=state.energy+'%';$('energyBar').style.width=state.energy+'%';$('unlockBtn').disabled=state.unlocked||state.dust<30;
$('unlockBtn').textContent=state.unlocked?'✓ Observatory restored':'Unlock · 30 Stardust';$('buildingStatus').textContent=state.unlocked?'The stars have a home again':'A new home for the stars';
$('sky').classList.toggle('night',state.phase===2);$('sky').classList.toggle('dawn',state.phase===1);
const p=[['Golden afternoon','☀'],['Soft sunset','◒'],['Starlit night','☾']][state.phase];$('timeLabel').textContent=p[0];$('timeIcon').textContent=p[1];$('dateLabel').textContent='DAY '+state.day+' · STARFALL';
};
const companion=(action,mood,line)=>{
const c=$('character');c.classList.remove('walk','dance');void c.offsetWidth;
if(action==='dance')c.classList.add('dance');if(action==='wave')c.classList.add('walk');
$('mood').textContent=mood;journal(line);
if(action==='rest'){state.energy=Math.min(100,state.energy+22);toast('Mochi rested. +22 energy ♡')}
if(action==='dance'){state.energy=Math.max(0,state.energy-5);toast('A tiny happy dance!')}
if(action==='wave')toast('Mochi waves hello ♡');render();save();
};
document.querySelectorAll('[data-action]').forEach(btn=>btn.addEventListener('click',()=>{
const a=btn.dataset.action;companion(a,a==='rest'?'Feeling peaceful':a==='dance'?'Overjoyed':'Happy to see you',a==='rest'?'Mochi curls up beneath the warm island light.':a==='dance'?'Little feet make a rhythm on the old stone path.':'Mochi gives you the tiniest wave.');
}));
$('character').addEventListener('click',()=>companion('wave','Feeling loved','Mochi turns toward you with a bright little smile.'));
$('cycleBtn').addEventListener('click',()=>{state.phase=(state.phase+1)%3;if(state.phase===0)state.day++;render();save();toast('Time changed: '+$('timeLabel').textContent)});
$('unlockBtn').addEventListener('click',()=>{
if(state.unlocked||state.dust<30)return;state.dust-=30;state.unlocked=true;toast('The observatory is glowing again!');
journal('The Little Observatory has been restored. Tonight, the stars have somewhere to gather.');
$('modalTitle').textContent='A light returns to Starfall';$('modalText').textContent='You restored the Little Observatory. Its windows glow softly, and a new chapter begins.';$('modal').classList.add('open');render();save();
});
$('closeModal').addEventListener('click',()=>$('modal').classList.remove('open'));$('modalOk').addEventListener('click',()=>$('modal').classList.remove('open'));
document.querySelectorAll('[data-tab]').forEach(btn=>btn.addEventListener('click',()=>{
document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('active',b===btn));const t=btn.dataset.tab;
if(t==='pocket'){$('modalTitle').textContent='Your pocket';$('modalText').textContent='Stardust: '+state.dust+' · Cloud wisps: '+state.cloud+' · Blooms: '+state.bloom;$('modal').classList.add('open')}
if(t==='journal'){$('modalTitle').textContent='Island journal';$('modalText').textContent=$('journal').textContent;$('modal').classList.add('open')}
if(t==='world')toast('Welcome back to Starfall.');
}));

// Star Catcher: 20-second round, 10 clickable targets, each catch awards one Stardust.
let gameTimer=null,spawnTimer=null,round={score:0,time:20,running:false};
const field=$('catcherField');
function updateRound(){$('roundScore').textContent=round.score;$('roundTime').textContent=round.time+'s'}
function stopRound(){
round.running=false;clearInterval(gameTimer);clearInterval(spawnTimer);field.querySelectorAll('.target-star').forEach(n=>n.remove());
$('catcherInstructions').innerHTML='✧ Round complete! You caught '+round.score+' stars.<br><button id="startGame">Play again</button>';
$('catcherInstructions').style.display='grid';$('startGame').addEventListener('click',startRound);
if(round.score){state.dust+=round.score;state.energy=Math.max(0,state.energy-Math.ceil(round.score/3));journal('You caught '+round.score+' little stars. Their light is safely tucked in your pocket.');render();save();toast('+'+round.score+' Stardust collected!')}
}
function spawnStar(){
if(!round.running)return;const star=document.createElement('button');star.className='target-star';star.type='button';star.textContent=Math.random()>.5?'✦':'✧';star.setAttribute('aria-label','Catch star');
star.style.left=(5+Math.random()*88)+'%';star.style.top=(8+Math.random()*76)+'%';
star.addEventListener('click',()=>{if(!round.running)return;round.score++;updateRound();star.remove();if(round.score>=10)stopRound()});
field.appendChild(star);setTimeout(()=>star.remove(),2600);
}
function startRound(){
if(state.energy<5){toast('Mochi needs a rest before stargazing.');return}
round={score:0,time:20,running:true};$('catcherInstructions').style.display='none';field.querySelectorAll('.target-star').forEach(n=>n.remove());updateRound();spawnStar();spawnTimer=setInterval(spawnStar,850);
gameTimer=setInterval(()=>{round.time--;updateRound();if(round.time<=0)stopRound()},1000);
}
$('catchBtn').addEventListener('click',()=>{$('catcher').classList.add('open');if(!round.running){$('catcherInstructions').style.display='grid';$('catcherInstructions').innerHTML='✦ Catch 10 stars in 20 seconds ✦<button id="startGame">Start catching</button>';$('startGame').addEventListener('click',startRound)}});
$('endGame').addEventListener('click',()=>{$('catcher').classList.remove('open');if(round.running)stopRound()});
$('startGame').addEventListener('click',startRound);

// Optional synthesized breeze tones; no external audio files or network dependency.
let audio=null,audioOn=false;
function toggleAudio(){
if(!audioOn){
const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx){toast('Audio is not supported in this browser.');return}
audio=new Ctx();const master=audio.createGain();master.gain.value=.035;master.connect(audio.destination);
const osc=audio.createOscillator(),lfo=audio.createOscillator(),depth=audio.createGain();
osc.type='sine';osc.frequency.value=174;lfo.frequency.value=.12;depth.gain.value=7;lfo.connect(depth);depth.connect(osc.frequency);osc.connect(master);osc.start();lfo.start();audio.master=master;audioOn=true;$('soundBtn').classList.add('sound-on');toast('Soft island ambience on ♫');
}else{audio.master.gain.setTargetAtTime(0,audio.currentTime,.08);setTimeout(()=>{if(audio){audio.close();audio=null}},350);audioOn=false;$('soundBtn').classList.remove('sound-on');toast('Ambience off')}
}
$('soundBtn').addEventListener('click',toggleAudio);

// Cloud wisps arrive occasionally while the world is open.
const ambient=setInterval(()=>{if(document.hidden)return;state.cloud++;render();save();toast('A cloud wisp drifted into your pocket ☁')},60000);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&audioOn){toggleAudio()}});

// Click-to-move: Mochi walks to a point on the island instead of staying fixed.
const island=$('game').querySelector('.main-island');
island.addEventListener('click',e=>{
  if(e.target.closest('button,.character,.flower,.observatory,.house'))return;
  const rect=island.getBoundingClientRect();
  const x=Math.max(8,Math.min(88,((e.clientX-rect.left)/rect.width)*100));
  const c=$('character');c.style.left=x+'%';c.classList.add('walk');
  $('mood').textContent='Exploring Starfall';journal('Mochi is exploring a new corner of the island.');
  setTimeout(()=>c.classList.remove('walk'),900);
});
// Each flower can be gathered once per in-game day.
document.querySelectorAll('.flower').forEach((flower,index)=>{
  flower.setAttribute('role','button');flower.setAttribute('tabindex','0');
  const gather=()=>{
    const key=state.day+':'+index;
    if(state.flowers.includes(key)){toast('This little bloom has already been gathered today.');return}
    state.flowers.push(key);state.bloom++;flower.classList.add('picked');
    toast('+1 Bloom added to your pocket 🌸');journal('You gathered a tiny Starfall bloom. It smells like warm sunlight.');
    render();save();
  };
  flower.addEventListener('click',e=>{e.stopPropagation();gather()});
  flower.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();gather()}});
});
if(state.flowers.length){document.querySelectorAll('.flower').forEach((f,i)=>{if(state.flowers.includes(state.day+':'+i))f.classList.add('picked')})}
// A meteor glides across the sky at night; it is purely decorative and does not block input.
let meteorTimer=null;
const meteor=()=>{
  if(state.phase!==2||document.hidden)return;
  const m=document.createElement('i');m.className='meteor';$('sky').appendChild(m);setTimeout(()=>m.remove(),1700);
};
meteorTimer=setInterval(meteor,9500);
render();
})();