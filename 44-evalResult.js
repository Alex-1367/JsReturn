function createFunctionFromEval(code) {
    return eval(`(() => { ${code} })()`);
}

console.log(globalThis)