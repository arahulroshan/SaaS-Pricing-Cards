
const billingToggle = document.getElementById("billingToggle");

const monthlyLabel = document.getElementById("monthlyLabel");
const yearlyLabel = document.getElementById("yearlyLabel");

const amounts = document.querySelectorAll(".amount");
const billingNotes = document.querySelectorAll(".billing-note");
const periods = document.querySelectorAll(".period");

// BILLING TOGGLE
billingToggle.addEventListener("change", function () {

    const isYearly = billingToggle.checked;

    // UPDATE PRICES
    amounts.forEach(amount => {

        const monthlyPrice = amount.dataset.monthly;
        const yearlyPrice = amount.dataset.yearly;

        amount.textContent = isYearly
            ? yearlyPrice
            : monthlyPrice;

    });

    // UPDATE BILLING TEXT
    billingNotes.forEach(note => {

        note.textContent = isYearly
            ? "Billed annually"
            : "Billed monthly";

    });

    // UPDATE PRICE PERIOD
    periods.forEach(period => {

        period.textContent = isYearly
            ? "/year"
            : "/month";

    });

    // UPDATE ACTIVE LABEL
    monthlyLabel.classList.toggle("active", !isYearly);
    yearlyLabel.classList.toggle("active", isYearly);

});

// PLAN BUTTON INTERACTION
const planButtons = document.querySelectorAll(".plan-btn");

planButtons.forEach(button => {

    button.addEventListener("click", function () {

        const planName = this.closest(".pricing-card")
            .querySelector("h2").textContent;

        alert("Thank you for choosing the " + planName + " plan!");

    });

});

console.log("Planify Pricing Website Loaded Successfully!");
