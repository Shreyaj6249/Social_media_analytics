// ===== SAMPLE DATA =====
const reportPosts = [
    ["Behind the scenes reel", "Instagram", "Video", 1850, 210, 140],
    ["5 growth tips carousel", "Instagram", "Carousel", 1420, 160, 230],
    ["Product launch photo", "Facebook", "Image", 760, 55, 40],
    ["How we edit our videos", "YouTube", "Video", 980, 130, 60],
    ["Weekly poll question", "X", "Text", 310, 90, 75]
];

const reportHashtags = [
    ["#reels", 18, "7.2%"],
    ["#growth", 14, "6.8%"],
    ["#marketing", 22, "5.9%"],
    ["#tips", 11, "4.4%"],
    ["#motivation", 9, "2.6%"]
];

// ===== GET ELEMENTS =====
const reportType = document.getElementById("reportType");
const reportPeriod = document.getElementById("reportPeriod");
const generateBtn = document.getElementById("generateBtn");
const reportTitle = document.getElementById("reportTitle");
const reportEmpty = document.getElementById("reportEmpty");
const reportHead = document.getElementById("reportHead");
const reportBody = document.getElementById("reportBody");
const exportButtons = document.getElementById("exportButtons");
const exportMessage = document.getElementById("exportMessage");

// The current report is kept here so the export buttons can use it.
// "headers" = column names, "rows" = a list of rows (each row is a list)
let currentReport = { name: "", headers: [], rows: [] };

// Build the report data for the chosen type and period
function buildReport(type, days) {
    // longer period = bigger totals (just for the demo)
    let scale = 1;
    if (days === 7) { scale = 0.25; }
    if (days === 90) { scale = 2.8; }

    if (type === "summary") {
        return {
            name: "Performance summary",
            headers: ["Metric", "Value"],
            rows: [
                ["New followers", Math.round(500 * scale)],
                ["Total likes", Math.round(34210 * scale)],
                ["Total comments", Math.round(2850 * scale)],
                ["Posts published", Math.round(28 * scale)],
                ["Average engagement rate", "5.8%"]
            ]
        };
    }
    if (type === "posts") {
        return {
            name: "Top posts",
            headers: ["Post", "Platform", "Type", "Likes", "Comments", "Shares"],
            rows: reportPosts
        };
    }
    return {
        name: "Hashtag report",
        headers: ["Hashtag", "Times used", "Avg engagement"],
        rows: reportHashtags
    };
}

// Show the report in the table
generateBtn.addEventListener("click", function () {
    let days = parseInt(reportPeriod.value);   // parseInt turns the text "30" into the number 30
    currentReport = buildReport(reportType.value, days);

    reportTitle.innerText = currentReport.name + " (last " + days + " days)";
    reportEmpty.style.display = "none";
    exportMessage.style.display = "none";

    let head = "<tr>";
    for (let i = 0; i < currentReport.headers.length; i++) {
        head += "<th>" + currentReport.headers[i] + "</th>";
    }
    head += "</tr>";
    reportHead.innerHTML = head;

    let body = "";
    for (let r = 0; r < currentReport.rows.length; r++) {
        body += "<tr>";
        for (let c = 0; c < currentReport.rows[r].length; c++) {
            body += "<td>" + currentReport.rows[r][c] + "</td>";
        }
        body += "</tr>";
    }
    reportBody.innerHTML = body;

    exportButtons.style.display = "flex";
});

// Turn the report into text where columns are separated by a "separator"
// (a comma for CSV, a tab for Excel). Every cell is put in quotes so a
// comma inside a cell does not break the columns.
function makeText(separator) {
    let lines = [];

    let headerCells = [];
    for (let i = 0; i < currentReport.headers.length; i++) {
        headerCells.push('"' + currentReport.headers[i] + '"');
    }
    lines.push(headerCells.join(separator));

    for (let r = 0; r < currentReport.rows.length; r++) {
        let cells = [];
        for (let c = 0; c < currentReport.rows[r].length; c++) {
            cells.push('"' + currentReport.rows[r][c] + '"');
        }
        lines.push(cells.join(separator));
    }
    return lines.join("\n");
}

// Download text as a file (same Blob idea as the sample CSV on the Connect page)
function downloadFile(text, fileName, fileType) {
    let blob = new Blob([text], { type: fileType });
    let link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    link.click();
}

function showExportMessage(text) {
    exportMessage.innerText = text;
    exportMessage.className = "message-box message-success no-print";
    exportMessage.style.display = "block";
}

document.getElementById("csvBtn").addEventListener("click", function () {
    downloadFile(makeText(","), "socialpulse_report.csv", "text/csv");
    showExportMessage("CSV file downloaded.");
});

// Excel can open tab-separated text saved as .xls (it may show a small warning).
document.getElementById("excelBtn").addEventListener("click", function () {
    downloadFile(makeText("\t"), "socialpulse_report.xls", "application/vnd.ms-excel");
    showExportMessage("Excel file downloaded.");
});

// PDF: open the browser's print window, then choose "Save as PDF".
document.getElementById("pdfBtn").addEventListener("click", function () {
    window.print();
});
