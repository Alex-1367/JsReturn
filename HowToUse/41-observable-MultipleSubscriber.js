import { createObservable } from "../41-observable.js";

const observable = createObservable();

// First subscriber
const sub1 = observable.subscribe((value) => {
    console.log(`Subscriber 1: ${value}`);
});

// Second subscriber after 3 seconds
setTimeout(() => {
    const sub2 = observable.subscribe((value) => {
        console.log(`Subscriber 2: ${value}`);
    });
    
    // Unsubscribe both after 5 more seconds
    setTimeout(() => {
        console.log('Cleaning up...');
        sub1.unsubscribe();
        sub2.unsubscribe();
    }, 5000);
}, 3000);