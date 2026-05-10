// Streaming UI updates
import {createReadableStream} from "../28-readableStream.js"
function createUIUpdater() {
    const stream = createReadableStream();
    const container = document.getElementById("messages");
    
    (async () => {
        for await (const chunk of stream) {
            const div = document.createElement("div");
            div.textContent = chunk;
            container.appendChild(div);
        }
    })();
    
    return stream;
}

// Usage
const updater = createUIUpdater();
// Stream will automatically push "First chunk" and "Second chunk" to UI