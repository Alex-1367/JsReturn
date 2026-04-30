function createAtomicBuffer() {
    const buffer = new SharedArrayBuffer(4);
    const view = new Int32Array(buffer);
    return { buffer, view, Atomics };
}

console.log(createAtomicBuffer())