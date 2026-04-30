// Function returning function that returns generator
function createDataStream() {
    return function() {
        return function* () {
            yield* [1, 2, 3, 4, 5];
        };
    };
}

const stream = createDataStream()()();
console.log(stream.next().value); // 1