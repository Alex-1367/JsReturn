function createAtomicBuffer() {
    const buffer = new SharedArrayBuffer(4);
    const view = new Int32Array(buffer);
    return { buffer, view, Atomics };
}

// Create lock
const lock = createAtomicBuffer();
lock.view[0] = 0; // 0 = unlocked, 1 = locked

function acquireLock(lockObj, timeout = 100) {
    // Try to change from 0 to 1 atomically
    const acquired = lockObj.Atomics.compareExchange(lockObj.view, 0, 0, 1);
    
    if (acquired === 0) {
        console.log('Lock acquired');
        return true;
    }
    
    // Wait for lock to be released
    const result = lockObj.Atomics.wait(lockObj.view, 0, 1, timeout);
    
    if (result === 'ok') {
        // Try to acquire again
        return lockObj.Atomics.compareExchange(lockObj.view, 0, 0, 1) === 0;
    }
    
    return false;
}

function releaseLock(lockObj) {
    // Reset to 0 and notify waiters
    lockObj.Atomics.store(lockObj.view, 0, 0);
    lockObj.Atomics.notify(lockObj.view, 0, 1);
    console.log('Lock released');
}

// Example usage
async function criticalSection(id) {
    const acquired = acquireLock(lock, 500);
    
    if (acquired) {
        console.log(`Thread ${id}: Entered critical section`);
        // Simulate work
        await new Promise(resolve => setTimeout(resolve, 100));
        console.log(`Thread ${id}: Exiting critical section`);
        releaseLock(lock);
    } else {
        console.log(`Thread ${id}: Could not acquire lock`);
    }
}

criticalSection(1);
setTimeout(() => criticalSection(2), 50);