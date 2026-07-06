const scriptURL = "https://script.google.com/macros/s/AKfycbwuheKETmfQ0zmNvNbaxvS4iw9ModyJYkMLP71ixxKehVVJ5BTFUGIZ0NVSCy21_GTO/exec";

const generateBtn = document.getElementById("generateBtn");
const output = document.getElementById("billingOutput");
const transaction = document.getElementById("transactionCount");

let count = 0;

generateBtn.addEventListener("click", generateBill);

function generateBill() {

    const name = document.getElementById("customerName").value.trim();
    const consumption = Number(document.getElementById("consumption").value);
    const type = document.getElementById("customerType").value;

    if (name === "" || consumption <= 0 || type === "") {
        alert("Please complete all fields.");
        return;
    }

    let rate;

    if (consumption <= 20) {
        rate = 25;
    }
    else if (consumption <= 40) {
        rate = 35;
    }
    else if (consumption <= 60) {
        rate = 45;
    }
    else {
        rate = 60;
    }

    let total = consumption * rate;

    let discount = 0;

    switch (type) {

        case "Senior Citizen":
            discount = total * 0.25;
            break;

        case "Solo Parent":
            discount = total * 0.15;
            break;

        default:
            discount = 0;

    }

    const finalAmount = total - discount;

    fetch(scriptURL, {
        method: "POST",
        body: JSON.stringify({
            customer: name,
            consumption: consumption,
            type: type,
            rate: rate,
            discount: discount,
            total: finalAmount
        })
    })
    .then(response => response.json())
    .then(data => {

        console.log("Saved to Google Sheets:", data);

        count++;
        transaction.textContent = count;

        // Display billing statement
        output.innerHTML = `
            <div class="statement">

                <p><strong>Customer:</strong> ${name}</p>

                <p><strong>Consumption:</strong> ${consumption} m³</p>

                <p><strong>Rate:</strong> ₱${rate.toFixed(2)} / m³</p>

                <p><strong>Customer Type:</strong> ${type}</p>

                <hr>

                <p>Subtotal: ₱${total.toFixed(2)}</p>

                <p>Discount: ₱${discount.toFixed(2)}</p>

                <p class="total">
                    Total Bill: ₱${finalAmount.toFixed(2)}
                </p>

            </div>
        `;

        document.getElementById("customerName").value = "";
        document.getElementById("consumption").value = "";
        document.getElementById("customerType").selectedIndex = 0;

    })
    .catch(error => {

        console.error("Error:", error);
        alert("Failed to save the transaction to Google Sheets.");

    });

}