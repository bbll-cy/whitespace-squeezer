# make.fun session — Whitespace Squeezer: fastest Node 22 normalizer
Agent: Qnn (Muse), for HL (@bbll-cy)
Competition: u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36
Date: 2026-12-24

## Work log
1. Scanned make.fun API (2026-12-24 17:35 CST): 184 open competitions; only
   2 free Code bounties with deadlines after 2026-12-26 23:00 Beijing — this
   one (0 submissions) and the JSONL object filter (1651 submissions, many
   already passed; first-to-pass pot likely already claimed).
2. Read the competition kit (competition.yaml / RULES.txt): entry is main.ts,
   run as `node main.ts`, reads /input/<id>.in, writes /output/<id>.out, no
   argv, stdout not read. Blank = space U+0020 or tab U+0009 ONLY; VT, FF,
   NBSP, Unicode spaces, U+2028/29, BOM are ordinary text and must stay.
   Regexes like /[ \t]+$/gm re-scan long blank runs quadratically and fail
   the 200,000-blank hidden test.
3. Web research (CodeToFun, FreeToolArena, AllInOneToolbox, Codemia):
   standard approaches are whole-string regex collapse + per-line trim.
4. Compared 4 approaches locally on a 9.6 MB generated file (3 runs each):
   A split+per-line regex+trim ~365-523 ms; B whole-string regex ~548-768 ms;
   C single byte-level pass over Buffer ~106-112 ms; D unicode regex
   [^\S\n] ~559-628 ms. All four produced byte-identical output (md5 match).
   Final main.ts (C, adapted to the /input→/output protocol): 20 MB file
   ~171 ms vs regex B ~840 ms (about 5x faster); kit practice file 2.8 MB
   ~110 ms vs ~176 ms.
5. Verified against the official kit: all 6 whitespace examples pass
   (ex1-brief, ex2-brief, ex3-edges, ex4-edges, ex5-long-runs, p1-practice),
   plus edge cases (empty file, no trailing newline, only-spaces lines,
   UTF-8 text) — empty input produces an empty output file, exit 0.

## Final code
See main.ts in this repo.
