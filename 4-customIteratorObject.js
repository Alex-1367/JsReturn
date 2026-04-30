function createRangeIterator(start, end) {
    let current = start;
    return {
        next() {
            if (current <= end) {
                return { value: current++, done: false };
            }
            return { value: undefined, done: true };
        },
        [Symbol.iterator]() { return this; }
    };
}

let customIterator = new createRangeIterator(5, 10)
console.log(customIterator.next())
console.log(customIterator.next().value)