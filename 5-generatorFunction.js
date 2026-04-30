function createGenerator() {
    return function* () {
        yield 1;
        yield 2;
        yield 3;
    };
}
const genFn = createGenerator();
const gen = genFn();
console.log(gen.next().value); // 1