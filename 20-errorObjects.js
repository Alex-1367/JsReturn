// Return custom error
function divide(a, b) {
    if (b === 0) {
        return new Error("Division by zero is not allowed");
    }
    return a / b;
}

const result = divide(10, 0);
console.log(result); // Error: Division by zero is not allowed
console.log(result.message); // "Division by zero is not allowed"

// Create custom error type
function createNotFoundError(resource) {
    const error = new Error(`${resource} not found`);
    error.code = 404;
    error.type = "NOT_FOUND";
    return error;
}

const err = createNotFoundError("User");
console.log(err.code); // 404
console.log(err.stack); // Stack trace