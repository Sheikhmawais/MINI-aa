// Increment Decrement
let count = 0;
function increase() {
  count++;
  document.getElementById("count").innerText = count;
}
function decrease() {
  if (count > 0) count--;
  document.getElementById("count").innerText = count;
}
function resetCount() {
  count = 0;
  document.getElementById("count").innerText = count;
}

// Show Hide Password
function togglePass() {
  const pass = document.getElementById("password");
  const btn = event.target;
  if (pass.type === "password") {
    pass.type = "text";
    btn.innerText = "Hide";
  } else {
    pass.type = "password";
    btn.innerText = "Show";
  }
}

// Even Odd
function checkNumber() {
  const num = document.getElementById("numberInput").value;
  const result = document.getElementById("result");

  if (num === "") {
    result.innerText = "Please enter a number";
    return;
  }

  result.innerText =
    num % 2 === 0 ? num + " is Even" : num + " is Odd";
}
