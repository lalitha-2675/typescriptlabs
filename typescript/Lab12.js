// Task1
var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 0] = "Up";
    Direction[Direction["Down"] = 1] = "Down";
    Direction[Direction["Left"] = 2] = "Left";
    Direction[Direction["Right"] = 3] = "Right";
})(Direction || (Direction = {}));

//Task2
var Status;
(function (Status) {
    Status["Pending"] = "PENDING";
    Status["Success"] = "SUCCESS";
    Status["Failed"] = "FAILED";
})(Status || (Status = {}));

// Task 3
function printStatusOrDirection(value) {
    console.log("Value received:", value);
}
var dir = Direction.Up;
var stat = Status.Success;
console.log("Direction Enum Value:", dir);
console.log("Status Enum Value:", stat);
printStatusOrDirection(Direction.Left);
printStatusOrDirection(Status.Failed);
