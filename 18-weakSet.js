// WeakSet (only objects, no duplicates, garbage collectable)
function createActiveSessions() {
    return new WeakSet();
}

const sessions = createActiveSessions();
console.log(sessions); // WeakSet { <items unknown> } - NOT empty!
console.log(typeof sessions); // "object"
console.log(sessions instanceof WeakSet); // true

const session1 = { token: "abc123" };
sessions.add(session1);
console.log(sessions.has(session1)); // true - Working!