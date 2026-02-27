var Student = /** @class */ (function () {
    // Constructor
    function Student(name, rollNo) {
        this.name = name;
        this.rollNo = rollNo;
    }
    // Public method to access private variable
    Student.prototype.showRollNo = function () {
        console.log("Roll No:", this.rollNo);
    };
    return Student;
}());
// Object creation
var s2 = new Student("Bhavana", 101);
// Accessing public member
console.log("Name:", s2.name);
// Accessing private member through method
s2.showRollNo();
/*
❌ This will cause an ERROR:
console.log(s2.rollNo);
Reason: rollNo is private
*/
