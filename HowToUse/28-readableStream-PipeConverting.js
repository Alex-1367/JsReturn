// Converting to text or response
import {createReadableStream} from "../28-readableStream.js"

async function streamToResponse() {
    const stream = createReadableStream();
    
    // Pipe through TextEncoderStream to convert strings to Uint8Array
    const encodedStream = stream.pipeThrough(new TextEncoderStream());
    
    // Convert to Response object
    const response = new Response(encodedStream);
    const text = await response.text();
    console.log(text); // "First chunkSecond chunk"
}

streamToResponse();