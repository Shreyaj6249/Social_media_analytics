// ===== SAMPLE DATA =====
let users = [
    { id: 1, name: "Aarav Sharma", email: "aarav@gmail.com", joined: "2026-08-12", active: true },
    { id: 2, name: "Priya Verma",  email: "priya@gmail.com", joined: "2026-08-20", active: true },
    { id: 3, name: "Rohan Gupta",  email: "rohan@gmail.com", joined: "2026-09-02", active: false },
    { id: 4, name: "Sneha Singh",  email: "sneha@gmail.com", joined: "2026-09-15", active: true },
    { id: 5, name: "Kabir Mehta",  email: "kabir@gmail.com", joined: "2026-10-01", active: true }
];

const datasets = [
    { file: "aarav_instagram.csv", by: "Aarav Sharma", rows: 420, valid: true },
    { file: "priya_posts.csv",     by: "Priya Verma",  rows: 188, valid: true },
    { file: "rohan_data.xlsx",     by: "Rohan Gupta",  rows: 0,   valid: false },
    { file: "sneha_youtube.csv",   by: "Sneha Singh",  rows: 305, valid: true }
];

// ===== GET ELEMENTS =====
const adminStats = document.getElementById("adminStats");
const userBody = document.getElementById("userBody");
const userEmpty = document.getElementById("userEmpty");
const userSearch = document.getElementById("userSearch");
const datasetBody = document.getElementById("datasetBody");

// ===== STATS CARDS =====
function showStats() {
    let activeCount = 0;
    for (let i = 0; i < users.length; i++) {
        if (users[i].active === true) {
            activeCount++;
        }
    }

    adminStats.innerHTML =
        '<div class="kpi"><p class="kpi-label">Total users</p><p class="kpi-value">' + users.length + '</p></div>' +
        '<div class="kpi"><p class="kpi-label">Active users</p><p class="kpi-value">' + activeCount + '</p></div>' +
        '<div class="kpi"><p class="kpi-label">Suspended users</p><p class="kpi-value">' + (users.length - activeCount) + '</p></div>' +
        '<div class="kpi"><p class="kpi-label">Datasets</p><p class="kpi-value">' + datasets.length + '</p></div>';
}

// ===== USERS TABLE =====
function showUsers() {
    let search = userSearch.value.trim().toLowerCase();
    let rows = "";
    let count = 0;

    for (let i = 0; i < users.length; i++) {
        let u = users[i];

        // keep only users whose name or email contains the search text
        let text = (u.name + " " + u.email).toLowerCase();
        if (text.indexOf(search) === -1) {
            continue;
        }
        count++;

        let badge = u.active
            ? '<span class="badge badge-green">Active</span>'
            : '<span class="badge badge-red">Suspended</span>';
        let toggleText = u.active ? "Suspend" : "Activate";

        rows += "<tr>" +
                    "<td>" + u.name + "</td>" +
                    "<td>" + u.email + "</td>" +
                    "<td>" + u.joined + "</td>" +
                    "<td>" + badge + "</td>" +
                    "<td>" +
                        '<button type="button" class="btn btn-outline small-btn" onclick="toggleUser(' + u.id + ')">' + toggleText + '</button> ' +
                        '<button type="button" class="btn btn-danger small-btn" onclick="deleteUser(' + u.id + ')">Delete</button>' +
                    "</td>" +
                "</tr>";
    }
    userBody.innerHTML = rows;

    if (count === 0) {
        userEmpty.innerText = "No users found.";
    } else {
        userEmpty.innerText = "";
    }
}

// Suspend or activate one user
function toggleUser(id) {
    for (let i = 0; i < users.length; i++) {
        if (users[i].id === id) {
            users[i].active = !users[i].active;   // "!" flips true <-> false
        }
    }
    showStats();
    showUsers();
}

// Delete one user (confirm() shows an OK / Cancel box)
function deleteUser(id) {
    if (confirm("Delete this user? This cannot be undone.") === false) {
        return;
    }
    let newList = [];
    for (let i = 0; i < users.length; i++) {
        if (users[i].id !== id) {
            newList.push(users[i]);
        }
    }
    users = newList;
    showStats();
    showUsers();
}

// ===== DATASETS TABLE =====
function showDatasets() {
    let rows = "";
    for (let i = 0; i < datasets.length; i++) {
        let d = datasets[i];
        let badge = d.valid
            ? '<span class="badge badge-green">Valid</span>'
            : '<span class="badge badge-red">Failed validation</span>';
        rows += "<tr>" +
                    "<td>" + d.file + "</td>" +
                    "<td>" + d.by + "</td>" +
                    "<td>" + d.rows + "</td>" +
                    "<td>" + badge + "</td>" +
                "</tr>";
    }
    datasetBody.innerHTML = rows;
}

// type in the search box -> table updates
userSearch.addEventListener("input", showUsers);

showStats();
showUsers();
showDatasets();
