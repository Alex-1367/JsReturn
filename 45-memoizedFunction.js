function createMemoizedFunction() {
    const cache = new Map();
    
    return function factorial(n) {
        if (cache.has(n)) return cache.get(n);
        if (n <= 1) return 1;
        const result = n * factorial(n - 1);
        cache.set(n, result);
        return result;
    };
}

console.log(createMemoizedFunction()())