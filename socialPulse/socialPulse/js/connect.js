// ===== PART 1: CONNECT ACCOUNTS (simulation) =====
const platforms = [
    { id: "instagram", name: "Instagram" },
    { id: "facebook",  name: "Facebook" },
    { id: "x",         name: "X (Twitter)" },
    { id: "youtube",   name: "YouTube" }
];

const platformGrid = document.getElementById("platformGrid");

// which platforms are connected? (saved in localStorage so it stays after refresh)
function getConnected() {
    return JSON.parse(localStorage.getItem("sp_connected") || "[]");
}

function saveConnected(list) {
    localStorage.setItem("sp_connected", JSON.stringify(list));
}

// Draw the 4 platform cards
function showPlatforms() {
    let connected = getConnected();
    let html = "";

    for (let i = 0; i < platforms.length; i++) {
        let p = platforms[i];
        let isConnected = (connected.indexOf(p.id) !== -1);

        html += '<div class="platform-card">' +
                    '<h4>' + p.name + '</h4>';

        if (isConnected) {
            html += '<span class="badge badge-green">Connected</span>' +
                    '<button type="button" class="btn btn-outline small-btn" onclick="disconnectPlatform(\'' + p.id + '\')">Disconnect</button>';
        } else {
            html += '<span class="badge badge-gray">Not connected</span>' +
                    '<button type="button" class="btn btn-primary small-btn" onclick="connectPlatform(\'' + p.id + '\', this)">Connect</button>';
        }

        html += '</div>';
    }
    platformGrid.innerHTML = html;
}

// "this" is the button that was clicked. We pretend to connect for 1 second.
function connectPlatform(id, button) {
    button.innerText = "Connecting...";
    button.disabled = true;

    // setTimeout runs the code inside it after some time (1000 ms = 1 second)
    setTimeout(function () {
        let connected = getConnected();
        connected.push(id);
        saveConnected(connected);
        showPlatforms();
    }, 1000);
}

function disconnectPlatform(id) {
    let connected = getConnected();
    let newList = [];
    for (let i = 0; i < connected.length; i++) {
        if (connected[i] !== id) {
            newList.push(connected[i]);
        }
    }
    saveConnected(newList);
    showPlatforms();
}

showPlatforms();


// ===== PART 2: UPLOAD A CSV FILE =====
const fileInput = document.getElementById("fileInput");
const uploadBtn = document.getElementById("uploadBtn");
const sampleBtn = document.getElementById("sampleBtn");
const uploadMessage = document.getElementById("uploadMessage");

const requiredColumns = ["post_id", "date", "likes", "comments", "shares", "reach"];

function showUploadMessage(text, styleClass) {
    uploadMessage.innerText = text;
    uploadMessage.className = "message-box " + styleClass;
    uploadMessage.style.display = "block";
}

uploadBtn.addEventListener("click", function () {
    uploadMessage.style.display = "none";

    // 1) did the user choose a file?
    if (fileInput.files.length === 0) {
        showUploadMessage("Please choose a file first.", "message-error");
        return;
    }

    let file = fileInput.files[0];
    let fileName = file.name.toLowerCase();

    // 2) is it the right kind of file?
    let isCsv = fileName.endsWith(".csv");
    let isExcel = fileName.endsWith(".xlsx") || fileName.endsWith(".xls");

    if (isCsv === false && isExcel === false) {
        showUploadMessage("Only CSV or Excel files are allowed.", "message-error");
        return;
    }

    // 3) is it too big? (5 MB = 5 x 1024 x 1024 bytes)
    if (file.size > 5 * 1024 * 1024) {
        showUploadMessage("File is too big. Maximum size is 5 MB.", "message-error");
        return;
    }

    // Reading Excel files needs a library, so we only check the name here.
    if (isExcel === true) {
        showUploadMessage("Excel file accepted (simulation). Its columns are checked in the full version.", "message-success");
        return;
    }

    // 4) CSV: read the text inside the file with FileReader.
    // Reading takes a moment, so FileReader calls "onload" when it is finished.
    let reader = new FileReader();
    reader.onload = function () {
        let lines = reader.result.split("\n");
        let header = lines[0].trim().toLowerCase().split(",");

        // find the columns that are missing
        let missing = [];
        for (let i = 0; i < requiredColumns.length; i++) {
            if (header.indexOf(requiredColumns[i]) === -1) {
                missing.push(requiredColumns[i]);
            }
        }

        if (missing.length > 0) {
            showUploadMessage("Missing columns: " + missing.join(", "), "message-error");
            return;
        }

        // count rows that are not empty (minus the header line)
        let rowCount = 0;
        for (let i = 1; i < lines.length; i++) {
            if (lines[i].trim() !== "") {
                rowCount++;
            }
        }

        if (rowCount === 0) {
            showUploadMessage("The file has columns but no data rows.", "message-error");
            return;
        }

        showUploadMessage("Dataset is valid! " + rowCount + " posts found.", "message-success");
    };
    reader.readAsText(file);
});

// A sample CSV so you can test the upload.
// A "Blob" is a file made in memory; we make a temporary link and click it.
sampleBtn.addEventListener("click", function () {
    let csv = "post_id,date,likes,comments,shares,reach\n" +
              "1,2026-10-01,120,14,8,2400\n" +
              "2,2026-10-03,340,40,22,5100\n" +
              "3,2026-10-05,95,9,3,1800\n";

    let blob = new Blob([csv], { type: "text/csv" });
    let link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "sample_posts.csv";
    link.click();
});
