// Piping to writable stream
import {createReadableStream} from "../28-readableStream.js"
async function pipeExample() {
    const readStream = createReadableStream();
    
    // Create a writable stream to console
    const writableStream = new WritableStream({
        write(chunk) {
            console.log("Writing:", chunk);
        }
    });
    
    await readStream.pipeTo(writableStream);
    // Output:
    // Writing: First chunk
    // Writing: Second chunk
}

pipeExample();