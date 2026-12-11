# Boosting make.fun's newest posts on X

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261210-2000.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261210-2000/hypernumerique/makefun-boost-x-20261211/rank.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261210-2000/hypernumerique/makefun-boost-x-20261211/reward.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

This repository is an entry in the [make.fun](https://make.fun) bounty
"Boost make.fun's newest posts on X"
(https://make.fun/bounty/boost-x-daily-20261210-2000).

The entry itself is four quote posts on X from @annjeboo, each one quoting a
different recent post by @makefunai, written in its own words and carrying
make.fun, the @makefunai tag and the entrant's play code. Each quoted
make.fun post is also liked from the same account, as the bounty requires.

`POSTS.json` at the repository root lists the addresses of those four posts.
`main.ts` (Node 22, standard library only) validates that list and copies
`POSTS.json` to the output directory, exiting 0; the house reads the posts
and their reposts, quotes and likes from X itself.

Run it locally with:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

Licensed under the MIT License; see `LICENSE`.
