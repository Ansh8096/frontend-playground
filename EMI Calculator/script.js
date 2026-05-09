document.addEventListener("DOMContentLoaded", function () { // 'DOMContentLoaded' means: “Run this code only after the HTML is fully loaded.”
    // Getting Elements from HTML...
    const loanAmountInput = document.getElementById("loan-amount");
    const interestRateInput = document.getElementById("interest-rate");
    const loanTenureInput = document.getElementById("loan-tenure");

    const loanAmountDisplay = document.getElementById("loan-amount-display");
    const interestRateDisplay = document.getElementById("interest-rate-display");
    const loanTenureDisplay = document.getElementById("loan-tenure-display");

    const emiResult = document.getElementById("emi-result")

    // we are only defining the function here...
    // This function runs whenever sliders move...
    function updateEMI() {

        // Step A: Get Current Values...
        const loanAmount = parseFloat(loanAmountInput.value);
        const annualInterestRate = parseFloat(interestRateInput.value);
        const loanTenure = parseInt(loanTenureInput.value);

        // Step B: Convert Annual Interest to Monthly...
        const monthlyInterestRate = annualInterestRate / (12 * 100);
        // Step C: Convert Years to Months...
        const numberOfMonths = loanTenure * 12;

        // Step D: EMI Formula...
        const emi = (loanAmount * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfMonths)) /
                    (Math.pow(1 + monthlyInterestRate, numberOfMonths) - 1);

        // Updating the UI...            
        loanAmountDisplay.textContent =  `₹ ${loanAmount.toLocaleString()}`; // toLocaleString() formats number like: 1000000 → 1,000,000
        interestRateDisplay.textContent = `${annualInterestRate}%`;
        loanTenureDisplay.textContent =    `${loanTenure} Yr`;

        emiResult.textContent = emi.toFixed(2); // 'toFixed()' refers to the no of digits after decimal...
        
        // Updating Slider....
        updateSliderFill(loanAmountInput);
        updateSliderFill(interestRateInput);
        updateSliderFill(loanTenureInput);
    }
    
    // Event Listeners: 
    // Whenever slider moves → run updateEMI()
    loanAmountInput.addEventListener("input",updateEMI);
    interestRateInput.addEventListener("input",updateEMI);
    loanTenureInput.addEventListener("input",updateEMI);

    // Initial call of updateEMI() function...
    updateEMI();
});

// this add color to slider...
function updateSliderFill(slider) {
    const percent = (slider.value - slider.min) / 
                    (slider.max - slider.min) * 100;
    slider.style.backgroundSize = percent + "% 100%";
}