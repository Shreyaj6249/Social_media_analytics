// Step 1: get the elements
const nameInput = document.getElementById("fullName");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirmPassword");
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmError = document.getElementById("confirmError");
const messageBox = document.getElementById("messageBox");
const registerBtn = document.getElementById("registerBtn");

// Same email check as the login page
function isValidEmail(email) {
    let atPosition = email.indexOf("@");
    let lastDot = email.lastIndexOf(".");

    if (email.indexOf(" ") !== -1) {
        return false;
    }
    if (atPosition < 1) {
        return false;
    }
    if (lastDot < atPosition + 2) {
        return false;
    }
    if (lastDot === email.length - 1) {
        return false;
    }
    return true;
}

function showMessage(text, styleClass) {
    messageBox.innerText = text;
    messageBox.className = "message-box " + styleClass;
    messageBox.style.display = "block";
}

// Get the saved list of users (an empty list if nobody registered yet)
function getUsers() {
    return JSON.parse(localStorage.getItem("sp_users") || "[]");
}

registerBtn.addEventListener("click", function () {

    // clear old errors
    nameError.innerText = "";
    emailError.innerText = "";
    passwordError.innerText = "";
    confirmError.innerText = "";
    messageBox.style.display = "none";

    let name = nameInput.value.trim();
    let email = emailInput.value.trim();
    let password = passwordInput.value;
    let confirmPassword = confirmInput.value;

    let allOk = true;

    if (name === "") {
        nameError.innerText = "Please enter your name.";
        allOk = false;
    }

    if (email === "") {
        emailError.innerText = "Please enter your email.";
        allOk = false;
    } else if (isValidEmail(email) === false) {
        emailError.innerText = "Please enter a valid email address.";
        allOk = false;
    }

    if (password === "") {
        passwordError.innerText = "Please enter a password.";
        allOk = false;
    } else if (password.length < 6) {
        passwordError.innerText = "Password must be at least 6 characters.";
        allOk = false;
    }

    if (confirmPassword !== password) {
        confirmError.innerText = "Passwords do not match.";
        allOk = false;
    }

    if (allOk === false) {
        return;     // stop here, show the errors
    }

    // is this email already used?
    let users = getUsers();
    let alreadyUsed = (email === "demo@gmail.com");
    for (let i = 0; i < users.length; i++) {
        if (users[i].email === email) {
            alreadyUsed = true;
        }
    }
    if (alreadyUsed === true) {
        emailError.innerText = "This email is already registered.";
        return;
    }

    // save the new user.
    // NOTE: a real website NEVER saves passwords like this. This is only a
    // frontend simulation for the college project.
    users.push({ name: name, email: email, password: password });
    localStorage.setItem("sp_users", JSON.stringify(users));

    showMessage("Account created! Taking you to login...", "message-success");
    setTimeout(function () {
        window.location.href = "login.html?registered=1";
    }, 1200);
});
