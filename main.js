// Get counter element
let counterDisplay = document.getElementById("counter");

// Initialize counter
let count = 0;

// Function to increase counter
function increase() {
  count++;
  counterDisplay.innerText = count;
}

// Function to decrease counter
function decrease() {
  count--;
  counterDisplay.innerText = count;
}

// Function to reset counter
function reset() {
  count = 0;
  counterDisplay.innerText = count;
}
