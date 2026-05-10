import {createCancellablePromise} from "../39-cancellablePromise.js"
async function performOperation() {
    const { promise, cancel } = createCancellablePromise();
    
    // Set a timeout to cancel if operation takes too long
    const timeoutId = setTimeout(() => {
        console.log("Operation taking too long, cancelling...");
        cancel();
    }, 500);
    
    try {
        await promise;
        console.log("Operation completed successfully!");
        clearTimeout(timeoutId);
    } catch (err) {
        console.log("Operation failed:", err.message);
    }
}

performOperation();
// Output after 500ms: "Operation taking too long, cancelling..."
// Output: "Operation failed: Cancelled"