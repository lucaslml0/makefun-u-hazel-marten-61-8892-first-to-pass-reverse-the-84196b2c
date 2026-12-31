// Reverse the lines of a file, byte for byte.
// Only LF (0x0A) ends a line; every other byte belongs to its line and is
// copied unchanged. The input is never decoded as text, so a byte-order
// mark, NUL and every multi-byte character survive exactly as written.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LF = 0x0a;

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// The grader mounts exactly one input file, /input/<id>.in, and expects
// /output/<id>.out. Locally, grade-local's process driver hands the same
// two directories over in MAKEFUN_INPUT_DIR and MAKEFUN_OUTPUT_DIR.
const inputName = readdirSync(inputDir).find((name) => name.endsWith('.in'));
const id = inputName.slice(0, -'.in'.length);
const buf = readFileSync(join(inputDir, inputName));

mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, id + '.out');

if (buf.length === 0) {
  // An empty input produces an empty output, which must still be written.
  writeFileSync(outputPath, buf);
} else {
  // Start offset of every line. A newline at the very end of the file ends
  // its last line and starts no further line, so it adds no start; a last
  // line with no newline after it is a line all the same.
  const starts = [0];
  let pos = 0;
  while ((pos = buf.indexOf(LF, pos)) !== -1) {
    if (pos + 1 < buf.length) starts.push(pos + 1);
    pos += 1;
  }

  // Each line's segment runs from its start to the next line's start (or
  // to the end of the file) and carries its own trailing LF, except a
  // final line that has none; that one gains an LF in the answer, so the
  // answer is the file's length, or one byte longer.
  const endsWithLf = buf[buf.length - 1] === LF;
  const out = Buffer.alloc(buf.length + (endsWithLf ? 0 : 1));
  const lineCount = starts.length;
  let outPos = 0;
  for (let i = lineCount - 1; i >= 0; i--) {
    const start = starts[i];
    const end = i + 1 < lineCount ? starts[i + 1] : buf.length;
    if (end - start === 1) {
      // A one-byte segment is an empty line's lone LF, or a final line of
      // one byte with no LF after it. Writing the byte directly keeps a
      // file of a million empty lines free of a million copy calls.
      out[outPos] = buf[start];
      outPos += 1;
    } else {
      buf.copy(out, outPos, start, end);
      outPos += end - start;
    }
    if (i === lineCount - 1 && !endsWithLf) {
      out[outPos] = LF;
      outPos += 1;
    }
  }

  // Written synchronously, before the program ends by itself.
  writeFileSync(outputPath, out);
}
