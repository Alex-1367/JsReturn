// Web APIs
export function createReadableStream() {
    return new ReadableStream({
        start(controller) {
            controller.enqueue("First chunk");
            controller.enqueue("Second chunk");
            controller.close();
        }
    });
}
