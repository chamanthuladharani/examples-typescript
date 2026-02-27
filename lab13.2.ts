class Student {
  public name: string;      // public variable
  private rollNo: number;   // private variable

  // Constructor
  constructor(name: string, rollNo: number) {
    this.name = name;
    this.rollNo = rollNo;
  }

  // Public method to access private variable
  showRollNo(): void {
    console.log("Roll No:", this.rollNo);
  }
}

// Object creation
let s2 = new Student("Bhavana", 101);

// Accessing public member
console.log("Name:", s2.name);

// Accessing private member through method
s2.showRollNo();

/*
❌ This will cause an ERROR:
console.log(s2.rollNo);
Reason: rollNo is private
*/
