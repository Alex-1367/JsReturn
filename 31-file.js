// Web APIs
function createFile() {
    return new File(["content"], "filename.txt", {
        type: "text/plain",
        lastModified: Date.now()
    });
}
