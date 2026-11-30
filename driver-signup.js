// Simple registration validation for local forms.
const form = document.getElementById("signup-form");

// Show one alert and focus the field that needs correction.
function showError(field, message) {
    alert(message);
    field.focus();
    return false;
}

// Check all required fields, including dropdowns, files and checkboxes.
function checkRequiredFields() {
    const fields = form.querySelectorAll("[required]");
    for (let i = 0; i < fields.length; i++) {
        const field = fields[i];
        const label = form.querySelector('label[for="' + field.id + '"]');
        const name = label ? label.textContent.trim() : field.name;
        if (field.type === "checkbox") {
            if (!field.checked) return showError(field, "Please accept: " + name);
        } else if (field.value.trim() === "") {
            return showError(field, "Please complete: " + name);
        }
    }
    return true;
}

// Accept an ordinary Pakistani mobile number with or without spaces/dashes.
function validMobile(value) {
    const phone = value.replaceAll(" ", "").replaceAll("-", "");
    if (phone.length !== 11 || !phone.startsWith("03")) return false;
    for (let i = 0; i < phone.length; i++) {
        if (phone[i] < "0" || phone[i] > "9") return false;
    }
    return true;
}

function todayDate() {
    const today = new Date();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    return today.getFullYear() + "-" + month + "-" + day;
}

function validateForm() {
    if (!checkRequiredFields()) return false;

    const mobile = document.getElementById("mobile");
    const email = document.getElementById("email");
    const birth = document.getElementById("birth-date");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirm-password");

    if (birth.value > todayDate()) {
        return showError(birth, "Date of birth cannot be in the future.");
    }
    if (!validMobile(mobile.value)) {
        return showError(mobile, "Enter an 11-digit mobile number starting with 03.");
    }
    if (email.validity.typeMismatch) {
        return showError(email, "Enter a valid email address.");
    }
    const alternate = document.getElementById("alternative-mobile");
    if (alternate.value.trim() !== "" && !validMobile(alternate.value)) {
        return showError(alternate, "Enter a valid alternative mobile number.");
    }

    const cnic = document.getElementById("cnic");
    const digits = cnic.value.replaceAll("-", "").replaceAll(" ", "");
    if (digits.length !== 13) {
        return showError(cnic, "CNIC must contain 13 digits.");
    }
    for (let i = 0; i < digits.length; i++) {
        if (digits[i] < "0" || digits[i] > "9") {
            return showError(cnic, "CNIC must contain digits only, apart from spaces or dashes.");
        }
    }

    const expiry = document.getElementById("licence-expiry");
    if (expiry.value < todayDate()) {
        return showError(expiry, "Driving licence has expired.");
    }
    const year = document.getElementById("model-year");
    const modelYear = Number(year.value);
    if (!Number.isInteger(modelYear) || modelYear < 1900 || modelYear > new Date().getFullYear()) {
        return showError(year, "Enter a valid vehicle model year.");
    }
    const fuel = document.getElementById("fuel-efficiency");
    if (fuel.validity.badInput || (fuel.value !== "" && Number(fuel.value) <= 0)) {
        return showError(fuel, "Fuel efficiency must be greater than zero.");
    }

    if (password.value.length < 8) {
        return showError(password, "Password must have at least 8 characters.");
    }
    if (password.value !== confirmPassword.value) {
        return showError(confirmPassword, "Passwords do not match.");
    }
    return true;
}

// Prevent real submission. No registration data is saved or uploaded.
form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (validateForm()) {
        alert("Form validated successfully. No account created or data uploaded.");
        document.getElementById("submit-message").textContent = "Form validated successfully. No account created or data uploaded.";
    }
});

// Enable the submit button only after the event handler is ready.
form.querySelector('button[type="submit"]').disabled = false;
