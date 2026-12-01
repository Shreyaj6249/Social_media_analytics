// ===== SAMPLE DATA (fake numbers for the prototype) =====
// "change" is the % change compared to last month.
const kpiData = {
    all: {
        followers:  { value: 12480, change: 4.2 },
        likes:      { value: 34210, change: 7.9 },
        posts:      { value: 86,    change: 0.0 },
        engagement: { value: 5.8,   change: -0.3 },
        weekly: [120, 150, 90, 210, 180, 260, 230]
    },
    instagram: {
        followers:  { value: 6200, change: 6.1 },
        likes:      { value: 18900, change: 9.4 },
        posts:      { value: 34, change: 3.0 },
        engagement: { value: 6.9, change: 1.2 },
        weekly: [60, 80, 40, 110, 95, 150, 130]
    },
    facebook: {
        followers:  { value: 3100, change: 1.8 },
        likes:      { value: 7600, change: -2.5 },
        posts:      { value: 20, change: 0.0 },
        engagement: { value: 4.1, change: -1.4 },
        weekly: [30, 35, 25, 40, 38, 50, 45]
    },
    x: {
        followers:  { value: 1900, change: 0.2 },
        likes:      { value: 4210, change: 0.1 },
        posts:      { value: 18, change: 0.0 },
        engagement: { value: 3.2, change: 0.0 },
        weekly: [15, 18, 12, 20, 22, 25, 21]
    },
    youtube: {
        followers:  { value: 1280, change: 8.7 },
        likes:      { value: 3500, change: 11.3 },
        posts:      { value: 14, change: 7.0 },
        engagement: { value: 7.4, change: 2.0 },
        weekly: [10, 20, 8, 45, 30, 60, 50]
    }
};

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const posts = [
    { title: "Behind the scenes reel",  platform: "instagram", type: "video",    likes: 1850, comments: 210, shares: 140, reach: 21000 },
    { title: "5 growth tips carousel",  platform: "instagram", type: "carousel", likes: 1420, comments: 160, shares: 230, reach: 19500 },
    { title: "Product launch photo",    platform: "facebook",  type: "image",    likes: 760,  comments: 55,  shares: 40,  reach: 14000 },
    { title: "Weekly poll question",    platform: "x",         type: "text",     likes: 310,  comments: 90,  shares: 75,  reach: 9800 },
    { title: "How we edit our videos",  platform: "youtube",   type: "video",    likes: 980,  comments: 130, shares: 60,  reach: 8700 },
    { title: "Customer story",          platform: "facebook",  type: "text",     likes: 220,  comments: 30,  shares: 12,  reach: 7600 },
    { title: "Team photo day",          platform: "instagram", type: "image",    likes: 640,  comments: 48,  shares: 20,  reach: 12500 },
    { title: "Quick tip thread",        platform: "x",         type: "text",     likes: 150,  comments: 25,  shares: 38,  reach: 5200 }
];

// ===== GET ELEMENTS =====
const platformFilter = document.getElementById("platformFilter");
const typeFilter = document.getElementById("typeFilter");
const kpiGrid = document.getElementById("kpiGrid");
const weeklyChart = document.getElementById("weeklyChart");
const postsBody = document.getElementById("postsBody");
const emptyState = document.getElementById("emptyState");

// Make the trend arrow text. A change between -0.5 and +0.5 counts as "stable".
function trendHtml(change) {
    if (change > 0.5) {
        return '<span class="kpi-trend up">&#9650; +' + change + '%</span>';
    } else if (change < -0.5) {
        return '<span class="kpi-trend down">&#9660; ' + change + '%</span>';
    } else {
        return '<span class="kpi-trend flat">&#9654; Stable</span>';
    }
}

// Build one KPI card
function kpiCard(label, valueText, change) {
    return '<div class="kpi">' +
               '<p class="kpi-label">' + label + '</p>' +
               '<p class="kpi-value">' + valueText + '</p>' +
               trendHtml(change) +
           '</div>';
}

// Show the 4 KPI cards + the weekly chart for one platform
function showKpis(platform) {
    let data = kpiData[platform];

    kpiGrid.innerHTML =
        kpiCard("Followers", data.followers.value.toLocaleString(), data.followers.change) +
        kpiCard("Likes", data.likes.value.toLocaleString(), data.likes.change) +
        kpiCard("Posts", data.posts.value, data.posts.change) +
        kpiCard("Engagement rate", data.engagement.value + "%", data.engagement.change);

    // weekly column chart: find the biggest number, then make every column
    // a percentage of it
    let biggest = Math.max.apply(null, data.weekly);
    let html = "";
    for (let i = 0; i < data.weekly.length; i++) {
        let height = (data.weekly[i] / biggest) * 75;
        html += '<div class="column-item">' +
                    '<span class="column-value">' + data.weekly[i] + '</span>' +
                    '<div class="column" style="height:' + height + '%"></div>' +
                    '<span class="column-label">' + days[i] + '</span>' +
                '</div>';
    }
    weeklyChart.innerHTML = html;
}

// Engagement rate formula from the SRS: (likes + comments + shares) / reach x 100
function engagementOf(post) {
    return ((post.likes + post.comments + post.shares) / post.reach) * 100;
}

// Show the posts table using both filters
function showPosts(platform, type) {
    let list = [];
    for (let i = 0; i < posts.length; i++) {
        let okPlatform = (platform === "all" || posts[i].platform === platform);
        let okType = (type === "all" || posts[i].type === type);
        if (okPlatform && okType) {
            list.push(posts[i]);
        }
    }

    // best engagement first
    list.sort(function (a, b) {
        return engagementOf(b) - engagementOf(a);
    });

    let rows = "";
    for (let i = 0; i < list.length; i++) {
        let p = list[i];
        rows += "<tr>" +
                    "<td>" + p.title + "</td>" +
                    "<td>" + p.platform + "</td>" +
                    "<td>" + p.type + "</td>" +
                    "<td>" + p.likes + "</td>" +
                    "<td>" + p.comments + "</td>" +
                    "<td>" + p.shares + "</td>" +
                    "<td>" + engagementOf(p).toFixed(1) + "%</td>" +
                "</tr>";
    }
    postsBody.innerHTML = rows;

    // empty state (SRS FR-14)
    if (list.length === 0) {
        emptyState.innerText = "No posts found for these filters.";
    } else {
        emptyState.innerText = "";
    }
}

// Update everything on the page
function updateDashboard() {
    showKpis(platformFilter.value);
    showPosts(platformFilter.value, typeFilter.value);
}

platformFilter.addEventListener("change", updateDashboard);
typeFilter.addEventListener("change", updateDashboard);

// run once when the page opens
updateDashboard();
