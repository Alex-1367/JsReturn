// Web APIs
function createBlob() {
    return new Blob(["Hello, world!"], { type: "text/plain" });
}

const blob = createBlob();
console.log(blob); 