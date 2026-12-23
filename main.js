(() => {
  const $ = id => document.getElementById(id);
  const defaults = {dust:0,cloud:0,bloom:0,energy:82,day:1,phase:0,unlocked:false};
  let state = {...defaults};
  try { state = {...defaults,...JSON.parse(localStorage.getItem('nebula-starfall-save')||'{}')}; } catch {}
  const save = () => localStorage.setItem('nebula-starfall-save', JSON.stringify(state));
  const toast = message => { const el=$('toast'); el.textContent=message; el.classList.add('show'); clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.classList.remove('show'),2100); };
  const journal = message => $('journal').textContent=message;
  const render = () => {
    $('dust').textContent=state.dust; $('dustCount').textContent=state.dust;
    $('cloudCount').textContent=state.cloud; $('bloomCount').textContent=state.bloom;
    $('energyText').textContent=state.energy+'%'; $('energyBar').style.width=state.energy+'%';
    $('unlockBtn').disabled=state.unlocked || state.dust<30;
    $('unlockBtn').textContent=state.unlocked?'✓ Observatory restored':'Unlock · 30 Stardust';
    $('buildingStatus').textContent=state.unlocked?'The stars have a home again':'A new home for the stars';
    $('sky').classList.toggle('night',state.phase===2);
    $('sky').classList.toggle('dawn',state.phase===1);
    const phases=[['Golden afternoon','☀'],['Soft sunset','◒'],['Starlit night','☾']];
    $('timeLabel').textContent=phases[state.phase][0]; $('timeIcon').textContent=phases[state.phase][1];
    $('dateLabel').textContent='DAY '+state.day+' · STARFALL';
  };
  const companion = (action, mood, line) => {
    const c=$('character'); c.classList.remove('walk','dance'); void c.offsetWidth;
    if(action==='dance') c.classList.add('dance');
    if(action==='wave') c.classList.add('walk');
    $('mood').textContent=mood; journal(line);
    if(action==='rest'){state.energy=Math.min(100,state.energy+18);toast('Mochi had a little rest. +18 energy');}
    if(action==='dance'){state.energy=Math.max(0,state.energy-5);toast('A tiny happy dance!');}
    if(action==='wave') toast('Mochi waves hello ♡');
    render();save();
  };
  document.querySelectorAll('[data-action]').forEach(btn=>btn.addEventListener('click',()=>{
    const a=btn.dataset.action;
    companion(a,a==='rest'?'Feeling peaceful':a==='dance'?'Overjoyed':'Happy to see you',a==='rest'?'Mochi curls up beneath the warm island light.':a==='dance'?'Little feet make a rhythm on the old stone path.':'Mochi gives you the tiniest wave.');
  }));
  $('catchBtn').addEventListener('click',()=>{
    if(state.energy<5){toast('Mochi is tired. Let them rest first.');return;}
    state.dust+=5;state.energy=Math.max(0,state.energy-2);
    $('sparkle').textContent=['✦','✧','❋','✦'][Math.floor(Math.random()*4)];
    toast('You caught 5 Stardust! ✧');journal('A little star fragment landed in your pocket. The sky feels brighter already.');
    render();save();
  });
  $('unlockBtn').addEventListener('click',()=>{
    if(state.unlocked||state.dust<30)return;
    state.dust-=30;state.unlocked=true;
    toast('The observatory is glowing again!');journal('The Little Observatory has been restored. Tonight, the stars have somewhere to gather.');
    $('modalTitle').textContent='A light returns to Starfall';$('modalText').textContent='You restored the Little Observatory. Its windows glow softly, and a new chapter begins.';$('modal').classList.add('open');
    render();save();
  });
  $('cycleBtn').addEventListener('click',()=>{
    state.phase=(state.phase+1)%3;if(state.phase===0)state.day++;
    render();save();toast('Time changed: '+$('timeLabel').textContent);
  });
  $('soundBtn').addEventListener('click',()=>toast('Ambient sound is not included in this first build.'));
  $('character').addEventListener('click',()=>companion('wave','Feeling loved','Mochi turns toward you with a bright little smile.'));
  $('closeModal').addEventListener('click',()=>$('modal').classList.remove('open'));
  $('modalOk').addEventListener('click',()=>$('modal').classList.remove('open'));
  document.querySelectorAll('[data-tab]').forEach(btn=>btn.addEventListener('click',()=>{
    document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('active',b===btn));
    const tab=btn.dataset.tab;
    if(tab==='pocket'){$('modalTitle').textContent='Your pocket';$('modalText').textContent='Stardust: '+state.dust+' · Cloud wisps: '+state.cloud+' · Blooms: '+state.bloom;$('modal').classList.add('open');}
    if(tab==='journal'){$('modalTitle').textContent='Island journal';$('modalText').textContent=$('journal').textContent;$('modal').classList.add('open');}
    if(tab==='world')toast('Welcome back to Starfall.');
  }));
  // A tiny ambient reward appears occasionally; it is saved and never interrupts play.
  setInterval(()=>{if(Math.random()<.28){state.cloud++;render();save();toast('A cloud wisp drifted into your pocket ☁');}},45000);
  render();
})();