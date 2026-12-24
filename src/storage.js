const KEY = "eclipse-monochord-progress-v1";
export function loadProgress() {
  try { return JSON.parse(localStorage.getItem(KEY) || '{"unlocked":0,"completed":[]}'); }
  catch { return { unlocked: 0, completed: [] }; }
}
export function saveLevelComplete(levelId) {
  const progress = loadProgress();
  if (!progress.completed.includes(levelId)) progress.completed.push(levelId);
  progress.unlocked = Math.max(progress.unlocked, Math.min(1, levelId));
  try { localStorage.setItem(KEY, JSON.stringify(progress)); } catch { /* Private browsing may block storage. */ }
  return progress;
}
