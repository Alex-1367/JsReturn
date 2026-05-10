// basic example
import {createReadableStream} from "../28-readableStream.js"
async function basicExample() {
    const stream = createReadableStream();
    const reader = stream.getReader();
    
    let result = await reader.read();
    while (!result.done) {
        console.log(result.value);
        result = await reader.read();
    }
    // Output:
    // First chunk
    // Second chunk
}

basicExample();