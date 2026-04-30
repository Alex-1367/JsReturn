function createFunctionFromString(fnString) {
    // DANGEROUS: Only use with trusted source
    return new Function('return ' + fnString)();
}

const dynamicFn = createFunctionFromString('(function(x) { return x * 2; })');
console.log(dynamicFn(5)); // 10