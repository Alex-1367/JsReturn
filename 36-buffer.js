// Node.js
function createBuffer() {
    return Buffer.from("Hello World", "utf8");
}

const buf = createBuffer();
console.log(buf.toString("hex")); // Hex representation