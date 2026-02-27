interface Calculator {
    add(a: number, b: number): number;
    multiply(a: number, b: number): number;
}

class SimpleCalculator implements Calculator {

    add(a: number, b: number): number {
        return a + b;
    }

    multiply(a: number, b: number): number {
        return a * b;
    }
}


let calc = new SimpleCalculator();
console.log(calc.add(2, 3));       
console.log(calc.multiply(4, 5));  
