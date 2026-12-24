import { strict as assert } from "node:assert";
import { createGameState } from "../src/state.js";
import { moveNode, getAlignment, isSolved, hasChargeConflict } from "../src/mechanics.js";
import { LEVELS } from "../src/levels.js";

const level=LEVELS[0], state=createGameState(level);
assert.equal(hasChargeConflict(state),false,"opposite charges on separate rails are valid");
moveNode(state,"A",level.rails[0].target);
moveNode(state,"B",level.rails[1].target);
assert.equal(getAlignment(state,level),1,"exact targets produce full alignment");
assert.equal(isSolved(state,level),true,"exact targets solve the tutorial");
const conflict=createGameState(level);
conflict.rails[0].nodes.push({id:"X",x:.5,charge:1});
assert.equal(hasChargeConflict(conflict),true,"matching charges cannot share a rail");
console.log("Mechanics checks passed.");
