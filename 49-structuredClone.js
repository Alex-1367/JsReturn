function createStructuredClone(obj) {
    return structuredClone(obj);
}

const original = { nested: { data: [1,2,3] } };
const cloned = createStructuredClone(original);
console.log(cloned)