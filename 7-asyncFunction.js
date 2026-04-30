function createAsyncProcessor() {
    return async function(data) {
        return await Promise.resolve(data * 2);
    };
}
const processFn = createAsyncProcessor();
processFn(5).then(console.log); 