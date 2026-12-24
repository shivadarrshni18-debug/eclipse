export function createGameState(level) {
  return {
    levelId: level.id, startedAt: performance.now(), elapsed: 0, attempts: 0,
    completed: false, failed: false, selectedNodeId: null, feedback: "",
    rails: level.rails.map(rail => ({ y: rail.y, target: rail.target, nodes: rail.nodes.map(node => ({ ...node })) })),
    hazards: level.hazards.map(hazard => ({ ...hazard }))
  };
}
export function resetGameState(level) { return createGameState(level); }
export function getNodes(state) {
  return state.rails.flatMap((rail, railIndex) => rail.nodes.map(node => ({ ...node, railIndex, railY: rail.y })));
}
