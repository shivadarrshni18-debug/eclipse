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
    const failed=Boolean(state.failed);
    text("result-title",failed?"SOLAR WINDOW MISSED":state.levelId===2?"SOLAR RESONANCE ACHIEVED":"RESONANCE ACHIEVED");
    text("result-copy",failed?"The shadow cycle ended before the strings were aligned. Restart the level and try a new timing.":"Every string is aligned. The observatory is stable.");
    text("result-accuracy",Math.round(state.alignment*100)+"%");
    text("result-time",formatTime(state.elapsed));
    text("next-button",failed?"↻ TRY AGAIN":state.levelId===1?"CONTINUE →":"RETURN TO MENU");
    show("result-screen");
  }
  return { $,show,text,formatTime,setLevel,updateHud,showResult };
}
