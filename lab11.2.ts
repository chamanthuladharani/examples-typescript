// Type alias for Point
type PointType = {
    x: number;
    y: number;
};

// Interface for Point
interface PointInterface {
    x: number;
    y: number;
}

// Function that accepts both type and interface
function printPoint(point: PointType | PointInterface): void {
    console.log("x:", point.x);
    console.log("y:", point.y);
}

// Using type alias
let p1: PointType = { x: 10, y: 20 };

// Using interface
let p2: PointInterface = { x: 5, y: 15 };

// Function calls
printPoint(p1);
printPoint(p2);
