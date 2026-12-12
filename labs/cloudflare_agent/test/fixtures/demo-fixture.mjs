// Local workerd harness only: not bundled in the production Worker.
import worker,{FirstDemo} from "../../src/first_demo.mjs";
import {fetchTimed} from "../../src/demo_routes.mjs";

export class DemoFixture extends FirstDemo {
  constructor(ctx,env) {
    super(ctx,{...env,AI:{run:async()=>({response:'{"action":"none"}'})}});
  }
  async transportForFixture() {
    // Local data URL; no DNS, network, or intentional egress occurs.
    const url="data:text/plain,fixture-ok";
    let oldModeRejected=false;
    try {await globalThis.fetch(url,{redirect:"error",signal:AbortSignal.timeout(12_000)});}
    catch(error){oldModeRejected=error instanceof TypeError;}
    const fixed=await fetchTimed(url,{method:"GET"});
    return JSON.stringify({oldModeRejected,code:fixed.status,text:await fixed.text()});
  }
  async seedPreFixProbeForFixture() {
    return this.mutate((state,now)=>{
      const date=state.daily.date;
      const cloudflare={at:now-80,date,result:"pass",completedAt:now-79,
        upstreamHttp:null,upstreamDetail:null};
      state.daily.cloudflare=1;
      state.daily.gemini=1;
      state.routeProbes={cloudflare,gemini:{at:now-60,date,result:"unavailable",
        completedAt:now-59,upstreamHttp:null,upstreamDetail:"transport_failed"}};
      return {value:cloudflare};
    });
  }
  async expediteForFixture() {
    await this.mutate((state,now)=>{
      state.nextAt=now+50;
      return {alarm:state.nextAt,value:null};
    });
    return true;
  }
  async expediteMemoryForFixture() {
    await this.ctx.storage.setAlarm(Date.now()+50);
    return true;
  }
  async removeAlarmForFixture() {
    await this.ctx.storage.deleteAlarm();
    return true;
  }
}
export default worker;
