// Using for-await-of loop
import {createReadableStream} from "../28-readableStream.js"
async function forAwaitExample() {
    const stream = createReadableStream();
    
    for await (const chunk of stream) {
        console.log("Chunk received:", chunk);
    }
    // Output:
    // Chunk received: First chunk
    // Chunk received: Second chunk
}

forAwaitExample();