// Simple validation proxy
function createValidatedObject(target) {
    return new Proxy(target, {
        set(obj, prop, value) {
            if (prop === "age" && (value < 0 || value > 150)) {
                throw new Error("Invalid age");
            }
            obj[prop] = value;
            return true;
        },
        get(obj, prop) {
            if (prop === "secret") {
                return "Hidden from view";
            }
            return obj[prop];
        }
    });
}

const person = createValidatedObject({ name: "John", age: 25 });
person.age = 30; // Works
console.log(person.name); // "John"
console.log(person.secret); // "Hidden from view"
// person.age = 200; // Throws error

// Read-only proxy
function makeReadOnly(obj) {
    return new Proxy(obj, {
        set() {
            throw new Error("Object is read-only");
        }
    });
}

const config = makeReadOnly({ theme: "dark" });
console.log(config.theme); // "dark"
// config.theme = "light"; // Throws error