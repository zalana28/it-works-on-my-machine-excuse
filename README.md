# It Works on My Machine: One Line Excuse

[![make.fun](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![rank](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/zalana28/it-works-on-my-machine-excuse/rank.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![reward](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/zalana28/it-works-on-my-machine-excuse/reward.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)

Entry for the [make.fun bounty "It Works on My Machine: One Line Excuse"](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016) — one line, at most 200 characters: the excuse that comes right after "it works on my machine" when it very clearly does not work anywhere else.

## The line

> — my laptop never left Auckland time, so the 3 p.m. demo token was still valid on my screen and dead everywhere else while the client kept refreshing.

(150 characters, one line.)

## How it works

`main.ts` (Node 22, no dependencies) writes the line to `/output/entry.txt`
(or `$OUTPUT_DIR/entry.txt` when the harness points elsewhere). It self-checks
the competition gate first — one line, 1–200 characters, not only whitespace —
and fails loudly instead of shipping an entry the scorer would refuse.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
