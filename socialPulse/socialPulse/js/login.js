// Step 1: get the elements we need from the page
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const messageBox = document.getElementById("messageBox");
const loginBtn = document.getElementById("loginBtn");

// Demo credentials (sample only, NOT real authentication)
const demoEmail = "demo@gmail.com";
const demoPassword = "12345";

// Function to check if an email looks correct
function isValidEmail(email) {
    let atPosition = email.indexOf("@");
    let lastDot = email.lastIndexOf(".");

    if (email.indexOf(" ") !== -1) {
        return false;          // spaces are not allowed
    }
    if (atPosition < 1) {
        return false;          // no @, or @ is the first character
    }
    if (lastDot < atPosition + 2) {
        return false;          // no dot after the @ (like gmail.com)
    }
    if (lastDot === email.length - 1) {
        return false;          // dot is the last character
    }
    return true;
}

// Function to show a message in the message box
function showMessage(text, styleClass) {
    messageBox.innerText = text;
    messageBox.className = "message-box " + styleClass;
    messageBox.style.display = "block";
}

// NEW: look for a user that was created on the Register page.
// localStorage is like sessionStorage, but it is NOT cleared when you close the tab.
// It can only store text, so the list of users is saved as JSON text
// and JSON.parse turns that text back into a real list.
function findRegisteredUser(email, password) {
    let users = JSON.parse(localStorage.getItem("sp_users") || "[]");
    for (let i = 0; i < users.length; i++) {
        if (users[i].email === email && users[i].password === password) {
            return users[i];
        }
    }
    return null;
}

// NEW: if we came here from the Register page, show a success message.
// "location.search" is the part of the address after the "?"
if (window.location.search.indexOf("registered=1") !== -1) {
    showMessage("Account created! Please login.", "message-success");
}

// Step 2: run this code when the Login button is clicked
loginBtn.addEventListener("click", function () {

    // clear old errors first
    emailError.innerText = "";
    passwordError.innerText = "";
    messageBox.style.display = "none";

    // read what the user typed
    let email = emailInput.value.trim();
    let password = passwordInput.value;

    // check the fields one by one
    let allOk = true;

    if (email === "") {
        emailError.innerText = "Please enter your email.";
        allOk = false;
    } else if (isValidEmail(email) === false) {
        emailError.innerText = "Please enter a valid email address.";
        allOk = false;
    }

    if (password === "") {
        passwordError.innerText = "Please enter your password.";
        allOk = false;
    }

    // if the fields are fine, check the credentials
    if (allOk === true) {
        let savedUser = findRegisteredUser(email, password);

        if (email === demoEmail && password === demoPassword) {
            // NEW: remember that the user is logged in (common.js checks this)
            sessionStorage.setItem("loggedIn", "true");
            sessionStorage.setItem("userName", "Demo User");
            window.location.href = "dashboard.html";
        } else if (savedUser !== null) {
            sessionStorage.setItem("loggedIn", "true");
            sessionStorage.setItem("userName", savedUser.name);
            window.location.href = "dashboard.html";
        } else {
            showMessage("Wrong email or password. Please try again.", "message-error");
        }
    }
});

// NEW: pressing Enter in the password box also logs in
passwordInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        loginBtn.click();
    }
});
