var Student = /** @class */ (function () {
    // Constructor
    function Student(id, name) {
        this.id = id; // allowed (one-time assignment)
        this.name = name;
    }
    return Student;
}());
// Object creation
var s = new Student(1, "Bhavana");
// Reading readonly property (allowed)
console.log("ID:", s.id);
console.log("Name:", s.name);
/*
❌ This will cause an error:
s.id = 2;

Error:
Cannot assign to 'id' because it is a read-only property.
*/
