
// ================================================
// PROJECT PILOT - PROBLEM JOURNAL
// ================================================

const problemInput = document.getElementById("problem-input");
const logButton = document.getElementById("log-button");
const characterCount = document.getElementById("character-count");

const problemList = document.getElementById("problem-list");
const emptyState = document.getElementById("empty-state");

const selectedCount = document.getElementById("selected-count");

const analyzeArea = document.getElementById("analyze-area");
const analyzeButton = document.getElementById("analyze-button");

let problems = [];
let isAnalyzing = false;


// ================================================
// AI LOADING SCREEN
// ================================================

const loadingMessages = [
    "Understanding your problem...",
    "Identifying affected users...",
    "Evaluating the problem's impact...",
    "Exploring possible causes and solutions...",
    "Discovering software project ideas...",
    "Preparing your AI analysis..."
];

let loadingInterval = null;
let loadingMessageIndex = 0;


function createLoadingScreen() {

    if (document.getElementById("ai-loading-overlay")) {
        return;
    }

    const style = document.createElement("style");

    style.id = "ai-loading-styles";

    style.textContent = `
        #ai-loading-overlay {
            position: fixed;
            inset: 0;
            z-index: 99999;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            background:
                radial-gradient(circle at 20% 20%, rgba(100,140,255,.18), transparent 35%),
                radial-gradient(circle at 80% 80%, rgba(150,100,255,.16), transparent 35%),
                rgba(241,245,255,.96);
            backdrop-filter: blur(18px);
            animation: aiFadeIn .3s ease both;
        }

        .ai-loading-card {
            width: min(440px, 100%);
            padding: 42px 30px;
            text-align: center;
            border: 1px solid rgba(255,255,255,.95);
            border-radius: 28px;
            background: rgba(255,255,255,.82);
            box-shadow: 0 25px 70px rgba(55,79,132,.15);
        }

        .ai-loading-orb {
            position: relative;
            width: 100px;
            height: 100px;
            margin: 0 auto 28px;
            display: grid;
            place-items: center;
            border-radius: 50%;
            background: linear-gradient(135deg,#347ee9,#7958dd);
            box-shadow: 0 12px 35px rgba(91,103,218,.28);
            animation: aiFloat 2.5s ease-in-out infinite;
        }

        .ai-loading-orb::before,
        .ai-loading-orb::after {
            position: absolute;
            inset: -9px;
            border: 2px solid rgba(94,115,222,.28);
            border-radius: 50%;
            content: "";
            animation: aiPulse 2s ease-out infinite;
        }

        .ai-loading-orb::after {
            animation-delay: 1s;
        }

        .ai-loading-icon {
            color: white;
            font-size: 38px;
        }

        .ai-loading-label {
            margin: 0 0 9px;
            color: #6676bb;
            font-size: 10px;
            font-weight: 800;
            letter-spacing: 2px;
        }

        .ai-loading-card h2 {
            margin: 0;
            color: #1c3158;
            font-family: "Manrope", sans-serif;
            font-size: 27px;
            font-weight: 800;
        }

        .ai-loading-description {
            margin: 12px 0 24px;
            color: #71809c;
            font-size: 13px;
            line-height: 1.7;
        }

        .ai-loading-status {
            min-height: 26px;
            color: #465d99;
            font-size: 13px;
            font-weight: 700;
            animation: aiTextIn .35s ease both;
        }

        .ai-loading-dots {
            display: flex;
            justify-content: center;
            gap: 7px;
            margin-top: 22px;
        }

        .ai-loading-dots span {
            width: 7px;
            height: 7px;
            border-radius: 50%;
            background: #6b75d9;
            animation: aiDot 1.2s ease-in-out infinite;
        }

        .ai-loading-dots span:nth-child(2) {
            animation-delay: .2s;
        }

        .ai-loading-dots span:nth-child(3) {
            animation-delay: .4s;
        }

        @keyframes aiFadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        @keyframes aiFloat {
            0%,100% { transform: translateY(0); }
            50% { transform: translateY(-8px); }
        }

        @keyframes aiPulse {
            0% { transform: scale(.85); opacity: .8; }
            100% { transform: scale(1.5); opacity: 0; }
        }

        @keyframes aiDot {
            0%,60%,100% { transform: translateY(0); opacity: .4; }
            30% { transform: translateY(-6px); opacity: 1; }
        }

        @keyframes aiTextIn {
            from { opacity: 0; transform: translateY(5px); }
            to { opacity: 1; transform: translateY(0); }
        }

        @media (prefers-reduced-motion: reduce) {
            #ai-loading-overlay *,
            #ai-loading-overlay *::before,
            #ai-loading-overlay *::after {
                animation: none !important;
            }
        }
    `;

    document.head.appendChild(style);

    const overlay = document.createElement("div");

    overlay.id = "ai-loading-overlay";
    overlay.setAttribute("role", "status");
    overlay.setAttribute("aria-live", "polite");

    overlay.innerHTML = `
        <div class="ai-loading-card">

            <div class="ai-loading-orb">
                <span class="ai-loading-icon">✦</span>
            </div>

            <p class="ai-loading-label">
                PROJECT PILOT AI
            </p>

            <h2>Analyzing your problem</h2>

            <p class="ai-loading-description">
                Turning real-world observations into
                meaningful software project ideas.
            </p>

            <div class="ai-loading-status" id="ai-loading-message">
                ${loadingMessages[0]}
            </div>

            <div class="ai-loading-dots">
                <span></span>
                <span></span>
                <span></span>
            </div>

        </div>
    `;

    document.body.appendChild(overlay);
}


