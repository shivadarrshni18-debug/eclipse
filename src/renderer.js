const COLORS = { line: "rgba(158,180,235,.35)", glow: "#70e8ed", text: "#aab5d6", gold: "#f5c978" };
export function createRenderer(canvas) {
  const ctx = canvas.getContext("2d");
  let width = 0, height = 0, dpr = 1;
  function resize() {
    const rect = canvas.getBoundingClientRect(); dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width; height = rect.height; canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function draw(state, level, time) {
    if (!width) resize();
    ctx.clearRect(0, 0, width, height);
    const left = width * .09, right = width * .91, span = right - left;
    const xAt = x => left + x * span;
    const yAt = y => height * y;
    const bg = ctx.createRadialGradient(width / 2, height / 2, 10, width / 2, height / 2, width * .7);
    bg.addColorStop(0, "#17203c"); bg.addColorStop(1, "#0b1022"); ctx.fillStyle = bg; ctx.fillRect(0, 0, width, height);
    for (let i = 0; i < 45; i++) {
      const x = (i * 97.3 % width), y = (i * 53.7 % height);
      ctx.fillStyle = "rgba(220,232,255,.28)"; ctx.fillRect(x, y, 1.2, 1.2);
    }
    state.hazards.forEach((hazard, index) => {
      const hx = xAt(hazard.x), hw = hazard.width * span;
      const gradient = ctx.createLinearGradient(hx, 0, hx + hw, 0);
      gradient.addColorStop(0, "rgba(156,139,255,0)"); gradient.addColorStop(.5, "rgba(156,139,255,.16)"); gradient.addColorStop(1, "rgba(156,139,255,0)");
      ctx.fillStyle = gradient; ctx.fillRect(hx, 0, hw, height);
      ctx.fillStyle = "rgba(190,178,255,.65)"; ctx.font = "8px system-ui"; ctx.fillText("PENUMBRA", hx + 4, 18 + index * 12);
    });
    state.rails.forEach((rail, railIndex) => {
      const y = yAt(rail.y), targetX = xAt(rail.target);
      ctx.strokeStyle = "rgba(112,232,237,.12)"; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(left,y); ctx.lineTo(right,y); ctx.stroke();
      ctx.strokeStyle = COLORS.line; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(left,y); ctx.lineTo(right,y); ctx.stroke();
      ctx.setLineDash([4,6]); ctx.strokeStyle = "rgba(245,201,120,.55)"; ctx.beginPath(); ctx.moveTo(targetX,y-34); ctx.lineTo(targetX,y+34); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = COLORS.gold; ctx.font = "10px system-ui"; ctx.textAlign = "center"; ctx.fillText("RATIO MARK", targetX, y - 43);
      ctx.fillStyle = COLORS.text; ctx.textAlign = "left"; ctx.font = "9px system-ui"; ctx.fillText("STRING 0" + (railIndex+1), left, y - 24);
      rail.nodes.forEach(node => {
        const x = xAt(node.x), selected = state.selectedNodeId === node.id;
        ctx.save(); ctx.shadowBlur = selected ? 28 : 18; ctx.shadowColor = node.color;
        ctx.fillStyle = node.color; ctx.beginPath(); ctx.arc(x,y,selected?12:9,0,Math.PI*2); ctx.fill();
        ctx.shadowBlur = 0; ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x,y,selected?17:14,0,Math.PI*2); ctx.stroke();
        ctx.fillStyle = "#09101d"; ctx.font = "bold 9px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(node.charge > 0 ? "+" : "−",x,y);
        ctx.restore();
        ctx.fillStyle = node.color; ctx.font = "9px system-ui"; ctx.textAlign = "center"; ctx.fillText(node.id,x,y+29);
      });
    });
    ctx.fillStyle = "rgba(170,185,220,.65)"; ctx.font = "9px system-ui"; ctx.textAlign = "left"; ctx.fillText("UMBRA / PENUMBRA FIELD", 14, height - 12);
    if (level.id === 2) { ctx.textAlign = "right"; ctx.fillText("FIELD CYCLE " + (Math.floor(time/1000)%99).toString().padStart(2,"0"), width-14, height-12); }
  }
  resize(); window.addEventListener("resize", resize);
  return { draw, resize };
}
