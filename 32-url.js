// Web APIs
function createUrl() {
    const url = new URL("https://example.com/path");
    url.searchParams.set("key", "value");
    return url;
}

function createSearchParams() {
    return new URLSearchParams({
        name: "John",
        age: "30"
    });
}