function showLoadingScreen() {

    loadingMessageIndex = 0;

    createLoadingScreen();

    const messageElement =
        document.getElementById("ai-loading-message");

    messageElement.textContent = loadingMessages[0];

    loadingInterval = setInterval(() => {

        loadingMessageIndex =
            (loadingMessageIndex + 1) % loadingMessages.length;

        messageElement.textContent =
            loadingMessages[loadingMessageIndex];

    }, 2500);

}


function hideLoadingScreen() {

    if (loadingInterval) {
        clearInterval(loadingInterval);
        loadingInterval = null;
    }

    const overlay =
        document.getElementById("ai-loading-overlay");

    if (overlay) {
        overlay.remove();
    }

}


// ================================================
// CHARACTER COUNT
// ================================================

problemInput.addEventListener("input", () => {

    const length = problemInput.value.length;

    characterCount.textContent = `${length} / 500`;

});


// ================================================
// LOG PROBLEM
// ================================================

logButton.addEventListener("click", async () => {

    const text = problemInput.value.trim();

    if (text === "") {
        alert("Please describe a problem first.");
        return;
    }

    logButton.disabled = true;

    try {

        const response = await fetch("/api/problems", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                problem: text
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Could not save problem.");
        }

        problemInput.value = "";

        characterCount.textContent = "0 / 500";

        await loadProblems();

    } catch (error) {

        console.error("Error saving problem:", error);
        alert(error.message);

    } finally {

        logButton.disabled = false;

    }

});


// ================================================
// LOAD PROBLEMS FROM DATABASE
// ================================================

async function loadProblems() {

    try {

        const response = await fetch("/api/problems");

        if (!response.ok) {
            throw new Error("Could not load problems.");
        }

        const data = await response.json();

        problems = data.map(problem => ({
            ...problem,
            selected: false
        }));

        renderProblems();

    } catch (error) {

        console.error("Error loading problems:", error);
        alert("Unable to load your problem journal.");

    }

}


// ================================================
// DISPLAY PROBLEMS
// ================================================

function renderProblems() {

    problemList.innerHTML = "";

    if (problems.length === 0) {

        emptyState.style.display = "block";

        analyzeArea.classList.add("hidden");

        updateSelectedCount();

        return;

    }

    emptyState.style.display = "none";

    problems.forEach(problem => {

        const card = document.createElement("div");

        card.className = "problem-card";

        if (problem.selected) {
            card.classList.add("selected");
        }

        card.innerHTML = `

            <div class="problem-card-top">

                <input
                    type="checkbox"
                    class="problem-checkbox"
                    ${problem.selected ? "checked" : ""}
                    data-id="${problem.id}"
                >

                <div class="problem-text">
                    ${escapeHTML(problem.text)}
                </div>

                <button
                    class="delete-button"
                    data-delete-id="${problem.id}"
                >
                    Delete
                </button>

            </div>

            <div class="problem-date">
                Logged on ${escapeHTML(problem.date)}
                |
                ${problem.is_analyzed ? "Analyzed" : "Not analyzed"}
            </div>

        `;

        problemList.appendChild(card);

    });

    addCheckboxListeners();

    addDeleteListeners();

    updateSelectedCount();

}


