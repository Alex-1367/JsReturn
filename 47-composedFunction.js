function createComposedFunction(...fns) {
    return function(x) {
        return fns.reduceRight((acc, fn) => fn(acc), x);
    };
}

const addOne = x => x + 1;
const double = x => x * 2;
const composed = createComposedFunction(addOne, double);
console.log(composed(5)); // (5 * 2) + 1 = 11