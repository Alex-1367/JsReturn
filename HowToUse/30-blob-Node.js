// // Node.js 18+ works with blob natively
import { writeFileSync } from 'fs';
const blob = new Blob(["Hello, world!"], { type: "text/plain" });
// Convert blob to buffer and save
const buffer = Buffer.from(await blob.arrayBuffer());
writeFileSync('hello.txt', buffer);