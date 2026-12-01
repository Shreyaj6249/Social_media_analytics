// ===== SAMPLE DATA =====
const contentTypes = [
    { name: "Video",    value: 7.4 },
    { name: "Carousel", value: 6.1 },
    { name: "Image",    value: 5.2 },
    { name: "Text",     value: 2.9 }
];

const sentiment = [
    { name: "Positive", value: 62, color: "#00B3AA" },
    { name: "Neutral",  value: 25, color: "#9AA0B4" },
    { name: "Negative", value: 13, color: "#FF5C5C" }
];

const hashtags = [
    { tag: "#growth",     used: 14, avg: 6.8 },
    { tag: "#marketing",  used: 22, avg: 5.9 },
    { tag: "#reels",      used: 18, avg: 7.2 },
    { tag: "#tips",       used: 11, avg: 4.4 },
    { tag: "#motivation", used: 9,  avg: 2.6 }
];

// Audience activity (0-100) for each day and time slot
const timeSlots = ["Morning", "Afternoon", "Evening", "Night"];
const heatDays = [
    { day: "Mon", values: [30, 45, 70, 35] },
    { day: "Tue", values: [35, 50, 72, 30] },
    { day: "Wed", values: [40, 55, 78, 38] },
    { day: "Thu", values: [38, 52, 75, 40] },
    { day: "Fri", values: [42, 60, 90, 55] },
    { day: "Sat", values: [50, 65, 85, 60] },
    { day: "Sun", values: [45, 58, 80, 42] }
];

const trendMetrics = [
    { name: "Followers",       before: 11980, now: 12480 },
    { name: "Likes",           before: 31700, now: 34210 },
    { name: "Comments",        before: 2900,  now: 2850 },
    { name: "Engagement rate", before: 6.1,   now: 5.8 },
    { name: "Reach",           before: 88000, now: 91500 }
];


// ===== 1) CONTENT TYPE BARS =====
const contentTypeBars = document.getElementById("contentTypeBars");
let barsHtml = "";
for (let i = 0; i < contentTypes.length; i++) {
    let item = contentTypes[i];
    let width = (item.value / 10) * 100;    // 10% = full bar
    barsHtml += '<div class="bar-row">' +
                    '<span class="bar-label">' + item.name + '</span>' +
                    '<div class="bar-track"><div class="bar-fill" style="width:' + width + '%"></div></div>' +
                    '<span class="bar-value">' + item.value + '%</span>' +
                '</div>';
}
contentTypeBars.innerHTML = barsHtml;


// ===== 2) SENTIMENT BARS =====
const sentimentBars = document.getElementById("sentimentBars");
let sentimentHtml = "";
for (let i = 0; i < sentiment.length; i++) {
    let item = sentiment[i];
    sentimentHtml += '<div class="bar-row">' +
                        '<span class="bar-label">' + item.name + '</span>' +
                        '<div class="bar-track"><div class="bar-fill" style="width:' + item.value + '%; background:' + item.color + '"></div></div>' +
                        '<span class="bar-value">' + item.value + '%</span>' +
                     '</div>';
}
sentimentBars.innerHTML = sentimentHtml;
document.getElementById("sentimentNote").innerText =
    "Most people feel positive about your content.";


// ===== 3) BEST TIME HEATMAP =====
const heatmap = document.getElementById("heatmap");
let bestValue = 0;
let bestText = "";

// first row = empty corner + the 4 time slot names
let heatHtml = "<div></div>";
for (let i = 0; i < timeSlots.length; i++) {
    heatHtml += '<div class="heat-head">' + timeSlots[i] + '</div>';
}

// one row per day
for (let d = 0; d < heatDays.length; d++) {
    heatHtml += '<div class="heat-day">' + heatDays[d].day + '</div>';

    for (let t = 0; t < heatDays[d].values.length; t++) {
        let value = heatDays[d].values[t];

        // remember the highest value
        if (value > bestValue) {
            bestValue = value;
            bestText = heatDays[d].day + " " + timeSlots[t].toLowerCase();
        }

        // rgba(...) = a colour with see-through amount. Higher value = darker.
        let textColor = (value > 60) ? "white" : "#11134F";
        heatHtml += '<div class="heat-cell" style="background: rgba(79, 70, 229, ' + (value / 100) + '); color:' + textColor + '">' + value + '</div>';
    }
}
heatmap.innerHTML = heatHtml;
document.getElementById("bestTimeText").innerText =
    "Your audience is most active on " + bestText + ". Try posting then.";


// ===== 4) HASHTAG TABLE =====
const hashtagBody = document.getElementById("hashtagBody");

// find the highest and lowest average engagement
let topAvg = 0;
let lowAvg = 100;
for (let i = 0; i < hashtags.length; i++) {
    if (hashtags[i].avg > topAvg) { topAvg = hashtags[i].avg; }
    if (hashtags[i].avg < lowAvg) { lowAvg = hashtags[i].avg; }
}

let hashtagHtml = "";
for (let i = 0; i < hashtags.length; i++) {
    let h = hashtags[i];
    let badge = "";
    if (h.avg === topAvg) {
        badge = '<span class="badge badge-green">Top</span>';
    } else if (h.avg === lowAvg) {
        badge = '<span class="badge badge-red">Low</span>';
    }
    hashtagHtml += "<tr>" +
                       "<td>" + h.tag + "</td>" +
                       "<td>" + h.used + "</td>" +
                       "<td>" + h.avg + "%</td>" +
                       "<td>" + badge + "</td>" +
                   "</tr>";
}
hashtagBody.innerHTML = hashtagHtml;


// ===== 5) TREND DETECTION =====
// Compare this month with last month, then decide: increasing, decreasing or stable.
const trendBody = document.getElementById("trendBody");
let trendHtml = "";

for (let i = 0; i < trendMetrics.length; i++) {
    let m = trendMetrics[i];

    // percentage change = (now - before) / before x 100
    let change = ((m.now - m.before) / m.before) * 100;

    let label = "";
    if (change > 2) {
        label = '<span class="kpi-trend up">&#9650; Increasing (+' + change.toFixed(1) + '%)</span>';
    } else if (change < -2) {
        label = '<span class="kpi-trend down">&#9660; Decreasing (' + change.toFixed(1) + '%)</span>';
    } else {
        label = '<span class="kpi-trend flat">&#9654; Stable (' + change.toFixed(1) + '%)</span>';
    }

    trendHtml += "<tr>" +
                     "<td>" + m.name + "</td>" +
                     "<td>" + m.before.toLocaleString() + "</td>" +
                     "<td>" + m.now.toLocaleString() + "</td>" +
                     "<td>" + label + "</td>" +
                 "</tr>";
}
trendBody.innerHTML = trendHtml;
