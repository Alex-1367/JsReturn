// Download a Text File - Without URL functions, using FileReader
import { JSDOM } from 'jsdom';
import { writeFileSync } from 'fs';

// Create a simulated browser environment
const dom = new JSDOM('<!DOCTYPE html><html><body></body></html>');
global.document = dom.window.document;
global.Blob = dom.window.Blob;
global.FileReader = dom.window.FileReader;

function createBlob() {
    return new Blob(["Hello, world!"], { type: "text/plain" });
}

const blob = createBlob();
const reader = new FileReader();

reader.onload = function(e) {
    const dataUrl = e.target.result;
    // Extract the actual content from data URL
    const content = dataUrl.split(',')[1];
    const decodedContent = Buffer.from(content, 'base64').toString('utf-8');
    
    // Save to file in Node.js environment
    writeFileSync('hello.txt', decodedContent);
    console.log('File saved successfully!');
};

reader.readAsDataURL(blob);

// or wiith browser URL functions not supports in Node
/*
const url = URL.createObjectURL(blob);
const link = document.createElement('a');
link.href = url;
link.download = 'hello.txt';
link.click();
URL.revokeObjectURL(url);
*/