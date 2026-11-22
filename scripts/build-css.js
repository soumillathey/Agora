const { Scanner } = require("@tailwindcss/oxide");
const { compile } = require("@tailwindcss/node");
const fs = require("fs");
const path = require("path");

async function build() {
  const root = path.resolve(__dirname, "..");
  const scanner = new Scanner({
    sources: [{ base: root, pattern: "src/**/*.{tsx,ts,jsx,js,html}", negated: false }]
  });
  const candidates = scanner.scan();
  console.log(`Scanned ${candidates.length} utility candidates.`);

  const rawCss = fs.readFileSync(path.join(root, "src/app/tailwind-base.css"), "utf8");
  const compiler = await compile(rawCss, { base: root, onDependency: () => {} });
  const compiled = compiler.build(candidates);

  fs.writeFileSync(path.join(root, "src/app/globals.css"), compiled);
  console.log(`Successfully compiled Tailwind CSS (${compiled.length} bytes) to src/app/globals.css`);
}

build().catch(err => {
  console.error(err);
  process.exit(1);
});
