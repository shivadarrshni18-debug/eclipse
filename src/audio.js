export function createAudio() {
  let context = null, enabled = false;
  function tone(frequency = 440, duration = .12) {
    if (!enabled) return;
    try {
      context ||= new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = context.createOscillator(), gain = context.createGain();
      oscillator.type = "sine"; oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(.045, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(.001, context.currentTime + duration);
      oscillator.connect(gain); gain.connect(context.destination);
      oscillator.start(); oscillator.stop(context.currentTime + duration);
    } catch { /* Audio is an optional enhancement. */ }
  }
  return { toggle() { enabled = !enabled; return enabled; }, move() { tone(420,.06); }, success() { tone(660,.22); setTimeout(()=>tone(880,.28),130); }, get enabled(){return enabled;} };
}
