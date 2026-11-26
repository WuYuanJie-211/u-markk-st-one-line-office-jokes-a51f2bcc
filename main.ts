import * as fs from "fs";

const line =
  "I replied-all 'Thanks!' to 312 coworkers, and 40 of them replied-all: 'Please stop replying-all.'";

if (!line || line.includes("\n") || line.length < 50 || line.length > 200) {
  throw new Error("entry line must be one single line of 50-200 characters");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line + "\n", "utf8");
fs.chmodSync("/output/entry.txt", 0o644);

// Gate check: read back and confirm the file holds exactly the winning line.
const written = fs.readFileSync("/output/entry.txt", "utf8");
if (written !== line + "\n") {
  throw new Error("read-back mismatch: /output/entry.txt does not match the entry line");
}
