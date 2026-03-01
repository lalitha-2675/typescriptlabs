// Task1
enum Direction {
    Up,   
    Down, 
    Left,   
    Right   
}
//Task2
enum Status {
    Pending = "PENDING",
    Success = "SUCCESS",
    Failed  = "FAILED"
}
// Task 3
function printStatusOrDirection(value: Direction | Status): void {
    console.log("Value received:", value);
}
let dir: Direction = Direction.Up;
let stat: Status = Status.Success;
console.log("Direction Enum Value:", dir);       
console.log("Status Enum Value:", stat);       
printStatusOrDirection(Direction.Left);       
printStatusOrDirection(Status.Failed);        