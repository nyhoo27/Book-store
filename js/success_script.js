// Displaying the last 4 digits of the card number
document.addEventListener("DOMContentLoaded", () => {
    const last4 = localStorage.getItem("last4");
    if (last4) {
        document.getElementById("confirmationMessage").textContent = `Your Card xxxx xxxx xxxx ${last4} has been saved.`;
    } else {
        document.getElementById("confirmationMessage").textContent = `No card info found.`;
    }
});