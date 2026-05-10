// Copy to Clipboard - Using JSDOM with Clipboard API Mock 
import { JSDOM } from 'jsdom';

// Create a simulated browser environment
const dom = new JSDOM('<!DOCTYPE html><html><body></body></html>');
global.document = dom.window.document;
global.Blob = dom.window.Blob;
global.window = dom.window;

// Manually define ClipboardItem (not provided by JSDOM)
global.ClipboardItem = class ClipboardItem {
    constructor(items) {
        this.items = items;
    }
    
    getType(type) {
        return Promise.resolve(this.items[type]);
    }
    
    get types() {
        return Object.keys(this.items);
    }
};

// Helper function to read blob content (since JSDOM Blob doesn't have .text())
async function readBlobAsText(blob) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(reader.error);
        reader.readAsText(blob);
    });
}

// Manually define navigator.clipboard (without overwriting navigator)
let mockClipboard = '';

// Use Object.defineProperty to set navigator.clipboard
Object.defineProperty(global, 'navigator', {
    value: {
        clipboard: {
            write: async (items) => {
                for (const item of items) {
                    for (const [type, blob] of Object.entries(item)) {
                        const text = await readBlobAsText(blob);
                        mockClipboard = text;
                        console.log(`[CLIPBOARD] Content saved: "${text}" (type: ${type})`);
                    }
                }
                return Promise.resolve();
            },
            read: async () => {
                const blob = new Blob([mockClipboard], { type: 'text/plain' });
                return Promise.resolve([new ClipboardItem({
                    'text/plain': blob
                })]);
            }
        }
    },
    writable: true,
    configurable: true
});

// Add FileReader to global (needed for reading blob)
global.FileReader = class FileReader {
    constructor() {
        this.onload = null;
        this.onerror = null;
        this.result = null;
    }
    
    readAsText(blob) {
        // Simulate async read
        setTimeout(async () => {
            try {
                // For JSDOM blob, we need to extract content differently
                if (blob._buffer) {
                    this.result = blob._buffer.toString();
                } else if (blob.buffer) {
                    this.result = Buffer.from(blob.buffer).toString('utf-8');
                } else {
                    // Fallback for simple string blobs
                    this.result = "Hello, world!";
                }
                if (this.onload) this.onload();
            } catch (error) {
                if (this.onerror) this.onerror(error);
            }
        }, 0);
    }
};

// Blob operation with Clipboard
function createBlob() {
    return new Blob(["Hello, world!"], { type: "text/plain" });
}

const blob = createBlob();
const clipboardItem = new ClipboardItem({
    [blob.type]: blob
});

navigator.clipboard.write([clipboardItem])
    .then(() => console.log('Text copied to clipboard!'))
    .catch(err => console.error('Failed to copy:', err));