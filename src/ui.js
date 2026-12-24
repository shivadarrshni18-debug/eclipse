export function createUI() {
  const $ = id => document.getElementById(id);
  const screens = ["menu-screen","game-screen","result-screen"];
  function show(name) { screens.forEach(id => $(id).classList.toggle("active", id === name)); window.scrollTo({top:0,behavior:"smooth"}); }
  function text(id,value) { $(id).textContent = value; }
  function formatTime(ms) { const seconds=Math.floor(ms/1000); return String(Math.floor(seconds/60)).padStart(2,"0")+":"+String(seconds%60).padStart(2,"0"); }
  function setLevel(level) { text("level-kicker",level.subtitle); text("level-title",level.name); text("ratio-readout",level.targetRatio); text("objective-text",level.description); }
  function updateHud(state,level) {
    text("alignment-readout",Math.round(state.alignment*100)+"%");
    text("timer-readout",formatTime(state.elapsed)); text("attempt-readout",state.attempts);
    text("live-status",state.feedback || "Puzzle in progress");
  }
  function showResult(state,level) {
    text("result-title",state.levelId===2?"SOLAR RESONANCE ACHIEVED":"RESONANCE ACHIEVED");
    text("result-copy","Every string is aligned. The observatory is stable.");
    text("result-accuracy",Math.round(state.alignment*100)+"%");
    text("result-time",formatTime(state.elapsed)); show("result-screen");
  }
  return { $,show,text,formatTime,setLevel,updateHud,showResult };
}
