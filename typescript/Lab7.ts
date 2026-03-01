// Task 1:
function greatUser(name: string, title?: string): string {
    if (title) {
        return `Hello, {title} {name}!`;
    } else {
        return `Hello, {name}!`;
    }
}
console.log(greetUser("Alice"));     
console.log(greetUser("Bob", "Dr."));    
const addNumbers = (a: number, b: number): number => a + b;

// Example call
console.log("Sum:", addNumbers(5, 7));
