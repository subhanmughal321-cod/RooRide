// Local frontend only: validate inputs without sending or storing private data.
const form = document.getElementById("signup-form");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");
const message = document.getElementById("form-message");
const today = new Date();
const localDate = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,"0")}-${String(today.getDate()).padStart(2,"0")}`;
const birth = document.getElementById("birth-date");
const expiry = document.getElementById("licence-expiry");
const year = document.getElementById("model-year");
if (birth) birth.max = localDate;
if (expiry) expiry.min = localDate;
if (year) year.max = today.getFullYear();
function checkPasswords() {
    confirmPassword.setCustomValidity(password.value !== confirmPassword.value ? "Passwords do not match." : "");
}
password.addEventListener("input", checkPasswords);
confirmPassword.addEventListener("input", checkPasswords);
form.addEventListener("submit", function(event) {
    event.preventDefault();
    checkPasswords();
    if (!form.reportValidity()) return;
    message.textContent = "Form validated successfully. No account was created and no information was saved or uploaded.";
    form.reset();
});
form.querySelector("button[type=submit]").disabled = false;
