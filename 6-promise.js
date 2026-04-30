async function fetchData() {
    console.log("1. fetchData function called");
    return new Promise((resolve) => {
        console.log("2. Promise created");
        setTimeout(() => {
            console.log("3. Timeout executed");
            resolve("Data loaded");
            console.log("4. Promise resolved");
        }, 1000);
        console.log("5. Timeout scheduled");
    });
}

// method 1 - THEN
fetchData()
    .then(data => console.log(data))
        .catch(error => console.error(error));

// method 2 - AWAIT        
(async () => {
    const data = await fetchData();
    console.log("await received:", data); 
})();   
console.log("6. Current function stack completed.")    