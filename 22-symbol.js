// Primitive type
function getUniqueId() {
    return Symbol("id");
}

function getConstants() {
    return {
        ERROR: Symbol("error"),
        SUCCESS: Symbol("success"),
        PENDING: Symbol("pending")
    };
}

const id = getUniqueId();
console.log(typeof id); 
console.log(id.toString());