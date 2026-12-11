// Local workerd harness only: not bundled in the production Worker.
import worker,{FirstDemo} from "../../src/first_demo.mjs";

export class DemoFixture extends FirstDemo {
  constructor(ctx,env) {
    super(ctx,{...env,AI:{run:async()=>({response:'{"action":"none"}'})}});
  }
  async expediteForFixture() {
    await this.mutate((state,now)=>{
      state.nextAt=now+50;
      return {alarm:state.nextAt,value:null};
    });
    return true;
  }
  async removeAlarmForFixture() {
    await this.ctx.storage.deleteAlarm();
    return true;
  }
}
export default worker;
