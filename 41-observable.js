function createObservable() {
    return {
        subscribe(callback) {
            let count = 0;
            const interval = setInterval(() => {
                callback(count++);
            }, 1000);
            return {
                unsubscribe: () => clearInterval(interval)
            };
        }
    };
}

const observable = createObservable();
observable.subscribe(console.log);