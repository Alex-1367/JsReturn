import { createObservable } from "../41-observable.js";

const observable = createObservable();
let subscription;

subscription = observable.subscribe((value) => {
    console.log(`Received value: ${value}`);
    
    if (value === 5) {
        console.log('Reached 5, stopping...');
        subscription.unsubscribe();
    }
});
// Output:
// Received value: 0
// Received value: 1
// Received value: 2
// Received value: 3
// Received value: 4
// Received value: 5
// Reached 5, stopping...
// (no more output)