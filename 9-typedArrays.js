// Uint8Array (0 to 255)
function createByteArray() {
    return new Uint8Array([10, 20, 30, 40, 255]);
}

const bytes = createByteArray();
console.log(bytes[0]); // 10
console.log(bytes[4]); // 255

// Float64Array (64-bit floating point)
function createPreciseNumbers() {
    return new Float64Array([3.14159, 2.71828, 1.41421]);
}

const floats = createPreciseNumbers();
console.log(floats[0]); // 3.14159

// Int16Array (signed 16-bit integers)
function createIntegers() {
    return new Int16Array([-1000, 0, 1000, 32767]);
}
const Integers=createIntegers()
console.log(Integers[0]); 