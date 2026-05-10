function createCancellablePromise() {
    let cancel;
    
    const promise = new Promise((resolve, reject) => {
        cancel = () => reject(new Error("Cancelled"));
        setTimeout(resolve, 1000);
    });
    
    return { promise, cancel };
}

// Example 1: Normal execution (no cancellation)
const task1 = createCancellablePromise();
task1.promise
    .then(() => console.log("Task 1 completed!"))
    .catch(err => console.log("Task 1 error:", err.message));
// Output after 1 second: "Task 1 completed!"

// Example 2: Cancelling before completion
const task2 = createCancellablePromise();
task2.promise
    .then(() => console.log("Task 2 completed!"))
    .catch(err => console.log("Task 2 error:", err.message));

// Cancel after 500ms (before the setTimeout resolves)
setTimeout(() => {
    task2.cancel(); // This will reject the promise
}, 500);
// Output after 500ms: "Task 2 error: Cancelled"

// Example 3: Immediate cancellation
const task3 = createCancellablePromise();
task3.promise
    .then(() => console.log("Task 3 completed!"))
    .catch(err => console.log("Task 3 error:", err.message));

task3.cancel(); // Cancel immediately
// Output immediately: "Task 3 error: Cancelled"