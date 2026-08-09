var Student = /** @class */ (function () {
    function Student(sn, crs) {
        console.log("Constructor is invoked");
        this.studentName = sn;
        this.course = crs;
    }
    Student.prototype.displayDetails = function () {
        console.log("Student Name: ".concat(this.studentName));
        console.log("Course ".concat(this.course));
    };
    return Student;
}());
var student1 = new Student("Hari", "Playwright with TypeScript");
student1.displayDetails();
var student2 = new Student("Ram", "Selenium with Java");
student2.displayDetails();
