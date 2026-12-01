// common.js - runs on every page AFTER login (dashboard, connect, analytics...)

// 1) Login check.
// sessionStorage is a small box inside the browser tab where we can keep text.
// login.js puts "true" in it after a correct login. If it is missing,
// the person did not log in, so we send them back to the login page.
if (sessionStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
}

// 2) Show the user's name in the top bar
const userNameBox = document.getElementById("userName");
if (userNameBox) {
    userNameBox.innerText = sessionStorage.getItem("userName") || "Demo User";
}

// 3) Logout button: clear the box and go to the login page
const logoutButton = document.getElementById("logoutBtn");
if (logoutButton) {
    logoutButton.addEventListener("click", function () {
        sessionStorage.removeItem("loggedIn");
        sessionStorage.removeItem("userName");
        window.location.href = "login.html";
    });
}
