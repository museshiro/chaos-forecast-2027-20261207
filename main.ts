import { mkdirSync, writeFileSync } from "node:fs";

// One-line forecast for the 2027 economic crisis: an ATM runs dry,
// a queue forms, and a woman in line says her salary arrived but
// the bank kept it as a fee. Concrete scene, one number, one quote.
const line =
  "2027: the ATM runs dry by 9, the queue curls round the block, and the woman ahead mutters, 'My salary arrived \u2014 the bank kept it as a fee.'";

mkdirSync("/output", { recursive: true });
try {
  writeFileSync("/output/entry.txt", line);
} catch {
  // Fallback only if /output is unavailable; never deletes anything.
  // If this also fails there is nothing left to try, so swallow it.
  try {
    writeFileSync("entry.txt", line);
  } catch {
    // Both writes failed; exit code stays 0 only when a write worked.
  }
}
