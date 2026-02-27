// Get the input element as unknown
let inputElement: unknown = document.getElementById("username");

// Function to read and print input value
function printInputValue(): void {
  if (inputElement instanceof HTMLInputElement) {
    console.log("Input Value:", inputElement.value);
  } else {
    console.log("Input element not found or wrong type");
  }
}