// ================================================
// CHECKBOXES
// ================================================

function addCheckboxListeners() {

    const checkboxes =
        document.querySelectorAll(".problem-checkbox");

    checkboxes.forEach(checkbox => {

        checkbox.addEventListener("change", () => {

            const selectedCountNow =
                problems.filter(problem => problem.selected).length;

            if (checkbox.checked && selectedCountNow >= 3) {

                checkbox.checked = false;

                alert("You can select up to 3 problems at a time.");

                return;

            }

            const id = Number(checkbox.dataset.id);

            const problem = problems.find(item => item.id === id);

            if (problem) {
                problem.selected = checkbox.checked;
            }

            renderProblems();

        });

    });

}


// ================================================
// DELETE
// ================================================

function addDeleteListeners() {

    const deleteButtons =
        document.querySelectorAll(".delete-button");

    deleteButtons.forEach(button => {

        button.addEventListener("click", async () => {

            const id = Number(button.dataset.deleteId);

            button.disabled = true;

            try {

                const response = await fetch("/api/problems", {
                    method: "DELETE",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        id: id
                    })
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.error || "Could not delete problem.");
                }

                problems = problems.filter(
                    problem => problem.id !== id
                );

                renderProblems();

            } catch (error) {

                console.error("Error deleting problem:", error);

                alert(error.message);

                button.disabled = false;

            }

        });

    });

}


// ================================================
// SELECTED COUNT
// ================================================

function updateSelectedCount() {

    const count = problems.filter(
        problem => problem.selected
    ).length;

    selectedCount.textContent = count;

    if (count > 0) {

        analyzeArea.classList.remove("hidden");

    } else {

        analyzeArea.classList.add("hidden");

    }

}


// ================================================
// ANALYZE PROBLEMS
// ================================================

analyzeButton.addEventListener("click", async () => {

    if (isAnalyzing) {
        return;
    }

    const selectedProblems = problems.filter(
        problem => problem.selected
    );

    if (selectedProblems.length === 0) {

        alert("Please select at least one problem.");

        return;

    }

    if (selectedProblems.length > 3) {

        alert("You can select up to 3 problems at a time.");

        return;

    }

    isAnalyzing = true;

    analyzeButton.disabled = true;

    const originalButtonText = analyzeButton.textContent;

    analyzeButton.textContent = "Analyzing...";

    showLoadingScreen();

    try {

        const response = await fetch("/api/analyze", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                problem_ids: selectedProblems.map(problem => problem.id)
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Analysis failed.");
        }

        if (!Array.isArray(data.results)) {
            throw new Error("Invalid analysis response from server.");
        }

        const successfulResults = data.results.filter(
            result => result.analysis
        );

        if (successfulResults.length === 0) {
            throw new Error(
                data.results[0]?.error || "AI could not analyze the selected problems."
            );
        }

        // Save actual AI results
        sessionStorage.setItem(
            "analysisResults",
            JSON.stringify(successfulResults)
        );

        // Save selected problem information
        sessionStorage.setItem(
            "selectedProblems",
            JSON.stringify(selectedProblems)
        );

        // Navigate to analysis page
        window.location.href = "/analyze";

    } catch (error) {

        console.error("Error analyzing problems:", error);

        hideLoadingScreen();

        alert(error.message);

        analyzeButton.disabled = false;

        analyzeButton.textContent = originalButtonText;

        isAnalyzing = false;

    }

});


// ================================================
// SECURITY
// ================================================

function escapeHTML(text) {

    const div = document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}


// ================================================
// INITIAL LOAD
// ================================================

loadProblems();
