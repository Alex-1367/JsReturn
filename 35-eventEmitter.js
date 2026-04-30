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

console.log(createEmitter())