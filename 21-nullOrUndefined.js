// Primitive type
function findUser(id) {
    if (id <= 0) {
        return null; // explicit no value
    }
    // or return undefined (implicit)
}

console.log(findUser(-1)); // null
console.log(findUser()); // undefined