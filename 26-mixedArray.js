// Array containing functions, objects, symbols, etc.
function getMixedCollection() {
    const mySymbol = Symbol("id");
    
    return [
        42,                          // number
        "text",                      // string
        () => console.log("hi"),     // function
        { name: "object" },          // object
        mySymbol,                    // symbol
        new Map([["key", "value"]]), // Map
        new Set([1, 2, 3]),          // Set
        [1, 2, [3, 4]],              // nested array
        /regex/,                     // RegExp
        new Date(),                  // Date
        new Uint8Array([1, 2, 3]),   // TypedArray
        new WeakMap(),               // WeakMap
        new Proxy({}, {})            // Proxy
    ];
}

const mixed = getMixedCollection();
console.log(mixed[4].toString()); // "Symbol(id)"
console.log(mixed[2]()); // "hi"
console.log(mixed[6].has(2)); // true (Set)