export const LEVELS = [
  {
    id: 1, name: "First Resonance", subtitle: "LEVEL 01 / TRAINING", difficulty: "EASY",
    description: "Drag each node to its glowing ratio marker. Keep the two charges on separate rails.",
    targetRatio: "1 : 2", tolerance: 0.035, timeLimit: 0,
    rails: [
      { y: .34, target: .333, nodes: [{ id: "A", x: .18, charge: 1, color: "#70e8ed" }] },
      { y: .68, target: .667, nodes: [{ id: "B", x: .82, charge: -1, color: "#f5c978" }] }
    ], hazards: []
  },
  {
    id: 2, name: "Penumbra Drift", subtitle: "LEVEL 02 / SOLAR FINALE", difficulty: "ADVANCED",
    description: "The penumbra is drifting. Align both monochords precisely before the 90-second solar window closes. Avoid moving shadow fields.",
    targetRatio: "2 : 3", tolerance: 0.022, timeLimit: 90,
    rails: [
      { y: .31, target: .4, nodes: [{ id: "C", x: .15, charge: 1, color: "#70e8ed" }, { id: "D", x: .86, charge: -1, color: "#f5c978" }] },
      { y: .69, target: .6, nodes: [{ id: "E", x: .84, charge: 1, color: "#9c8bff" }] }
    ],
    hazards: [{ x: .25, width: .13, speed: .11, phase: 0 }, { x: .72, width: .1, speed: -.08, phase: 1.7 }]
  }
];
