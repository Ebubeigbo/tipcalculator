let billInput = document.getElementById("bill");
let peopleInput = document.getElementById("people");
let customInput = document.getElementById("custom");
let tipButtons = document.querySelectorAll(".tip-btn");
let tipOut = document.getElementById("tip-amount");
let totalOut = document.getElementById("total-amount");
let resetBtn = document.getElementById("reset");
let errorMsg = document.getElementById("error");
let peopleField = document.getElementById("people-field");

let tipPercent = 0;

let calculate = () => {
  let bill = parseFloat(billInput.value) || 0;
  let people = parseInt(peopleInput.value, 10) || 0;

  // "Can't be zero" only once the user has typed something in the field
  let peopleInvalid = peopleInput.value !== "" && people < 1;
  errorMsg.hidden = !peopleInvalid;
  peopleField.classList.toggle("invalid", peopleInvalid);

  if (bill > 0 && people >= 1) {
    let tipPerPerson = (bill * tipPercent) / 100 / people;
    let totalPerPerson = bill / people + tipPerPerson;
    tipOut.textContent = "$" + tipPerPerson.toFixed(2);
    totalOut.textContent = "$" + totalPerPerson.toFixed(2);
  } else {
    tipOut.textContent = "$0.00";
    totalOut.textContent = "$0.00";
  }

  resetBtn.disabled = !(billInput.value || peopleInput.value || customInput.value || tipPercent);
}

tipButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tipPercent = Number(btn.dataset.tip);
    customInput.value = "";
    tipButtons.forEach((b) => b.classList.toggle("active", b === btn));
    calculate();
  });
});

customInput.addEventListener("input", () => {
  tipPercent = parseFloat(customInput.value) || 0;
  tipButtons.forEach((b) => b.classList.remove("active"));
  calculate();
});

billInput.addEventListener("input", calculate);
peopleInput.addEventListener("input", calculate);

resetBtn.addEventListener("click", () => {
  billInput.value = "";
  peopleInput.value = "";
  customInput.value = "";
  tipPercent = 0;
  tipButtons.forEach((b) => b.classList.remove("active"));
  calculate();
});

calculate();
