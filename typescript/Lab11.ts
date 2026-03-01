interface Student {
    name: string;
    marks: number;
}
interface StudentList extends Array<Student> {}
const students: StudentList = [
    { name: "Sturi", marks: 85 },
    { name: "Anki", marks: 92 },
    { name: "Megha", marks: 78 }
];
students.forEach(student => {
    console.log(`Name: {student.name}, Marks: {student.marks}`);
});

// Task 4: 
type PointType = {
    x: number;
    y: number;
};

interface PointInterface {
    x: number;
    y: number;
}
function printPoint(point: PointType | PointInterface): void {
    console.log(`Point coordinates: x = {point.x}, y = {point.y}`);
}
// Example usage
const p3: PointType = { x: 10, y: 20 };
const p4: PointInterface = { x: -5, y: 15 };
printPoint(p3); 
printPoint(p4); 
