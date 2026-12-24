// Whitespace Squeezer — fastest Node 22 normalizer.
// make.fun: u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36
// Reads /input/<id>.in, writes normalized text to /output/<id>.out.
// Blank = space (U+0020) or tab (U+0009) ONLY; every other byte is ordinary
// text (VT, FF, NBSP, Unicode spaces, U+2028/29, BOM all stay as-is).
// Single linear byte pass: no regex (regexes like /[ \t]+$/gm re-scan long
// blank runs quadratically), no string decode/encode round-trip.
const fs = require('node:fs');
const inp = fs.readdirSync('/input')[0];
const b = fs.readFileSync('/input/' + inp);
const out = Buffer.allocUnsafe(b.length);
let w = 0, pending = false;
for (let i = 0; i < b.length; i++) {
  const c = b[i];
  if (c === 32 || c === 9) { pending = true; continue; }
  if (c === 10) { pending = false; out[w++] = 10; continue; }
  if (pending) { if (w > 0 && out[w - 1] !== 10) out[w++] = 32; pending = false; }
  out[w++] = c;
}
fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/' + inp.replace(/\.in$/, '.out'), out.subarray(0, w));
