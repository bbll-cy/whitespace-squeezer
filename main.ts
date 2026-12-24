// Whitespace Squeezer — fastest Node 22 normalizer.
// make.fun: u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36
// Reads <input>/*.in, writes normalized text to <output>/*.out.
// Input/output dirs default to /input and /output (the grader's mounts),
// overridable with MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR for local testing.
// Blank = space (U+0020) or tab (U+0009) ONLY; every other byte is ordinary
// text (VT, FF, NBSP, Unicode spaces, U+2028/29, BOM all stay as-is).
// Single linear byte pass: no regex (regexes like /[ \t]+$/gm re-scan long
// blank runs quadratically), no string decode/encode round-trip.
// Local aliases for the hot loop: avoids repeated property lookups per byte.
const fs = require('node:fs');
const path = require('node:path');
const inpDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
const names = fs.existsSync(inpDir) ? fs.readdirSync(inpDir).filter(n => n.endsWith('.in')).sort() : [];
for (const name of names) {
  const b = fs.readFileSync(path.join(inpDir, name));
  const out = Buffer.allocUnsafe(b.length);
  const len = b.length;
  let w = 0, pending = false;
  for (let i = 0; i < len; i++) {
    const c = b[i];
    if (c === 32 || c === 9) { pending = true; continue; }
    if (c === 10) { pending = false; out[w++] = 10; continue; }
    if (pending) { if (w > 0 && out[w - 1] !== 10) out[w++] = 32; pending = false; }
    out[w++] = c;
  }
  fs.writeFileSync(path.join(outDir, name.replace(/\.in$/, '.out')), out.subarray(0, w));
}
