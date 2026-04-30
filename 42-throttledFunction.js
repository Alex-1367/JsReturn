function createThrottledFunction(fn, limit) {
    let inThrottle;
    
    return function(...args) {
        if (!inThrottle) {
            fn.apply(this, args);
            inThrottle = setTimeout(() => inThrottle = false, limit);
        }
    };
}