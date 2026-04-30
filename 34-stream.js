import { Readable } from 'stream';

function createReadableStream(data) {
    return new Readable({
        read() {
            this.push(data);
            this.push(null); // end of stream
        }
    });
}

console.log(createReadableStream(1).read())