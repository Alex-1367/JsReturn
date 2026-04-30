class Car {
    constructor(brand) {
        this.brand = brand;
    }
}

function createCar(brand) {
    return new Car(brand);
}

const myCar = createCar("Toyota");
console.log(myCar instanceof Car); 