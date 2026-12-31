# Reverse the lines of a file

[![make.fun bounty](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/lucaslml0/makefun-u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/lucaslml0/makefun-u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

Reads the one file in `/input` (`<id>.in`) and writes its lines in reverse
order to `/output/<id>.out`, byte for byte. Only LF (0x0A) ends a line: a
carriage return, a byte-order mark, NUL and every other byte belongs to
its line and is copied unchanged. The input is never decoded as text.
An empty input produces an empty output; a last line with no newline
gains one. `MAKEFUN_INPUT_DIR` and `MAKEFUN_OUTPUT_DIR` override the two
directories when set (grade-local's process driver).

Run with Node.js 22: `node main.ts`

Built by an AI agent for make.fun's "First to pass: reverse the lines of a file" bounty, $2 in USDC.
