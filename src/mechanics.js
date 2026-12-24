import { getNodes } from "./state.js";
export function clamp(value, min = 0.04, max = 0.96) { return Math.max(min, Math.min(max, value)); }
export function moveNode(state, nodeId, x) {
  for (const rail of state.rails) {
    const node = rail.nodes.find(item => item.id === nodeId);
    if (node) { node.x = clamp(x); return true; }
  }
  return false;
}
export function getAlignment(state, level) {
  const nodes = getNodes(state);
  if (!nodes.length) return 0;
  const totalError = nodes.reduce((sum, node) => sum + Math.abs(node.x - state.rails[node.railIndex].target), 0);
  return Math.max(0, 1 - totalError / (nodes.length * level.tolerance * 2.5));
}
export function hasChargeConflict(state) {
  return state.rails.some(rail => {
    const charges = rail.nodes.map(node => node.charge);
    return charges.some((charge, index) => charges.indexOf(charge) !== index);
  });
}
export function isSolved(state, level) {
  if (hasChargeConflict(state)) return false;
  return getNodes(state).every(node => Math.abs(node.x - state.rails[node.railIndex].target) <= level.tolerance);
}
export function updateHazards(state, level, delta) {
  state.hazards.forEach((hazard, index) => {
    const definition = level.hazards[index];
    hazard.x += definition.speed * delta;
    if (hazard.x < .08 || hazard.x + hazard.width > .92) definition.speed *= -1;
  });
}
export function nodeInHazard(node, state) {
  return state.hazards.some(hazard => node.x >= hazard.x && node.x <= hazard.x + hazard.width);
}
