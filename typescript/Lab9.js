// Task 1: 
function move(direction) {
    console.log("Moving ".concat(direction));
}
move("up");
move("right");

// Task 2: 
function formatValue(value) {
    if (typeof value === "string") {
        console.log(value.toUpperCase());
    }
    else {
        console.log(Math.round(value));
    }
}
formatValue("lalli");
formatValue(13.7);
