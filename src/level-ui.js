import { modelThumbnails } from './model-thumbnail.js';
import { renderRoundRating } from './round-rating.js';
import { bindResultScroll } from './result-scroll.js';
import { playResultConfetti, clearResultConfetti } from './result-confetti.js';
import { bodyHasLeftRoundTable } from './round-table-footprint.js';
import { finishLoading } from './loading-screen.js';
import { bindSwatButton } from './swat-button.js';
import { createJoystick } from './joystick.js';
import { createScoring, roundRating, COMBO_WINDOW_MS } from './level-scoring.js';
import { createRoundTimer, formatRoundTime } from './ui-gameplay/round-timer.js';
import { renderDigits } from './level-digits.js';
import digitArt from './assets/ui/ui-nishiki-digits.svg';
import template from './level-ui-template.js';
import { Box3, Vector3 } from 'three';
import { hasLeftRoundTable, hasLeftRectangularTable } from './table-clearance.js';
import { createAchievements } from './achievements.js';
import { createCampaignProgress } from './campaign-progress.js';
import { addGameSettings } from './campaign-ui.js';

// Carrier groups score once; decorative parts and breakage fragments never register targets.
export const KITCHEN_POINTS = Object.freeze({
  '01-kitchen-scale': 30, '02-recipe-book': 20, '03-utensil-holder': 30,
  '04-glass-spice-jar': 20, '05-mixing-bowl-and-whisk': 30,
  '06-strawberry-jam': 20, '07-piping-bag': 10, '08-wooden-cutting-board': 30,
  '09-ceramic-bowl': 20, '10-cookie-cutters': 10, '11-oven-mitt': 10,
  '12-cake-stand': 30, '13-egg-tray': 20, '14-wooden-rolling-pin': 20,
  '15-glass-measuring-jug': 30,
  '16-strawberry-cupcake': 20, '17-blueberry-and-strawberries': 10,
  '18-cake-slice': 20, '19-cookies': 10, '20-butter-block-and-knife': 20,
  '21-butter-cubes': 10, '22-lemon': 10,
});

