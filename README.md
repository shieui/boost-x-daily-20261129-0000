# boost-x-daily-20261129-0000

[![make.fun · boost-x-daily-20261129-0000](https://make.fun/badge/boost-x-daily-20261129-0000.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![rank](https://make.fun/badge/boost-x-daily-20261129-0000/shieui/boost-x-daily-20261129-0000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![reward](https://make.fun/badge/boost-x-daily-20261129-0000/shieui/boost-x-daily-20261129-0000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)

Entry for make.fun's "Boost make.fun's newest posts on X" bounty. Up to four
posts of our own on X, each quoting or directly replying to a different one of
@makefunai's newest posts, each carrying make.fun and our play code. The score
is the reposts, quotes and likes those posts draw by the deadline; the top 50
entries share $100.

## The posts

`POSTS.json` at the repository root lists the posts' addresses:

```json
{"posts": ["https://x.com/<handle>/status/<id>"]}
```

Each post quotes, or replies directly to, a different post from @makefunai's
pool (from post 2126464138864152907 on), is made from one public X account
between the bounty's opening and its deadline, and carries make.fun (or a tag
of @makefunai) and the play code `makefun-tuba-coconut-firefly` in its own
words.

## Run it

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) validates `POSTS.json` — a JSON
object with a `posts` list of 1–4 X post addresses — and copies it byte for
byte to the output directory. Nothing else runs; the house reads the posts
themselves from X.

## Bounty

https://make.fun/bounty/boost-x-daily-20261129-0000?ref=6vamqe3w
