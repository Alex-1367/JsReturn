function createCurriedAdd() {
    return function add(a) {
        return function(b) {
            return a + b;
        };
    };
}

const curried = createCurriedAdd();
console.log(curried(5)(3)); // 8