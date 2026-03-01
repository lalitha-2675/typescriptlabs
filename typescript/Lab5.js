function greetUser(name, title) {
    if (title === void 0) { title = "Mr./Ms."; }
    if (title) {
        return "Hello, ".concat(title, " ").concat(name, "!");
    }
    else {
        return "Hello, ".concat(name, "!");
    }
}
console.log(greetUser("Lalli"));
console.log(greetUser("Lalitha", "Ms."));
var add = function (a, b) { return a + b; };
var multiply = function (a, b) { return a * b; };
console.log("Addition:", add(3, 3));
console.log("Multiplication:", multiply(6, 4));
