// Task 1: 
interface User {
    readonly id: number;  
    name: string;
    age?: number;        
}

const user: User = {
    id: 1,
    name: "Alice",
    age: 25
};
console.log("User ID:", user.id);
console.log("User Name:", user.name);
console.log("User Age:", user.age);
// Task 2: 
interface Calculator {
    add(a: number, b: number): number;
    multiply(a: number, b: number): number;
}
const calculator: Calculator = {
    add: (a, b) => a + b,
    multiply: (a, b) => a * b
};

console.log("Addition:", calculator.add(10, 5));     
console.log("Multiplication:", calculator.multiply(10, 5));
