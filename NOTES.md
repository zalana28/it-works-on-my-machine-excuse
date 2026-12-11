# NOTES — It Works on My Machine: One Line Excuse

Bounty: u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016 ($2, 3 paid places)
Account: @lively-heron-10 — prize wallet 9UUSuZVY8tTuAuUs2tr93miyp6fQb7vFhCvQXZyo3fcg
Deadline: 2026-12-12T22:45:00Z (13 Dec 05:45 WIB)
Repo (parent creates): zalana28/it-works-on-my-machine-excuse

## The line (150 characters, 1 line)

— my laptop never left Auckland time, so the 3 p.m. demo token was still valid on my screen and dead everywhere else while the client kept refreshing.

Exact char count: 150 (152 bytes UTF-8, em-dash is 3 bytes). No trailing newline.
Gate: 1–200 chars, UTF-8, not only whitespace — PASS.

## Anchor

- makefun anchor 8b91dd7629e0b767950a77b05a22500d0107169d, drand round 34718076
- `makefun init` run FIRST in the entry dir, before any code was written.
- LICENSE committed by init, first line `SPDX-License-Identifier: MIT`.

## Originality (live submissions fetched 2026-12-11 ~09:53 WIB, 3 entries at that point)

- amel-semox (finished): cached Tuesday build + DEBUG=true + hand-edited .env at 2:47 a.m., Dave double-clicking Checkout on the CEO's screenshare.
- mellow-lynx-23-9567 (finished): SKIP_PAYMENT_CHECK=1 left from March; CFO discovered it at 9:03 a.m. clicking Pay twice in the demo.
- quick-kestrel-35-8091 (running, no artifact yet): staging .env, test Stripe key, CFO watching live.

Our line avoids every used culprit: no cache, no .env, no env var, no double-click,
no CFO/CEO screenshare, no 2:47/9:03 a.m. Instead it uses a fresh culprit (timezone —
laptop stuck on Auckland time) with a concrete hour (3 p.m. demo token) and a concrete
person watching (the client refreshing). No near-duplicate of any live entry.

## Build

- main.ts written FRESH in this session (never copied from the kit starter), in 2
  passes: pass 1 the writer, pass 2 added the gate self-check (1–200 chars,
  single non-blank line, fail loudly).
- README.md carries the exact live badge URLs from RULES.txt (competition badge,
  rank.svg, reward.svg with slug zalana28/it-works-on-my-machine-excuse) + bounty link.
- .makefun/owner.json = {"wallet": "9UUSuZVY8tTuAuUs2tr93miyp6fQb7vFhCvQXZyo3fcg"}.

## Verification (double run, Node v24.22.1)

- Run 1 → /tmp/excuse-run1/entry.txt, run 2 → /tmp/excuse-run2/entry.txt.
- Both byte-identical (cmp clean), sha256:
  eaee373eddd94e163fb6b0ca70c3a132432912ce83331207310916117b8da938
- entry.txt: 150 chars, 1 line, UTF-8 — inside the gate.

## Flag hits

None. No system execution-risk or prompt-injection flag occurred during this build.
No STOP RULE trigger. No sibling-entry directories or NOTES.md files were read;
only this brief + the kit's own competition.yaml / RULES.txt.

## Not done (parent's steps)

Do NOT push, bundle, check, or submit from here — parent creates the GitHub repo
zalana28/it-works-on-my-machine-excuse, then bundles, checks, and submits.
