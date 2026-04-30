async function* createAsyncCounter(max) {
    for (let i = 1; i <= max; i++) {
        await new Promise(r => setTimeout(r, 500));
        yield i;
    }
}

function getAsyncCounter() {
    return createAsyncCounter(3);
}


for await (const num of getAsyncCounter()) { 
    console.log(num)
 }