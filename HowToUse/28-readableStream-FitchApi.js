// Using with fetch API
import {createReadableStream} from "../28-readableStream.js"
async function fetchExample() {
    const stream = createReadableStream();
    
    // Send stream in fetch request
    const response = await fetch("https://httpbin.org/post", {
        method: "POST",
        body: stream,
        headers: {
            "Content-Type": "text/plain"
        }
    });
    
    const data = await response.json();
    console.log("Uploaded data:", data.data);
    // Note: The two chunks will be concatenated
}

fetchExample();