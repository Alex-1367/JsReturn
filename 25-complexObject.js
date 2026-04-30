function createPerson(name, age) {
    return {
        name: name,
        age: age,
        greet() {
            return `Hello, I'm ${this.name}`;
        }
    };
}
const person = createPerson("Alice", 30);
console.log(person.greet()); 