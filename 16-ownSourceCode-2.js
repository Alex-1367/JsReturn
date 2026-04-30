function quine() {
    const funcStr = quine.toString();
    const source = `function quine() {
    const source = ${JSON.stringify(funcStr)};
    return source;
}`;
    return source;
}

console.log(quine());