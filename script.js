const amountInput = document.getElementById('amount');
const fromSelect = document.getElementById('fromCurrency');
const toSelect = document.getElementById('toCurrency');
const resultInput = document.getElementById('result');
const convertBtn = document.getElementById('convertBtn');

// 1. The function that gets the data
async function updateRates() {
    const from = fromSelect.value;
    const to = toSelect.value;
    const amount = amountInput.value;

    // We use a free API that provides exchange rates
    const apiURL = `https://open.er-api.com/v6/latest/${from}`;

    try {
        status("Loading...");
        const response = await fetch(apiURL);
        const data = await response.json();
        
        // Find the specific rate for the "TO" currency
        const rate = data.rates[to];
        
        // Math: Multiply input by the rate
        const convertedAmount = (amount * rate).toFixed(2);
        
        // Display it
        resultInput.value = `${convertedAmount} ${to}`;
        status("SYSTEM_READY");
    } catch (error) {
        console.error("API Error:", error);
        resultInput.value = "Error";
        status("CONNECTION_FAILED");
    }
}

function status(text) {
    document.querySelector('.footer-note').innerText = text;
}

// 2. Event Listeners (Triggers)
// Update when the button is clicked
convertBtn.addEventListener('click', updateRates);

// Update instantly when typing or changing dropdowns
amountInput.addEventListener('input', updateRates);
fromSelect.addEventListener('change', updateRates);
toSelect.addEventListener('change', updateRates);

// 3. Run once when page loads
updateRates();
