function createAtomicBuffer() {
    const buffer = new SharedArrayBuffer(4);
    const view = new Int32Array(buffer);
    return { buffer, view, Atomics };
}

// Shared buffer between producer and consumer
const shared = createAtomicBuffer();
shared.view[0] = 0; // Counter

// Producer: increments value
function producer() {
    for (let i = 1; i <= 5; i++) {
        const oldValue = shared.Atomics.add(shared.view, 0, 1);
        console.log(`Producer: incremented from ${oldValue} to ${oldValue + 1}`);
        
        // Notify waiting consumer
        shared.Atomics.notify(shared.view, 0, 1);
    }
}

// Consumer: waits for and reads value
async function consumer() {
    for (let i = 0; i < 5; i++) {
        // Wait until value changes (timeout 1000ms)
        const result = shared.Atomics.wait(shared.view, 0, i, 1000);
        
        if (result === 'ok') {
            const value = shared.Atomics.load(shared.view, 0);
            console.log(`Consumer: read value ${value}`);
        }
    }
}

// Simulate async operations
consumer();
setTimeout(producer, 10);