var students = [
    { name: "Lalitha", marks: 85 },
    { name: "Prathap", marks: 92 },
    { name: "sreeja", marks: 78 }
];
students.forEach(function (student) {
    console.log("Name: ".concat(student.name, ", Marks: ").concat(student.marks));
});
function printPoint(point) {
    console.log("Point coordinates: x = {point.x}, y = {point.y}");
}
// Example usage
var p3 = { x: 10, y: 20 };
var p4 = { x: -5, y: 15 };
printPoint(p3);
printPoint(p4);
