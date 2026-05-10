// Node.js
import EventEmitter from 'events'; 

function createEmitter() {
    const emitter = new EventEmitter();
    
    // Return both emitter and control functions
    return {
        emitter,
        emitEvent: (data) => emitter.emit('data', data),
        onData: (handler) => emitter.on('data', handler)
    };
}

// Example 1: Basic usage
const eventSystem = createEmitter();

// Register a handler for 'data' events
eventSystem.onData((data) => {
    console.log('Received:', data);
});

// Emit some events
eventSystem.emitEvent('Hello World');
eventSystem.emitEvent({ message: 'Hello', timestamp: Date.now() });
eventSystem.emitEvent(42);

// Example 2: Multiple handlers
const anotherEmitter = createEmitter();

// Add multiple handlers
anotherEmitter.onData((data) => {
    console.log(`Handler 1: ${data}`);
});

anotherEmitter.onData((data) => {
    console.log(`Handler 2: ${data.toUpperCase()}`);
});

anotherEmitter.emitEvent('testing multiple handlers');

// Example 3: One-time handler using once
const onceEmitter = createEmitter();

onceEmitter.onData((data) => {
    console.log('This will run only once:', data);
});

onceEmitter.emitEvent('First event');  // Will run
onceEmitter.emitEvent('Second event'); // Won't run

// Example 4: Real-world scenario - processing user actions
const userActionEmitter = createEmitter();

// Track user actions
userActionEmitter.onData((action) => {
    console.log(`[LOG] User performed: ${action.type}`);
    
    if (action.type === 'click') {
        console.log(`  - Click position: (${action.x}, ${action.y})`);
    } else if (action.type === 'keypress') {
        console.log(`  - Key pressed: ${action.key}`);
    }
});

// Simulate user actions
userActionEmitter.emitEvent({ type: 'click', x: 100, y: 200 });
userActionEmitter.emitEvent({ type: 'keypress', key: 'Enter' });
userActionEmitter.emitEvent({ type: 'scroll', position: 500 });

// Example 5: Accessing the raw emitter if needed
const rawEmitter = createEmitter();
console.log('Listener count:', rawEmitter.emitter.listenerCount('data')); // 0

rawEmitter.onData(() => {});
console.log('Listener count after adding:', rawEmitter.emitter.listenerCount('data')); // 1