// Renderiza os templates de identificação e negociação para cada contexto em /contextos.
// Uso (na raiz do repositório): npm install handlebars && node scripts/render.js
const fs = require("fs");
const path = require("path");
const Handlebars = require("handlebars");

const root = path.resolve(__dirname, "..");

Handlebars.registerHelper("ifCond", function (a, op, b, options) {
  const ops = {
    "==": a == b,
    "!=": a != b,
    ">": a > b,
    ">=": a >= b,
    "<": a < b,
    "<=": a <= b,
  };
  if (!(op in ops)) throw new Error(`Operador não suportado: ${op}`);
  return ops[op] ? options.fn(this) : options.inverse(this);
});

const etapas = ["1-identificacao", "2-negociacao"];
const contextos = fs
  .readdirSync(path.join(root, "contextos"))
  .filter((f) => f.endsWith(".json"));

for (const etapa of etapas) {
  const dir = path.join(root, "entregas", etapa);
  const template = Handlebars.compile(
    fs.readFileSync(path.join(dir, "template.hbs"), "utf8"),
    { noEscape: true }
  );
  for (const arquivo of contextos) {
    const ctx = JSON.parse(fs.readFileSync(path.join(root, "contextos", arquivo), "utf8"));
    const saida = template(ctx).replace(/\n{3,}/g, "\n\n");
    const nome = `prompt_${ctx.firstName.toLowerCase()}.md`;
    fs.writeFileSync(path.join(dir, nome), saida);
    console.log(`${etapa}/${nome}`);
  }
}
