
let capsules = JSON.parse(
    localStorage.getItem("capsules") || "[]"
);

document.getElementById("date").min =
    new Date().toISOString().split("T")[0];

document.getElementById("capsuleForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    let capsule = {
        id: Date.now(),
        name: document.getElementById("name").value,
        title: document.getElementById("title").value,
        message: document.getElementById("message").value,
        date: document.getElementById("date").value
    };

    if (capsule.date <= new Date().toISOString().split("T")[0]) {
        alert("Please select a future date!");
        return;
    }

    capsules.push(capsule);

    localStorage.setItem(
        "capsules",
        JSON.stringify(capsules)
    );

    alert("Your Time Capsule has been created!");

    this.reset();
    displayCapsules();
});

function displayCapsules() {

    let list = document.getElementById("capsuleList");
    list.innerHTML = "";

    capsules.forEach((item) => {

        let today = new Date();
        today.setHours(0,0,0,0);

        let openDate = new Date(item.date + "T00:00:00");
        let isOpen = today >= openDate;

        let card = document.createElement("div");
        card.className = "capsule";

        let heading = document.createElement("h3");
        heading.textContent = "📦 " + item.title;

        let owner = document.createElement("p");
        owner.textContent = "👤 " + item.name;

        let date = document.createElement("p");
        date.textContent = "📅 Open Date: " + item.date;

        let content = document.createElement("p");
        content.textContent = isOpen
            ? "💌 " + item.message
            : "🔒 Your memory is waiting for its special day!";

        let del = document.createElement("button");
        del.className = "delete";
        del.textContent = "Delete Capsule";

        del.onclick = function() {
            if (confirm("Delete this capsule?")) {
                capsules = capsules.filter(c => c.id !== item.id);
                localStorage.setItem("capsules", JSON.stringify(capsules));
                displayCapsules();
            }
        };

        card.append(heading, owner, date, content, del);
        list.appendChild(card);
    });

    if (capsules.length === 0) {
        list.textContent = "No capsules created yet!";
    }
}

displayCapsules();
