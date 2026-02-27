// Numeric enum
enum Direction {
  Up,
  Down,
  Left,
  Right
}

// String enum
enum Status {
  PENDING = "PENDING",
  SUCCESS = "SUCCESS",
  FAILED = "FAILED"
}

// Function accepting both enums
function printStatusOrDirection(value: Direction | Status): void {
  console.log("Value:", value);
}

// Variables
let d: Direction = Direction.Right;
let s: Status = Status.SUCCESS;

// Printing values
console.log("Direction variable =", d); // prints number (3)
console.log("Status variable =", s);    // prints string (SUCCESS)

// Function calls
printStatusOrDirection(d);
printStatusOrDirection(s);
