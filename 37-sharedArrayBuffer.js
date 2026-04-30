 // For multi-threaded environments
function createSharedBuffer() {

    return new SharedArrayBuffer(1024);
}