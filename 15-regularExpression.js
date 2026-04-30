// Regex Objects
function getEmailRegex() {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
}

const emailRegex = getEmailRegex();
console.log(emailRegex.test("test@example.com")); 