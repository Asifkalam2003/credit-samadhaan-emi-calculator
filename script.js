
// Get HTML elements
const loanAmount = document.getElementById("loanAmount");
const amountRange = document.getElementById("amountRange");

const interestRate = document.getElementById("interestRate");
const rateRange = document.getElementById("rateRange");

const loanTenure = document.getElementById("loanTenure");
const tenureRange = document.getElementById("tenureRange");

const monthsBtn = document.getElementById("monthsBtn");
const yearsBtn = document.getElementById("yearsBtn");

const monthlyEmi = document.getElementById("monthlyEmi");
const principalAmount = document.getElementById("principalAmount");
const totalInterest = document.getElementById("totalInterest");
const totalPayment = document.getElementById("totalPayment");

const principalBar = document.getElementById("principalBar");
const interestBar = document.getElementById("interestBar");

const resetBtn = document.getElementById("resetBtn");

let tenureType = "months";

// Currency formatter
const formatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
});

function formatCurrency(value) {
    return formatter.format(value);
}

// EMI calculation function
function calculateEMI() {
    const principal = Number(loanAmount.value);
    const annualRate = Number(interestRate.value);
    const tenureValue = Number(loanTenure.value);

    // Validate inputs
    if (
        loanAmount.value === "" ||
        interestRate.value === "" ||
        loanTenure.value === "" ||
        !Number.isFinite(principal) ||
        !Number.isFinite(annualRate) ||
        !Number.isFinite(tenureValue) ||
        principal <= 0 ||
        annualRate < 0 ||
        annualRate > 50 ||
        tenureValue <= 0
    ) {
        return;
    }

    // Convert years into months
    const months = tenureType === "years"
        ? tenureValue * 12
        : tenureValue;

    if (months > 600) {
        return;
    }

    // Calculate monthly interest rate
    const monthlyRate = annualRate / 12 / 100;

    let emi;

    // EMI calculation
    if (monthlyRate === 0) {
        emi = principal / months;
    } else {
        const power = Math.pow(1 + monthlyRate, months);

        emi = principal * monthlyRate * power / (power - 1);
    }

    // Calculate total payment and interest
    const totalAmount = emi * months;
    const interest = totalAmount - principal;

    // Update results
    monthlyEmi.textContent = formatCurrency(emi);
    principalAmount.textContent = formatCurrency(principal);
    totalInterest.textContent = formatCurrency(interest);
    totalPayment.textContent = formatCurrency(totalAmount);

    // Update payment breakdown
    const principalPercentage = (principal / totalAmount) * 100;
    const interestPercentage = 100 - principalPercentage;

    principalBar.style.width = principalPercentage + "%";
    interestBar.style.width = interestPercentage + "%";
}

// Loan amount input and slider synchronization
loanAmount.addEventListener("input", () => {
    amountRange.value = loanAmount.value;
    calculateEMI();
});

amountRange.addEventListener("input", () => {
    loanAmount.value = amountRange.value;
    calculateEMI();
});

// Interest rate input and slider synchronization
interestRate.addEventListener("input", () => {
    rateRange.value = interestRate.value;
    calculateEMI();
});

rateRange.addEventListener("input", () => {
    interestRate.value = rateRange.value;
    calculateEMI();
});

// Loan tenure input and slider synchronization
loanTenure.addEventListener("input", () => {
    tenureRange.value = loanTenure.value;
    calculateEMI();
});

tenureRange.addEventListener("input", () => {
    loanTenure.value = tenureRange.value;
    calculateEMI();
});

// Switch to months
monthsBtn.addEventListener("click", () => {
    tenureType = "months";

    monthsBtn.classList.add("active");
    yearsBtn.classList.remove("active");

    loanTenure.value = 60;

    tenureRange.min = 1;
    tenureRange.max = 600;
    tenureRange.value = 60;

    calculateEMI();
});

// Switch to years
yearsBtn.addEventListener("click", () => {
    tenureType = "years";

    yearsBtn.classList.add("active");
    monthsBtn.classList.remove("active");

    loanTenure.value = 5;

    tenureRange.min = 1;
    tenureRange.max = 50;
    tenureRange.value = 5;

    calculateEMI();
});

// Reset calculator
resetBtn.addEventListener("click", () => {
    loanAmount.value = 500000;
    amountRange.value = 500000;

    interestRate.value = 9;
    rateRange.value = 9;

    tenureType = "months";

    loanTenure.value = 60;

    tenureRange.min = 1;
    tenureRange.max = 600;
    tenureRange.value = 60;

    monthsBtn.classList.add("active");
    yearsBtn.classList.remove("active");

    calculateEMI();
});

// Calculate EMI when page loads
calculateEMI();
