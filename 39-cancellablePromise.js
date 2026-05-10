export function createCancellablePromise() {
    let cancel;
    
    const promise = new Promise((resolve, reject) => {
        cancel = () => reject(new Error("Cancelled"));
        setTimeout(resolve, 1000);
    });
    
    return { promise, cancel };
}

console.log(createCancellablePromise().cancel())