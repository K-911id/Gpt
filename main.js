(() => {
'use strict';
const $=id=>document.getElementById(id);
const defaults={dust:0,cloud:0,bloom:0,starsCaught:0,questRewards:[],energy:82,day:1,phase:0,unlocked:false,flowers:[]};
let state={...defaults};
try{state={...defaults,...JSON.parse(localStorage.getItem('nebula-starfall-save')||'{}')}}catch{}
const save=()=>{try{localStorage.setItem('nebula-starfall-save',JSON.stringify(state))}catch{}};
let toastTimer;
const toast=message=>{const el=$('toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2100)};
const journal=message=>$('journal').textContent=message;
const render=()=>{
 $('dust').textContent=state.dust;$('dustCount').textContent=state.dust;$('cloudCount').textContent=state.cloud;$('bloomCount').textContent=state.bloom;
 $('bloomQuestCount').textContent=Math.min(state.bloom,3)+'/3';$('bloomQuestBar').style.width=Math.min(100,state.bloom/3*100)+'%';$('claimBloom').disabled=state.bloom<3||state.questRewards.includes('bloom');$('claimBloom').textContent=state.questRewards.includes('bloom')?'✓ Bloom reward claimed':'Claim +12 Stardust';
 $('starQuestCount').textContent=Math.min(state.starsCaught,10)+'/10';$('starQuestBar').style.width=Math.min(100,state.starsCaught/10*100)+'%';$('claimStars').disabled=state.starsCaught<10||state.questRewards.includes('stars');$('claimStars').textContent=state.questRewards.includes('stars')?'✓ Star reward claimed':'Claim +20 Stardust';
 $('energyText').textContent=state.energy+'%';$('energyBar').style.width=state.energy+'%';
 $('unlockBtn').disabled=state.unlocked||state.dust<30;
 $('unlockBtn').textContent=state.unlocked?'✓ Observatory restored':'Unlock · 30 Stardust';
 $('buildingStatus').textContent=state.unlocked?'The stars have a home again':'A new home for the stars';
 $('sky').classList.toggle('night',state.phase===2);$('sky').classList.toggle('dawn',state.phase===1);
 const p=[['Golden afternoon','☀'],['Soft sunset','◒'],['Starlit night','☾']][state.phase];
 $('timeLabel').textContent=p[0];$('timeIcon').textContent=p[1];$('dateLabel').textContent='DAY '+state.day+' · STARFALL';
 $('observatory').classList.toggle('restored',state.unlocked);
 document.querySelectorAll('.svg-flower').forEach((f,i)=>f.classList.toggle('picked',state.flowers.includes(state.day+':'+i)));
};
function companion(action){
 const c=$('mochiActor');c.classList.remove('is-dancing','is-resting','is-waving');void c.offsetWidth;
 if(action==='rest'){state.energy=Math.min(100,state.energy+22);c.classList.add('is-resting');$('mood').textContent='Feeling peaceful';journal('Mochi curls up beneath the warm island light.');toast('Mochi rested. +22 energy ♡')}
 else if(action==='dance'){state.energy=Math.max(0,state.energy-5);c.classList.add('is-dancing');$('mood').textContent='Overjoyed';journal('Little feet make a rhythm on the old stone path.');toast('A tiny happy dance!')}
 else{c.classList.add('is-waving');$('mood').textContent='Happy to see you';journal('Mochi turns toward you with a bright little smile.');toast('Mochi waves hello ♡')}
 render();save();
}
document.querySelectorAll('[data-action]').forEach(btn=>btn.addEventListener('click',()=>companion(btn.dataset.action)));
$('mochiActor').addEventListener('click',e=>{e.stopPropagation();companion('wave')});
$('mochiActor').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();companion('wave')}});
function gatherFlower(f){
 const i=Number(f.dataset.flower),key=state.day+':'+i;
 if(state.flowers.includes(key)){toast('This little bloom has already been gathered today.');return}
 state.flowers.push(key);state.bloom++;$('mood').textContent='Found something lovely';
 journal('You gathered a tiny Starfall bloom. It smells like warm sunlight.');
 toast('+1 Bloom added to your pocket 🌸');render();save();
}
// HTML hit targets sit above the SVG artwork. Chromium can retarget SVG
// pointer clicks to the root SVG, so these transparent buttons provide reliable taps.
const flowerHitLayer=document.createElement('div');
flowerHitLayer.className='flower-hit-layer';
$('sky').appendChild(flowerHitLayer);
const flowerHitTargets=[...document.querySelectorAll('.svg-flower')].map(f=>{
 const button=document.createElement('button');
 button.type='button';button.className='flower-hit-target';
 button.setAttribute('aria-label','Gather bloom');
 button.addEventListener('click',e=>{e.stopPropagation();gatherFlower(f)});
 flowerHitLayer.appendChild(button);
 return {flower:f,button};
});
function positionFlowerHitTargets(){
 const skyRect=$('sky').getBoundingClientRect();
 flowerHitTargets.forEach(({flower,button})=>{
  const r=flower.getBoundingClientRect();
  button.style.left=(r.left-skyRect.left+r.width/2)+'px';
  button.style.top=(r.top-skyRect.top+r.height/2)+'px';
 });
}
positionFlowerHitTargets();
requestAnimationFrame(positionFlowerHitTargets);
window.addEventListener('resize',positionFlowerHitTargets);
document.querySelectorAll('.svg-flower').forEach(f=>{
 f.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();gatherFlower(f)}});
});
$('cycleBtn').addEventListener('click',()=>{state.phase=(state.phase+1)%3;if(state.phase===0)state.day++;render();save();toast('Time changed: '+$('timeLabel').textContent)});
$('claimBloom').addEventListener('click',()=>{if(state.bloom<3||state.questRewards.includes('bloom'))return;state.questRewards.push('bloom');state.dust+=12;journal('Three Starfall blooms have been gathered. Their light becomes 12 Stardust.');render();save();toast('Quest complete: +12 Stardust ✧')});
$('claimStars').addEventListener('click',()=>{if(state.starsCaught<10||state.questRewards.includes('stars'))return;state.questRewards.push('stars');state.dust+=20;journal('Ten stars caught! Their glow adds 20 Stardust to your pocket.');render();save();toast('Quest complete: +20 Stardust ✧')});
$('unlockBtn').addEventListener('click',()=>{
 if(state.unlocked||state.dust<30)return;
 state.dust-=30;state.unlocked=true;
 journal('The Little Observatory has been restored. Tonight, the stars have somewhere to gather.');
 $('modalTitle').textContent='A light returns to Starfall';
 $('modalText').textContent='You restored the Little Observatory. Its windows glow softly, and a new chapter begins.';
 $('modal').classList.add('open');render();save();toast('The observatory is glowing again!');
});
$('closeModal').addEventListener('click',()=>$('modal').classList.remove('open'));
$('modalOk').addEventListener('click',()=>$('modal').classList.remove('open'));
document.querySelectorAll('[data-tab]').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('active',b===btn));
 const t=btn.dataset.tab;
 if(t==='pocket'){$('modalTitle').textContent='Your pocket';$('modalText').textContent='Stardust: '+state.dust+' · Cloud wisps: '+state.cloud+' · Blooms: '+state.bloom;$('modal').classList.add('open')}
 if(t==='journal'){$('modalTitle').textContent='Island journal';$('modalText').textContent=$('journal').textContent;$('modal').classList.add('open')}
 if(t==='world')toast('Welcome back to Starfall.');
}));
let gameTimer=null,spawnTimer=null,round={score:0,time:20,running:false};
const field=$('catcherField');
function updateRound(){$('roundScore').textContent=round.score;$('roundTime').textContent=round.time+'s'}
function stopRound(){
 if(!round.running)return;
 round.running=false;clearInterval(gameTimer);clearInterval(spawnTimer);
 field.querySelectorAll('.target-star').forEach(n=>n.remove());
 $('catcherInstructions').innerHTML='✧ Round complete! You caught '+round.score+' stars.<br><button id="startGame">Play again</button>';
 $('catcherInstructions').style.display='grid';
 if(round.score){state.dust+=round.score;state.starsCaught+=round.score;state.energy=Math.max(0,state.energy-Math.ceil(round.score/3));journal('You caught '+round.score+' little stars. Their light is safely tucked in your pocket.');render();save();toast('+'+round.score+' Stardust collected!')}
}
function spawnStar(){
 if(!round.running)return;
 const star=document.createElement('button');star.className='target-star';star.type='button';star.textContent=Math.random()>.5?'✦':'✧';star.setAttribute('aria-label','Catch star');
 star.style.left=(5+Math.random()*88)+'%';star.style.top=(8+Math.random()*76)+'%';
 star.addEventListener('click',()=>{if(!round.running)return;round.score++;updateRound();star.remove();if(round.score>=10)stopRound()});
 field.appendChild(star);setTimeout(()=>star.remove(),4200);
}
function startRound(){
 if(state.energy<5){toast('Mochi needs a rest before stargazing.');return}
 round={score:0,time:20,running:true};$('catcherInstructions').style.display='none';field.querySelectorAll('.target-star').forEach(n=>n.remove());updateRound();spawnStar();spawnTimer=setInterval(spawnStar,850);
 gameTimer=setInterval(()=>{round.time--;updateRound();if(round.time<=0)stopRound()},1000);
}
field.addEventListener('click',e=>{if(e.target.id==='startGame')startRound()});
$('catchBtn').addEventListener('click',()=>{
 $('catcher').classList.add('open');
 if(!round.running){$('catcherInstructions').style.display='grid';$('catcherInstructions').innerHTML='✦ Catch 10 stars in 20 seconds ✦<button id="startGame">Start catching</button>'}
});
$('endGame').addEventListener('click',()=>{$('catcher').classList.remove('open');stopRound()});
// Start buttons are handled once through the catcher-field delegated listener.
let audio=null,audioOn=false;
function toggleAudio(){
 if(!audioOn){
  const Ctx=window.AudioContext||window.webkitAudioContext;
  if(!Ctx){toast('Audio is not supported in this browser.');return}
  audio=new Ctx();const master=audio.createGain();master.gain.value=.035;master.connect(audio.destination);
  const osc=audio.createOscillator(),lfo=audio.createOscillator(),depth=audio.createGain();
  osc.type='sine';osc.frequency.value=174;lfo.frequency.value=.12;depth.gain.value=7;lfo.connect(depth);depth.connect(osc.frequency);osc.connect(master);osc.start();lfo.start();
  audio.master=master;audioOn=true;$('soundBtn').classList.add('sound-on');toast('Soft island ambience on ♫');
 }else{
  audio.master.gain.setTargetAtTime(0,audio.currentTime,.08);setTimeout(()=>{if(audio){audio.close();audio=null}},350);
  audioOn=false;$('soundBtn').classList.remove('sound-on');toast('Ambience off');
 }
}
$('soundBtn').addEventListener('click',toggleAudio);
setInterval(()=>{if(document.hidden)return;state.cloud++;render();save()},60000);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&audioOn)toggleAudio()});
// Click open scenery to move the same visible SVG Mochi, never the hidden legacy island.
const scene=$('sky'),character=$('mochiActor');
scene.addEventListener('click',e=>{
 if(e.target.closest('button,.svg-flower,.mochi-svg,.mochi-actor,.panel,.catcher'))return;
 const rect=scene.getBoundingClientRect();
 const x=Math.max(300,Math.min(1320,((e.clientX-rect.left)/rect.width)*1600));
 character.style.left=(x/1600*100).toFixed(2)+'%';
 character.classList.remove('is-dancing','is-resting','is-waving');character.classList.add('is-walking');setTimeout(()=>character.classList.remove('is-walking'),1100);
 $('mood').textContent='Exploring Starfall';journal('Mochi is exploring a new corner of the island.');
});
let meteorTimer=setInterval(()=>{
 if(state.phase!==2||document.hidden)return;
 const m=document.createElement('i');m.className='meteor';scene.appendChild(m);setTimeout(()=>m.remove(),1700);
},9500);
render();
})();