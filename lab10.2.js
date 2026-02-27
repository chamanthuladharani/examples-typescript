var SimpleCalculator = /** @class */ (function () {
    function SimpleCalculator() {
    }
    SimpleCalculator.prototype.add = function (a, b) {
        return a + b;
    };
    SimpleCalculator.prototype.multiply = function (a, b) {
        return a * b;
    };
    return SimpleCalculator;
}());
// object creation
var calc = new SimpleCalculator();
// method calls
console.log(calc.add(2, 3)); // 5
console.log(calc.multiply(4, 5)); // 20
