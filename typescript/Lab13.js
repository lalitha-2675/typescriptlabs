//Task1
var Student = /** @class */ (function () {
    function Student(name, age) {
        this.name = name;
        this.age = age;
    }
    return Student;
}());
var student1 = new Student("Lalli", 20);
console.log("Name:", student1.name);
console.log("Age:", student1.age);

// Task 2:
var StudentWithRoll = /** @class */ (function () {
    function StudentWithRoll(name, rollNo) {
        this.name = name;
        this.rollNo = rollNo;
    }
    StudentWithRoll.prototype.showRollNo = function () {
        console.log("Roll Number: {this.rollNo}");
    };
    return StudentWithRoll;
}());
var student2 = new StudentWithRoll("Lalitha", 101);
console.log("Name:", student2.name);
student2.showRollNo();
