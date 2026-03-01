type Point = {
    x: number;
    y: number;
};
function printPoint(point: Point): void {
    console.log(`Point coordinates are: (x: {point.x}, y: {point.y})`);
}
const p1: Point = { x: 30, y: 60 };
const p2: Point = { x: -5, y: 15 };
printPoint(p1); 
printPoint(p2);
