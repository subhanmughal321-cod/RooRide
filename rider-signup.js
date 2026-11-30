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
    if (password.value.length < 8) {
        return showError(password, "Password must have at least 8 characters.");
    }
    if (password.value !== confirmPassword.value) {
        return showError(confirmPassword, "Passwords do not match.");
    }
    return true;
}

// Keep the existing conditional student section and show-password option.
const occupation = document.getElementById("occupation");
const studentSection = document.getElementById("student-section");
const university = document.getElementById("university");
function toggleStudentFields() {
    if (occupation.value === "student") {
        studentSection.classList.remove("is-hidden");
        university.required = true;
    } else {
        studentSection.classList.add("is-hidden");
        university.required = false;
    }
}
occupation.addEventListener("change", toggleStudentFields);
toggleStudentFields();

document.getElementById("show-password").addEventListener("change", function () {
    let type = "password";
    if (this.checked) type = "text";
    document.getElementById("password").type = type;
    document.getElementById("confirm-password").type = type;
});

// Prevent real submission. No registration data is saved or uploaded.
form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (validateForm()) {
        alert("Form validated successfully. No account created or data uploaded.");
        document.getElementById("form-message").textContent = "Form validated successfully. No account created or data uploaded.";
    }
});

// Enable the submit button only after the event handler is ready.
form.querySelector('button[type="submit"]').disabled = false;
