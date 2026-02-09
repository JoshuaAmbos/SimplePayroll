const calculateBtn = document.getElementById("calculatebtn");
const payslipContainer = document.getElementById("payslip-container");

const nameInput = document.getElementById("employee-name-field");
const rateInput = document.getElementById("hourly-rate-field");
const hoursInput = document.getElementById("hours-worked-field");

const psName = document.getElementById("ps-name");
const psGross = document.getElementById("ps-gross");
const psTax = document.getElementById("ps-tax");
const psSss = document.getElementById("ps-sss");
const psPhil = document.getElementById("ps-philhealth");
const psPagibig = document.getElementById("ps-pagibig");
const psNet = document.getElementById("ps-net");

calculateBtn.addEventListener("click", () => {
  const name = nameInput.value;
  const rate = parseFloat(rateInput.value) || 0; // default to 0 if empty
  const hours = parseFloat(hoursInput.value) || 0;

  const grossPay = rate * hours;

  const annualPay = grossPay * 12;

  let tax = 0;
  let sss = 0;
  let philHealth = 0;
  let pagIbig = 0;
  let netPay = 0;

  if (annualPay < 250000) {
    netPay = grossPay;

    psTax.textContent = "N/A";
    psSss.textContent = "N/A";
    psPhil.textContent = "N/A";
    psPagibig.textContent = "N/A";
  } else {
    tax = grossPay * 0.2;
    sss = 750;
    philHealth = 500;
    pagIbig = 800;

    const totalDeductions = tax + sss + philHealth + pagIbig;
    netPay = grossPay - totalDeductions;

    psTax.textContent = "₱ " + tax.toFixed(2);
    psSss.textContent = "₱ " + sss.toFixed(2);
    psPhil.textContent = "₱ " + philHealth.toFixed(2);
    psPagibig.textContent = "₱ " + pagIbig.toFixed(2);
  }

  psName.textContent = name || "Unknown Employee";
  psGross.textContent = "₱ " + grossPay.toFixed(2);
  psNet.textContent = "₱ " + netPay.toFixed(2);

  payslipContainer.classList.remove("d-none");
});
