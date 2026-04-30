// Generator function (returns iterator)
function* countUpTo(max) {
    for (let i = 1; i <= max; i++) {
        yield i;
    }
}

const iterator = countUpTo(3);
console.log(iterator.next().value); // 1
console.log(iterator.next().value); // 2
console.log(iterator.next().value); // 3
