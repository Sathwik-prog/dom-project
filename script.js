// === Show first heading text (like previous examples) ===
alert("The first heading is " + document.getElementById("one").innerHTML);

// === Object and array (Sathwik instead of Asha) ===
const person = { name: "Sathwik", age: 22, tech: "JS" };
const fruits = ["Apple", "Banana", "Cherry", "Date"];
const out = document.getElementById("out");

// === Buttons for object/array demo ===
document.getElementById("showObject").onclick = function () {
  out.innerHTML = `Name: ${person.name}, Age: ${person.age}, Tech: ${person.tech}`;
};

document.getElementById("showArrayIndex").onclick = function () {
  out.innerHTML = `fruits[1] = ${fruits[1]}`;
};

document.getElementById("showJoin").onclick = function () {
  out.innerHTML = `Joined: ${fruits.join(", ")}`;
};

document.getElementById("popArray").onclick = function () {
  if (fruits.length === 0) {
    out.innerHTML = "Array is empty";
    return;
  }
  let popped = fruits.pop();
  out.innerHTML = `Popped: ${popped}<br>Now: ${fruits.join(", ")}`;
};

// === Form validation (simple like previous) ===
function validate(e) {
  e.preventDefault();
  let email = document.getElementById("email").value.trim();
  let pass = document.getElementById("password").value;
  let age = document.getElementById("age").value;
  let msg = "";

  if (!email) {
    msg = "Enter email";
  } else if (pass.length < 8) {
    msg = "Password >= 8 chars";
  } else if (age === "" || age < 12 || age > 50) {
    msg = "Age 12-50";
  } else {
    msg = "Login successful!";
  }

  document.getElementById("message").innerText = msg;
}
