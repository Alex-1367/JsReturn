function createModel() {
    return class Model {
        constructor(name) {
            this.name = name;
        }
        greet() {
            return `Hello, ${this.name}`;
        }
    };
}
const User = createModel();
const user = new User("Bob");
console.log(user.greet()); // "Hello, Bob"