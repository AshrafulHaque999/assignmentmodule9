// =========================
// getElementById()
// =========================

const title = document.getElementById("title");

// =========================
// querySelector()
// =========================

const description = document.querySelector(".description");

// =========================
// querySelectorAll()
// =========================

const buttons = document.querySelectorAll("button");

console.log(buttons);

// =========================
// Change Text Content
// =========================

title.textContent = "Updated DOM Assignment";

// =========================
// Change HTML Content
// =========================

description.innerHTML =
  "<strong>Text changed using JavaScript</strong>";

// =========================
// Change CSS Style
// =========================

title.style.color = "blue";
title.style.textAlign = "center";

// =========================
// Click Event
// =========================

document
  .getElementById("changeBtn")
  .addEventListener("click", () => {

    title.textContent = "Button Clicked!";
    title.style.color = "red";

  });

// =========================
// Create New Element
// =========================

document
  .getElementById("addBtn")
  .addEventListener("click", () => {

    const newElement =
      document.createElement("p");

    newElement.textContent =
      "New Paragraph Added";

    document
      .getElementById("container")
      .appendChild(newElement);

  });

// =========================
// Remove Element
// =========================

document
  .getElementById("removeBtn")
  .addEventListener("click", () => {

    const box =
      document.querySelector(".box");

    if(box) {
      box.remove();
    }

  });

// =========================
// Input Event
// =========================

document
  .getElementById("nameInput")
  .addEventListener("input", (event) => {

    document.getElementById("output")
      .textContent =
      "You Typed: " + event.target.value;

  });

// =========================
// Submit Event
// =========================

document
  .getElementById("myForm")
  .addEventListener("submit", (event) => {

    event.preventDefault();

    alert("Form Submitted Successfully!");

  });

// =========================
// setTimeout Example
// =========================

setTimeout(() => {
  console.log("Hello World");
}, 3000);

// =========================
// Digital Clock
// =========================

setInterval(() => {
  console.log(
    new Date().toLocaleTimeString()
  );
}, 1000);

// =========================
// Callback Example
// =========================

function executeTask(callback) {
  callback();
}

executeTask(() => {
  console.log("Callback Executed");
});

// =========================
// Promise Example
// =========================

const myPromise = new Promise(
  (resolve, reject) => {

    setTimeout(() => {
      resolve("Promise Resolved");
    }, 2000);

  }
);

myPromise
  .then(result => console.log(result))
  .catch(error => console.log(error));

// =========================
// Async Await Example
// =========================

async function loadData() {

  try {

    const result =
      await myPromise;

    console.log(result);

  } catch(error) {

    console.log(error);

  }
}

loadData();