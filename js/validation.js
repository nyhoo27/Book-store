// Setting dynamic min year for expiry input
const currentYear = new Date().getFullYear();
document.getElementById("Year").setAttribute("min", currentYear);
document.getElementById("Year").setAttribute("max", currentYear + 10);

document.getElementById("send").addEventListener("click", (e) => {
    e.preventDefault();

    // Getting user input
    const cardNum = document.getElementById("cardNum").value.trim();
    const expiryMonth = document.getElementById("Month").value.trim();
    const expiryYear = document.getElementById("Year").value.trim();
    const cvvCode = document.getElementById("cvv").value.trim();

    

    // Validating card number (16 digits & MasterCard)
    const masterCardRegex = /^5[1-5]\d{14}$|^2[2-7]\d{14}$/;
    if (!masterCardRegex.test(cardNum)) {
        alert("Invalid card number. Please enter a valid 16-digit MasterCard number.");
        location.reload();
        return;
    }

    // Validating expiry (card not expired)
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth() + 1; // 

    const expY = parseInt(expiryYear);
    const expM = parseInt(expiryMonth);

    if (isNaN(expY) || isNaN(expM) || expM < 1 || expM > 12) {
        alert("Invalid expiry date.");
        location.reload();
        return;
    }

    if (expY < currentYear || (expY === currentYear && expM < currentMonth)) {
        alert("Card has expired.");
        location.reload();
        return;
    }

    // Preparing data to send to API
    const data = {
        master_card: cardNum,
        exp_year: expY,
        exp_month: expM,
        cvv_code: cvvCode,
    };

    // Sending to API
    const url = "https://mudfoot.doc.stu.mmu.ac.uk/node/api/creditcard";

    fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    })
    .then((response) => {
        if (response.ok) {
            const last4 = cardNum.slice(-4);
            localStorage.setItem("last4", last4);
            alert("Card submitted successfully!");
            
            return response.json();
        } else {
            throw new Error("Failed to send card data. Status: " + response.status);
        }
    })
    .then((data) => {
        console.log("Server response:", data);
        // Redirect to success page
        window.location.href = "success.html";
    })
    .catch((error) => {
        console.error("Error:", error);
        alert("Something went wrong: " + error.message);
    });
});
