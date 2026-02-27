// Function that accepts both type and interface
function printPoint(point) {
    console.log("x:", point.x);
    console.log("y:", point.y);
}
// Using type alias
var p1 = { x: 10, y: 20 };
// Using interface
var p2 = { x: 5, y: 15 };
// Function calls
printPoint(p1);
printPoint(p2);
