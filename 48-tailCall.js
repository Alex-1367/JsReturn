function createRecursiveFunction() {
    function tailRecursive(n, accumulator = 0) {
        if (n === 0) return accumulator;
        return tailRecursive(n - 1, accumulator + n);
    }
    return tailRecursive;
}

console.log(createRecursiveFunction()())