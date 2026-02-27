// Get the input element as unknown
var inputElement = document.getElementById("username");
// Function to read and print input value
function printInputValue() {
    if (inputElement instanceof HTMLInputElement) {
        console.log("Input Value:", inputElement.value);
    }
    else {
        console.log("Input element not found or wrong type");
    }
}
