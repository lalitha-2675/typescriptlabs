// Task 1: 
function move(direction: "up" | "down" | "left" | "right"): void {
    console.log(`Moving ${direction}`);
}
move("up");     
move("right");  
// Task 2: 
function formatValue(value: string | number): void {
    if (typeof value === "string") {
        console.log(value.toUpperCase());  
    } else {
        console.log(Math.round(value));   
    }
}
formatValue("hello"); 
formatValue(12.7);     
