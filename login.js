// Sample accounts for local frontend testing only.
// In the real system, the backend will check a hashed password and account role.
const users = [
    { email: "rider@example.com", password: "RooRide123", role: "Rider" },
    { email: "driver@example.com", password: "RooRide123", role: "Driver" }
];

const form = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const message = document.getElementById("message");
const successPanel = document.getElementById("successPanel");
const toggle = document.getElementById("togglePassword");

// Show or hide the password.
toggle.addEventListener("click", function () {
    const isHidden = password.type === "password";
    password.type = isHidden ? "text" : "password";
    toggle.textContent = isHidden ? "Hide" : "Show";
    toggle.setAttribute("aria-pressed", String(isHidden));
});

// Check the email and password and identify the account role.
form.addEventListener("submit", function (event) {
    event.preventDefault();
    message.textContent = "";
    let user = null;

    for (let i = 0; i < users.length; i++) {
        if (users[i].email === email.value.trim().toLowerCase() &&
            users[i].password === password.value) {
            user = users[i];
            break;
        }
    }

    if (user === null) {
        message.textContent = "Incorrect email or password. Please try again.";
    } else {
        const details = new URLSearchParams(window.location.search);

        // Only a rider can continue a booking search.
        if (details.get("intent") === "booking" && user.role !== "Rider") {
            message.textContent = "Please log in using a rider account.";
            return;
        }

        // Offering a ride requires a driver account.
        if (details.get("intent") === "offer" && user.role !== "Driver") {
            message.textContent = "Please log in using a driver account to offer a ride.";
            return;
        }

        // Rider dashboard is now ready. Preserve homepage search parameters.
        if (user.role === "Rider") {
            window.location.href = "rider-dashboard.html" + window.location.search;
            return;
        }

        // Driver dashboard is now ready.
        if (user.role === "Driver") {
            window.location.href = "driver-dashboard.html" + window.location.search;
            return;
        }
    }
});

// Sample account buttons fill the form; the user still clicks Log in.
function fillSample(index) {
    if (!successPanel.hidden) return;
    email.value = users[index].email;
    password.value = users[index].password;
    message.textContent = "";
    document.getElementById("loginButton").focus();
}

document.getElementById("riderSample").addEventListener("click", function () {
    fillSample(0);
});

document.getElementById("driverSample").addEventListener("click", function () {
    fillSample(1);
});

// Return to the login form.
document.getElementById("logoutButton").addEventListener("click", function () {
    successPanel.hidden = true;
    form.hidden = false;
    form.reset();
    email.focus();
});

// Enable only after the submit handler is ready.
document.getElementById("loginButton").disabled = false;
