import { LEVELS } from "./levels.js";
import { createGameState, resetGameState } from "./state.js";
import { moveNode, getAlignment, isSolved, hasChargeConflict, updateHazards, nodeInHazard } from "./mechanics.js";
import { createRenderer } from "./renderer.js";
import { attachInput } from "./input.js";
import { createAudio } from "./audio.js";
import { loadProgress, saveLevelComplete } from "./storage.js";
import { createUI } from "./ui.js";

const canvas=document.getElementById("game-canvas"), ui=createUI(), renderer=createRenderer(canvas), audio=createAudio();
let selectedLevel=0, level=LEVELS[0], state=null, lastFrame=0, animation=0, gameRunning=false;

function selectLevel(index) {
  const progress=loadProgress();
  selectedLevel=Math.max(0,Math.min(LEVELS.length-1,index));
  document.querySelectorAll(".level-card").forEach((card,i)=>card.classList.toggle("selected",i===selectedLevel));
  document.querySelectorAll(".level-card").forEach((card,i)=>card.disabled=i===1 && progress.unlocked<1);
  document.getElementById("start-button").disabled=selectedLevel===1 && progress.unlocked<1;
}
function startGame() {
  level=LEVELS[selectedLevel]; state=createGameState(level); gameRunning=true;
  ui.setLevel(level); ui.show("game-screen"); lastFrame=performance.now();
  cancelAnimationFrame(animation); animation=requestAnimationFrame(loop); canvas.focus();
}
function loop(now) {
  if(!gameRunning || !state) return;
  const delta=Math.min((now-lastFrame)/1000,.04); lastFrame=now; state.elapsed=now-state.startedAt;
  if(level.id===2) updateHazards(state,level,delta);
  state.alignment=getAlignment(state,level);
  renderer.draw(state,level,state.elapsed); ui.updateHud(state,level);
  if(level.timeLimit>0 && state.elapsed>=level.timeLimit*1000) {
    state.failed=true; state.feedback="The solar window has closed. Try the level again.";
    gameRunning=false; cancelAnimationFrame(animation); ui.showResult(state,level); return;
  }
  animation=requestAnimationFrame(loop);
}
function onMove(id,x) {
  if(!state || state.completed || state.failed) return;
  moveNode(state,id,x); state.alignment=getAlignment(state,level);
  state.feedback="Node "+id+" moved"; audio.move();
}
function onSelect(id) { if(state) state.selectedNodeId=id; }
function checkAlignment() {
  if(!state || state.failed) return;
  state.attempts++;
  if(hasChargeConflict(state)) { state.feedback="Charge conflict: separate identical charges across rails."; ui.updateHud(state,level); return; }
  if(level.id===2 && state.rails.some(rail=>rail.nodes.some(node=>nodeInHazard(node,state)))) { state.feedback="A node is inside the moving penumbra. Wait for a clear field."; ui.updateHud(state,level); return; }
  if(isSolved(state,level)) {
    state.completed=true; state.alignment=1; state.feedback="Resonance achieved."; gameRunning=false; cancelAnimationFrame(animation);
    renderer.draw(state,level,state.elapsed); saveLevelComplete(level.id); audio.success(); ui.showResult(state,level); selectLevel(selectedLevel);
  } else {
    state.feedback="Not aligned yet. Follow the ratio markers and try again."; ui.updateHud(state,level);
  }
}
function reset() { if(!state)return; state=resetGameState(level); state.startedAt=performance.now(); state.feedback="Level reset."; }
function backToMenu() { gameRunning=false; cancelAnimationFrame(animation); ui.show("menu-screen"); selectLevel(selectedLevel); }
document.querySelectorAll(".level-card").forEach(card=>card.addEventListener("click",()=>selectLevel(Number(card.dataset.level))));
document.getElementById("start-button").addEventListener("click",startGame);
document.getElementById("exit-button").addEventListener("click",backToMenu);
document.getElementById("reset-button").addEventListener("click",reset);
document.getElementById("check-button").addEventListener("click",checkAlignment);
document.getElementById("next-button").addEventListener("click",()=>{
  if(state?.failed) { startGame(); return; }
  if(level.id===1) { selectLevel(1); startGame(); } else backToMenu();
});
document.getElementById("menu-button").addEventListener("click",backToMenu);
document.getElementById("sound-toggle").addEventListener("click",event=>{const on=audio.toggle();event.currentTarget.setAttribute("aria-pressed",String(on));event.currentTarget.textContent=on?"♫":"♪";});
attachInput(canvas,()=>state,onMove,onSelect,checkAlignment);
if("serviceWorker" in navigator) window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
document.getElementById("show-instructions").addEventListener("click",()=>document.getElementById("instructions-title").scrollIntoView({behavior:"smooth",block:"center"}));
selectLevel(0);
