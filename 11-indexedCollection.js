// Array
function getFruits() {
    return ["apple", "banana", "orange"];
}

// Map
function getUserMap() {
    return new Map([
        ["name", "John"],
        ["age", 25],
        ["city", "NYC"]
    ]);
}

// Set
function getUniqueNumbers() {
    return new Set([1, 2, 3, 3, 4]); // Duplicate 3 is removed
}

console.log(getFruits()[0]); // "apple"
console.log(getUserMap().get("name")); // "John"
console.log(getUniqueNumbers().size); // 4