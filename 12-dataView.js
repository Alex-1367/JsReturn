function createDataView() {
    const buffer = new ArrayBuffer(16);
    return new DataView(buffer);
}
console.log(createDataView())
