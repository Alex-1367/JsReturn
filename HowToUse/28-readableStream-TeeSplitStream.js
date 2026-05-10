import {createReadableStream} from "../28-readableStream.js"
async function teeExample() {
    const originalStream = createReadableStream();
    const [stream1, stream2] = originalStream.tee();
    
    // Consume both streams in parallel
    Promise.all([
        (async () => {
            for await (const chunk of stream1) {
                console.log("Stream 1:", chunk);
            }
        })(),
        (async () => {
            for await (const chunk of stream2) {
                console.log("Stream 2:", chunk);
            }
        })()
    ]);
    // Output:
    // Stream 1: First chunk
    // Stream 2: First chunk
    // Stream 1: Second chunk
    // Stream 2: Second chunk
}

teeExample();