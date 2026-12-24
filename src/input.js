export function attachInput(canvas, stateRef, onMove, onSelect, onCheck) {
  let dragging = null;
  function coordinates(event) {
    const rect = canvas.getBoundingClientRect();
    return { x: (event.clientX - rect.left) / rect.width, y: (event.clientY - rect.top) / rect.height };
  }
  function down(event) {
    const point = coordinates(event), state = stateRef();
    const nodes = state.rails.flatMap(rail => rail.nodes.map(node => ({...node, y:rail.y})));
    const hit = nodes.find(node => Math.hypot((node.x-point.x)*canvas.clientWidth, (node.y-point.y)*canvas.clientHeight) < 30);
    if (hit) { dragging = hit.id; onSelect(hit.id); canvas.setPointerCapture(event.pointerId); event.preventDefault(); }
  }
  function move(event) {
    if (!dragging) return;
    const point = coordinates(event); onMove(dragging, point.x); event.preventDefault();
  }
  function up() { dragging = null; }
  canvas.addEventListener("pointerdown", down); canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);
  canvas.addEventListener("keydown", event => {
    const state = stateRef();
    if (event.key === "Enter") { onCheck(); event.preventDefault(); return; }
    const nodes = state.rails.flatMap(rail => rail.nodes);
    if (!nodes.length) return;
    let index = nodes.findIndex(node => node.id === state.selectedNodeId);
    if (index < 0) index = 0;
    if (event.key === "Tab" && !state.selectedNodeId) { onSelect(nodes[0].id); return; }
    if (["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(event.key)) {
      const step = event.shiftKey ? .025 : .008;
      const node = nodes[index]; onSelect(node.id);
      if (event.key === "ArrowLeft" || event.key === "ArrowDown") onMove(node.id,node.x-step);
      else onMove(node.id,node.x+step);
      event.preventDefault();
    }
  });
}
