
// Get HTML elements
const amountInput = document.getElementById("amount");
const rateInput = document.getElementById("rate");
const tenureInput = document.getElementById("tenure");

const error = document.getElementById("error");

// Format amount in Indian Rupees
function formatMoney(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);
}

// Calculate monthly EMI
function calculateEMI() {

  const P = Number(amountInput.value);
  const annualRate = Number(rateInput.value);
  const years = Number(tenureInput.value);

  error.textContent = "";

  // Validate empty and invalid inputs
  if (
    amountInput.value.trim() === "" ||
    rateInput.value.trim() === "" ||
    tenureInput.value.trim() === "" ||
    !Number.isFinite(P) ||
    !Number.isFinite(annualRate) ||
    !Number.isFinite(years) ||
    P <= 0 ||
    annualRate < 0 ||
    years <= 0 ||
    years > 100
  ) {
    error.textContent =
      "Please enter a valid loan amount, interest rate and tenure.";
    return;
  }

  // Convert years into months
  const N = Math.round(years * 12);

  if (!Number.isSafeInteger(N) || N < 1 || N > 1200) {
    error.textContent =
      "Tenure must be between 1 and 1200 monthly instalments.";
    return;
  }

  // Convert annual interest rate into monthly interest rate
  const R = annualRate / 12 / 100;

  let emi;

  // Handle zero-interest loans
  if (R === 0) {
    emi = P / N;
  } else {

    // EMI reducing balance formula
    const power = Math.pow(1 + R, N);

    if (!Number.isFinite(power) || power === 1) {
      error.textContent =
        "The entered interest rate is too high to calculate.";
      return;
    }

    emi = (P * R * power) / (power - 1);
  }

  // Calculate total payment and interest
  const totalPayment = emi * N;
  const totalInterest = totalPayment - P;

  if (
    !Number.isFinite(emi) ||
    !Number.isFinite(totalPayment) ||
    !Number.isFinite(totalInterest)
  ) {
    error.textContent =
      "Unable to calculate. Please enter smaller values.";
    return;
  }

  // Display calculated results
  document.getElementById("emi").textContent =
    formatMoney(emi);

  document.getElementById("principal").textContent =
    formatMoney(P);

  document.getElementById("interest").textContent =
    formatMoney(totalInterest);

  document.getElementById("total").textContent =
    formatMoney(totalPayment);

  document.getElementById("months").textContent = N;
}

// Reset calculator
function resetCalculator() {

  amountInput.value = "";
  rateInput.value = "";
  tenureInput.value = "";

  document.getElementById("emi").textContent = "₹0.00";
  document.getElementById("principal").textContent = "₹0.00";
  document.getElementById("interest").textContent = "₹0.00";
  document.getElementById("total").textContent = "₹0.00";
  document.getElementById("months").textContent = "0";

  error.textContent = "";
}

// Button click events
document.getElementById("calculateBtn")
  .addEventListener("click", calculateEMI);

document.getElementById("resetBtn")
  .addEventListener("click", resetCalculator);