export function createLevelUI({ level, onSwat, onRestart, targets = [], tableHeight = 0.78, tableRadius = 1.95, tableShape = null, camera = null, protectedRules = [] }) {
  finishLoading();
  const shell = document.createElement('div');
  shell.className = 'game-layout level-ui';
  shell.innerHTML = template;
  document.body.append(shell);
  const style = document.createElement('style');
  style.textContent = '.level-ui{pointer-events:none}.level-ui :is(button,dialog,.movement-controls){pointer-events:auto}.level-ui #swat{z-index:3}';
  document.head.append(style);
  const library = new DOMParser().parseFromString(digitArt, 'image/svg+xml').documentElement;
  library.classList.add('digit-library');
  library.setAttribute('aria-hidden', 'true');
  document.body.prepend(library);
  const find = selector => shell.querySelector(selector);
  renderRoundRating(find('#round-rating'), 0);
  find('#pause-button img').src = 'assets/ui/ui-button-pause-bars.svg';
  const joystick = createJoystick(find('#joystick'));
  const targetBounds = new Box3();
  const intro = find('#round-intro');
  const pauseMenu = find('#pause-menu');
  const result = find('#result');
  bindResultScroll(find('#new-achievements'));
  const achievements = createAchievements();
  const campaign = createCampaignProgress();
  addGameSettings(shell, pauseMenu, pause);
  const completion = document.createElement('p'); completion.className = 'campaign-completion'; completion.hidden = true; result.append(completion);
  let state = 'ready';
  let started = false;
  let countdown;
  let record = 0;
  let lastScore = 0;
  let lastBonus = 0;
  let scoringTarget = null;
  const recordKey = `pixel-paws.level-${level}.best-score`;
  try { record = Number(localStorage.getItem(recordKey)) || 0; } catch { /* Keep a session record if storage is unavailable. */ }
  const scorer = createScoring({ onChange: render, onEnd: finish });
  const protectedIds=new Set(protectedRules.map(r=>r.id));
  const protectedTargets=targets.filter(t=>protectedIds.has(t.id));
  const positiveTargets=targets.filter(t=>!protectedIds.has(t.id));
  const orderedTargets=[...protectedTargets,...positiveTargets];
  const warning=document.createElement('dialog');warning.id='protection-intro';warning.setAttribute('aria-labelledby','protection-title');
  if(protectedTargets.length){
    const pictures=modelThumbnails(protectedTargets);
    const hud=document.createElement('aside');hud.className='protected-hud';hud.setAttribute('aria-label','Keep these objects on the table');
    protectedTargets.forEach((target,i)=>{
      const rule=protectedRules.find(r=>r.id===target.id);
      const item=document.createElement('div');item.className='protected-hud-item';
      const image=document.createElement('img');image.src=pictures[i];image.alt=rule.name;
      const penalty=document.createElement('span');penalty.textContent='−'+rule.penalty;penalty.className='protected-hud-penalty';
      item.setAttribute('aria-label',`${rule.name}: lose ${rule.penalty} points if dropped`);
      item.append(image,penalty);hud.append(item);
    });
    shell.append(hud);
    const title=document.createElement('h2');title.id='protection-title';title.textContent='Keep these on the table!';warning.append(title);
    const list=document.createElement('div');list.className='protection-items';
    protectedTargets.forEach((target,i)=>{const rule=protectedRules.find(r=>r.id===target.id),card=document.createElement('article');
      const img=document.createElement('img');img.src=pictures[i];img.alt=rule.name;
      const name=document.createElement('strong');name.textContent=rule.name;
      const points=document.createElement('span');points.className='protection-penalty';points.textContent='−'+rule.penalty;
      card.append(img,points,name);list.append(card);
    });
    warning.append(list);const counter=document.createElement('p');counter.className='protection-countdown';counter.setAttribute('role','status');counter.setAttribute('aria-label','Game starts in 5 seconds');warning.append(counter);shell.append(warning);
    warning.addEventListener('cancel',e=>e.preventDefault());
  }
  const timer = createRoundTimer({ onExpire: () => scorer.endRound('timeout') });
  function setState(value) {
    state = value;
    document.body.dataset.gameState = value;
    if (value !== 'playing') { joystick.reset(); }
  }
  function render(snapshot) {
    const delta=snapshot.total-lastScore;
    if(delta && state==='playing') {
      const popup=document.createElement('div');popup.className='score-popup';popup.textContent=(delta>0?'+':'')+delta;
      let x=innerWidth/2,y=innerHeight*.4;
      if(camera&&scoringTarget){const world=scoringTarget.body?.worldCom()??scoringTarget.object.position;const p=new Vector3().copy(world).project(camera);x=(p.x+1)/2*innerWidth;y=(1-p.y)/2*innerHeight;}
      popup.style.left=Math.max(45,Math.min(innerWidth-45,x))+'px';popup.style.top=Math.max(145,Math.min(innerHeight-160,y))+'px';
      if(delta<0)popup.classList.add('score-penalty');
      if(snapshot.comboBonus>lastBonus){const extra=document.createElement('small');extra.textContent='COMBO +'+(snapshot.comboBonus-lastBonus);popup.append(extra);}
      shell.append(popup);setTimeout(()=>popup.remove(),950);
    }
    lastScore=snapshot.total;lastBonus=snapshot.comboBonus;
    renderDigits(find('#score'), snapshot.total);
    find('#score').setAttribute('aria-label', `Score ${snapshot.total}`);
  }
  function finish(snapshot) {
    timer.stop();
    setState('ended');
    const cleared = snapshot.reason === 'cleared';
    const art = `assets/ui/ui-results-${cleared ? 'cleared' : 'time-up'}.png`;
    find('.result-art').src = art;
    renderDigits(find('#final-score'), snapshot.total);
    const rating = roundRating({...snapshot,level}).stars;
    campaign.record(level, snapshot, rating);
    const unlocked = achievements.settle(snapshot, timer.elapsedMs, rating);
    const unlockList = find('#new-achievements ul'); unlockList.replaceChildren();
    for (const item of unlocked) { const entry = document.createElement('li'); entry.textContent = item.name; unlockList.append(entry); }
    find('#new-achievements').hidden = !unlocked.length;
    completion.hidden = !(level === 3 && cleared);
    completion.textContent = campaign.complete() ? 'All rooms cleared!' : 'Christmas room cleared!';
    renderRoundRating(find('#round-rating'), rating);
    find('#final-score').setAttribute('aria-label', `Final score ${snapshot.total}`);
    const newRecord = snapshot.total > record;
    if (newRecord) { record = snapshot.total; try { localStorage.setItem(recordKey, String(record)); } catch { /* Keep the in-memory record. */ } }
    find('#new-record').hidden = !newRecord;
    find('#best-score').textContent = `Best score: ${record}`;
    const next = find('#next-level');
    next.textContent = level === 2 && cleared ? 'Next' : cleared ? 'Replay' : 'Retry';
    next.onclick = () => {
      if (level === 2 && cleared) location.assign('./level-3.html');
      else { result.close(); begin(true); }
    };
    result.setAttribute('aria-label', cleared ? 'Table cleared' : 'Time’s up');
    result.showModal();
    const papers = find('#result-confetti');
    if (rating === 3) playResultConfetti(papers);
    else clearResultConfetti(papers);
  }
  function enterRound() {
    if(!started){
      lastScore=0;lastBonus=0;
      shell.querySelectorAll('.score-popup').forEach(p=>p.remove());
      scorer.startRound(positiveTargets.map(({id,points})=>({id,points:points??KITCHEN_POINTS[id]??20})),protectedRules);
      achievements.start(positiveTargets);
      timer.start(performance.now());started=true;
    } else timer.resume(performance.now());
    setState('playing');
  }
  function begin(reset = false) {
    clearInterval(countdown);
    if(reset){
      achievements.discard();onRestart();started=false;
      lastScore=0;lastBonus=0;scoringTarget=null;
      renderDigits(find('#score'),0);find('#score').setAttribute('aria-label','Score 0');
      renderDigits(find('#timer'),'00:45');find('.timer-panel').setAttribute('aria-label','Time remaining 45 seconds');
      find('#final-countdown').hidden=true;find('#combo-clock').hidden=true;
      find('#combo-clock span').style.width='0%';
      shell.querySelectorAll('.score-popup').forEach(p=>p.remove());
      clearResultConfetti(find('#result-confetti'));
    }
    if(!started&&protectedTargets.length){
      setState('warning');warning.showModal();
      const counter=warning.querySelector('.protection-countdown');
      const deadline=performance.now()+5000;
      const update=()=>{
        const seconds=Math.max(0,Math.ceil((deadline-performance.now())/1000));
        if(!seconds){clearInterval(countdown);warning.close();enterRound();return;}
        renderDigits(counter,seconds);counter.setAttribute('aria-label','Game starts in '+seconds+' seconds');
      };
      update();countdown=setInterval(update,100);return;
    }
    setState('countdown');intro.showModal();
    const prompts=['Ready?','Paws up!','Go!'];let step=0;
    intro.querySelector('p').textContent=prompts[0];
    countdown=setInterval(()=>{
      if(++step<prompts.length)intro.querySelector('p').textContent=prompts[step];
      else{clearInterval(countdown);intro.close();enterRound();}
    },1000);
  }
  function pause() {
    if (state !== 'playing' && state !== 'countdown' && state !== 'warning') return;
    if (state === 'playing') { timer.tick(performance.now()); if (state === 'ended') return; }
    clearInterval(countdown); intro.close(); warning.close(); timer.stop(); setState('paused'); pauseMenu.showModal();
  }
  find('#pause-button').addEventListener('click', pause);
  find('#resume').addEventListener('click', () => { pauseMenu.close(); begin(); });
  find('#pause-restart').addEventListener('click', () => { pauseMenu.close(); begin(true); });
  for (const button of shell.querySelectorAll('.home-button')) button.addEventListener('click', () => location.assign('./play.html'));
  const requestSwat=()=>{if(state==='playing')return onSwat();return false;};
  bindSwatButton(find('#swat'), requestSwat);
  for (const dialog of shell.querySelectorAll('dialog')) dialog.addEventListener('cancel', event => event.preventDefault());
  window.addEventListener('blur', pause);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  window.addEventListener('keydown', event => { if (event.code === 'Escape') pause(); });
  renderDigits(find('#timer'), '00:45');
  renderDigits(find('#score'), 0);
  begin();
  return {
    get playing() { return state === 'playing'; },
    read: () => joystick.read(),
    requestSwat,
    recordSwat: ids => achievements.recordSwat(ids),
    tick() {
      if (state !== 'playing') return;
      const seconds = timer.tick(performance.now());
      renderDigits(find('#timer'), formatRoundTime(seconds));
      find('.timer-panel').setAttribute('aria-label', `Time remaining ${seconds} seconds`);
      const final = find('#final-countdown');
      final.hidden = seconds > 10 || seconds <= 0;
      if (!final.hidden) renderDigits(final, seconds);
      if (state !== 'playing') return;
      for (const target of orderedTargets) {
        scoringTarget=target;
        // A carrier is cleared once its entire footprint leaves the table, even if a chair catches it.
        // Detached contents, puddles and fragments are not part of this roster.
        const bounds = target.body && (target.readBounds ? target.readBounds() : targetBounds.setFromObject(target.object, true));
        let offSurface = bounds && (tableShape
          ? hasLeftRectangularTable(bounds, tableHeight, tableShape)
          : hasLeftRoundTable(bounds, tableHeight, tableRadius));
        if(level===2 && target.body && !protectedIds.has(target.id))
          offSurface=bodyHasLeftRoundTable(target.body,tableHeight,tableRadius) ?? offSurface;
        if(protectedIds.has(target.id)){if(offSurface)scorer.notifyProtectedFall(target.id);continue;}
        if (target.cleared || offSurface) scorer.notifyFallen(target.id, timer.elapsedMs);
        else if (target.body) {
          const q = target.body?.rotation() ?? target.object.quaternion;
          const up = 1 - 2 * (q.x*q.x + q.z*q.z);
          if (up < Math.cos(Math.PI / 3)) scorer.notifyToppled(target.id);
        }
      }
      const remaining = scorer.comboRemainingMs(timer.elapsedMs);
      find('#combo-clock').hidden = remaining <= 0;
      find('#combo-clock strong').textContent='COMBO ×'+scorer.snapshot().comboCount;
      find('#combo-clock span').style.width = `${100*remaining/COMBO_WINDOW_MS}%`;
    },
  };
}
