// Array to store submitted reports (simulated backend)
let reports = [];

// Handle form submission
document.getElementById("issueForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const issueType = document.getElementById("issueType").value;
    const location = document.getElementById("location").value;
    const description = document.getElementById("description").value;

    // Simulate AI classification for demo
    let aiResult = issueType === "carpit" ? "Pothole detected ✅" : "Drainage issue detected ✅";

    // Save report
    const report = {
        name,
        issueType,
        location,
        description,
        aiResult,
        votes: 0,
        status: "Reported"
    };
    reports.push(report);

    // Reset form
    document.getElementById("issueForm").reset();

    // Update report list
    renderReports();
});

// Render submitted reports
function renderReports() {
    const reportList = document.getElementById("reportList");
    reportList.innerHTML = "";
    reports.forEach((r, index) => {
        const div = document.createElement("div");
        div.classList.add("report-card");
        div.innerHTML = `
            <h4>${r.issueType.toUpperCase()} - ${r.status}</h4>
            <p><strong>Name:</strong> ${r.name}</p>
            <p><strong>Location:</strong> ${r.location}</p>
            <p><strong>Description:</strong> ${r.description}</p>
            <p><strong>AI Detection:</strong> ${r.aiResult}</p>
            <p><strong>Votes:</strong> ${r.votes} 
                <button onclick="vote(${index})">👍 Vote</button>
            </p>
        `;
        reportList.appendChild(div);
    });
}

// Voting function
function vote(index) {
    reports[index].votes += 1;
    renderReports();
}
