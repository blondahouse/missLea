// Pre-start fixture. The fixed ID cannot collide with a runtime UUID.
import {createMemoryManager} from "../../living_memory/src/manager.mjs";
import {createD1MemoryStore} from "../../living_memory/src/d1.mjs";

const ID = "first-demo-commissioning-fixture";
const ORIGINAL = "demofixtureamber";
const REVISED = "demofixtureindigo";

export async function memoryCheckStep(db, step) {
  const memory = createMemoryManager(createD1MemoryStore(db), {makeId:()=>ID});
  const found = async text => (await memory.recall({situation:text})).records.find(record=>record.id===ID);
  const existing = await memory.read(ID);
  if(step==="write") {
    // Replace a fixture from an earlier failed check before a fresh pass.
    if(existing) await db.prepare("DELETE FROM living_memory WHERE id=?").bind(ID).run();
    await memory.remember({kind:"experience",content:ORIGINAL});
    return "revise";
  }
  if(step==="revise") {
    if(existing?.revision!==2) {
      if((await found(ORIGINAL))?.revision!==1) throw Error("fixture_recall_failed");
      await memory.revise(ID,1,{content:REVISED});
    }
    if((await found(REVISED))?.revision!==2) throw Error("fixture_revision_failed");
    return "read";
  }
  if(step==="read") {
    if(!existing || (await found(REVISED))?.revision!==2) throw Error("fixture_readback_failed");
    return "cleanup";
  }
  if(step==="cleanup") {
    await db.prepare("DELETE FROM living_memory WHERE id=?").bind(ID).run();
    if(await memory.read(ID) || await found(REVISED)) throw Error("fixture_cleanup_failed");
    return "passed";
  }
  throw Error("invalid_memory_check_step");
}
