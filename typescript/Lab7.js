function greetUser(name, title) {
    if (title) {
        return "Hello, ".concat(title, " ").concat(name, "!");
    }
    else {
        return "Hello, ".concat(name, "!");
    }
}
console.log(greetUser("Lalli"));
console.log(greetUser("LALITHA", "Ms."));
var addNumbers = function (a, b) { return a + b; };
console.log("Sum:", addNumbers(4, 7));
