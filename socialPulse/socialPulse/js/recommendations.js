// ===== SAMPLE RECOMMENDATIONS =====
const recommendations = [
    { id: 1, category: "content", title: "Post more short videos",
      text: "Videos get 7.4% engagement, the best of all content types. Try 2 more videos each week.",
      reason: "Based on: Engagement by content type" },
    { id: 2, category: "content", title: "Use fewer plain text posts",
      text: "Text posts only get 2.9% engagement. Add a picture or carousel to them.",
      reason: "Based on: Engagement by content type" },
    { id: 3, category: "hashtag", title: "Use #reels and #growth more",
      text: "These hashtags have the highest average engagement (7.2% and 6.8%).",
      reason: "Based on: Hashtag performance" },
    { id: 4, category: "hashtag", title: "Stop using #motivation",
      text: "It has the lowest engagement (2.6%). Replace it with a topic hashtag.",
      reason: "Based on: Hashtag performance" },
    { id: 5, category: "time", title: "Post on Friday evening",
      text: "Friday evening is when your audience is most active.",
      reason: "Based on: Best time to post" },
    { id: 6, category: "time", title: "Avoid Monday mornings",
      text: "Activity is lowest on Monday mornings. Move those posts to the evening.",
      reason: "Based on: Best time to post" }
];

const recList = document.getElementById("recList");
const recEmpty = document.getElementById("recEmpty");
const filterButtons = document.querySelectorAll("#filterButtons button");

let currentFilter = "all";

// which recommendations did the user mark as done? (kept in localStorage)
function getDone() {
    return JSON.parse(localStorage.getItem("sp_done_recs") || "[]");
}

function showRecommendations() {
    let done = getDone();
    let html = "";
    let count = 0;

    for (let i = 0; i < recommendations.length; i++) {
        let r = recommendations[i];

        // skip the ones that do not match the chosen filter
        if (currentFilter !== "all" && r.category !== currentFilter) {
            continue;
        }
        count++;

        let isDone = (done.indexOf(r.id) !== -1);
        let cardClass = isDone ? "card rec-card rec-done" : "card rec-card";
        let buttonText = isDone ? "Undo" : "Mark as done";

        html += '<div class="' + cardClass + '">' +
                    '<span class="badge badge-purple">AI-generated</span>' +
                    '<h3>' + r.title + '</h3>' +
                    '<p>' + r.text + '</p>' +
                    '<p class="small-note">' + r.reason + '</p>' +
                    '<button type="button" class="btn btn-outline small-btn" onclick="toggleDone(' + r.id + ')">' + buttonText + '</button>' +
                '</div>';
    }

    recList.innerHTML = html;

    if (count === 0) {
        recEmpty.innerText = "No recommendations in this group.";
    } else {
        recEmpty.innerText = "";
    }
}

function toggleDone(id) {
    let done = getDone();
    let position = done.indexOf(id);

    if (position === -1) {
        done.push(id);              // not done yet -> add
    } else {
        done.splice(position, 1);   // already done -> remove
    }

    localStorage.setItem("sp_done_recs", JSON.stringify(done));
    showRecommendations();
}

// Filter buttons: the clicked one becomes purple (btn-primary)
for (let i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener("click", function () {
        currentFilter = filterButtons[i].getAttribute("data-filter");

        for (let j = 0; j < filterButtons.length; j++) {
            filterButtons[j].className = "btn btn-outline small-btn";
        }
        filterButtons[i].className = "btn btn-primary small-btn";

        showRecommendations();
    });
}

showRecommendations();
