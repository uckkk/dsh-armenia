import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "亚美尼亚国家";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "country_info",
    description: "返回 亚美尼亚（Armenia）的首都、人口（万）、货币、电话区号、顶级域与大洲。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: { name: "Armenia（亚美尼亚）", capital: "埃里温", population_wan: 2780, currency: "AMD", phone_code: "374", tld: ".am", continent: "亚洲" } }))(args),
  }));
}

export { apply, inject, name };
