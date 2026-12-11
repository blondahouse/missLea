// Fixed, replaceable, direct providers; no runtime-supplied URL/model/key.
const CF = "@cf/google/gemma-4-26b-a4b-it";
const GEMINI_MODELS = new Set(["gemini-3.5-flash-lite","gemini-3.1-flash-lite"]);
const GEMINI_BASE = "https://generativelanguage.googleapis.com/v1beta/models/";
export const enabledRoutes = env => [
  ...(env.FREE_CLOUDFLARE_VERIFIED === "yes" && env.AI ? ["cloudflare"] : []),
  ...(env.FREE_GEMINI_VERIFIED === "yes" && typeof env.GEMINI_FREE_KEY === "string" &&
    env.GEMINI_FREE_KEY.length >= 24 && GEMINI_MODELS.has(env.GEMINI_FREE_MODEL) ? ["gemini"] : [])
];
export async function fetchTimed(url, init, f=fetch) {
  return f(url,{...init,redirect:"error",signal:AbortSignal.timeout(12_000)});
}
export async function inferRoute(route, env, system, context, f=fetch) {
  if(!enabledRoutes(env).includes(route)) return {code:"unavailable"};
  try {
    if(route === "cloudflare") {
      let timer;
      try {
        const result = await Promise.race([
          env.AI.run(CF,{
            messages:[{role:"system",content:system},{role:"user",content:context}],
            max_completion_tokens:384,response_format:{type:"json_object"},
            chat_template_kwargs:{enable_thinking:false}
          }),
          new Promise((_, reject) => {timer=setTimeout(()=>reject(Error("route_timeout")),12_000);})
        ]);
        return {raw:result?.response??result?.choices?.[0]?.message?.content,code:"ok"};
      } catch(e) {
        return {code:e?.status===429?"quota":"unavailable"};
      } finally {clearTimeout(timer);}
    }
    const response = await fetchTimed(GEMINI_BASE+env.GEMINI_FREE_MODEL+":generateContent",{
      method:"POST",
      headers:{"x-goog-api-key":env.GEMINI_FREE_KEY,"content-type":"application/json"},
      body:JSON.stringify({systemInstruction:{parts:[{text:system}]},
        contents:[{role:"user",parts:[{text:context}]}],
        generationConfig:{responseMimeType:"application/json",maxOutputTokens:384,
          thinkingConfig:{thinkingLevel:"minimal"}}})
    },f);
    if(response.status === 429) return {code:"quota"};
    if(!response.ok) return {code:"unavailable"};
    const parts = (await response.json())?.candidates?.[0]?.content?.parts;
    return {raw:parts?.filter(p=>p.thought!==true).map(p=>p.text??"").join(""),code:"ok"};
  } catch {return {code:"unavailable"};}
}
