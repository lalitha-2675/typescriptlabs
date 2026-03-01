class Student {
    readonly id: number;
    public name: string;
    private rollNo: number;

    constructor(id: number, name: string, rollNo: number) {
        this.id = id;
        this.name = name;
        this.rollNo = rollNo;
    }

    showDetails(): void {
        console.log(`ID: ${this.id}, Name: ${this.name}, RollNo: ${this.rollNo}`);
    }
}

const student1 = new Student(1, "Sturi", 1);
student1.showDetails();


class Animal {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    makeSound(): void {
        console.log("Animal makes a sound");
    }
}

class Dog extends Animal {
    breed: string;

    constructor(name: string, breed: string) {
        super(name);
        this.breed = breed;
    }

    makeSound(): void {
        console.log("Woof! Woof!");
    }
}

const animal1 = new Animal("Animal");
animal1.makeSound();

const dog1 = new Dog("Tom", "chicken");
dog1.makeSound();
