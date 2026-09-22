const problemInput = document.getElementById("problem-input");
const logButton = document.getElementById("log-button");

const characterCount = document.getElementById("character-count");

const problemList = document.getElementById("problem-list");
const emptyState = document.getElementById("empty-state");

const selectedCount = document.getElementById("selected-count");

const analyzeArea = document.getElementById("analyze-area");
const analyzeButton = document.getElementById("analyze-button");

const select = document.getElementById("selected");

let problems = [];


/* =========================
   CHARACTER COUNT
========================= */

problemInput.addEventListener("input", () => {

    const length = problemInput.value.length;

    characterCount.textContent = `${length} / 500`;

});


/* =========================
   LOG PROBLEM
========================= */

logButton.addEventListener("click", async () => {

    const text = problemInput.value.trim();


    if (text === "") {

        alert("Please describe a problem first.");

        return;

    }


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

            alert(data.error || "Failed to save problem.");

            return;

        }


        const problem = {

            id: data.id,
            text: data.text,
            selected: false,
            date: data.date

        };


        problems.push(problem);


        problemInput.value = "";

        characterCount.textContent = "0 / 500";


        renderProblems();


    } catch (error) {

        console.error("Error:", error);

        alert("Could not connect to the server.");

    }

});


/* =========================
   LOAD PROBLEMS FROM DATABASE
========================= */

async function loadProblems() {

    try {

        const response = await fetch("/api/problems");

        const data = await response.json();


        if (!response.ok) {

            console.error("Failed to load problems.");

            return;

        }


        problems = data;

        renderProblems();


    } catch (error) {

        console.error("Error loading problems:", error);

    }

}


/* =========================
   DISPLAY PROBLEMS
========================= */

function renderProblems() {

    problemList.innerHTML = "";


    if (problems.length === 0) {

        emptyState.style.display = "block";

        analyzeArea.classList.add("hidden");

        select.innerHTML = "";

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
                Logged on ${problem.date}
            </div>

        `;


        problemList.appendChild(card);

    });


    /* =========================
       DISPLAY SELECTED PROBLEMS
    ========================= */

    const selectedProblems =
        problems.filter(problem => problem.selected);


    select.innerHTML = "";


    selectedProblems.forEach(problem => {

        const selectedProblem =
            document.createElement("div");

        selectedProblem.textContent = problem.text;

        select.appendChild(selectedProblem);

    });


    addCheckboxListeners();

    addDeleteListeners();

    updateSelectedCount();

}


/* =========================
   CHECKBOXES
========================= */

function addCheckboxListeners() {

    const checkboxes =
        document.querySelectorAll(".problem-checkbox");


    checkboxes.forEach(checkbox => {

        checkbox.addEventListener("change", () => {

            const id =
                Number(checkbox.dataset.id);


            const problem =
                problems.find(item => item.id === id);


            if (problem) {

                problem.selected = checkbox.checked;

            }


            renderProblems();

        });

    });

}

/* =========================
   DELETE
========================= */

function addDeleteListeners() {

    const deleteButtons =
        document.querySelectorAll(".delete-button");


    deleteButtons.forEach(button => {

        button.addEventListener("click", () => {

            const id =
                Number(button.dataset.deleteId);


            problems =
                problems.filter(
                    problem => problem.id !== id
                );


            renderProblems();

        });

    });

}


/* =========================
   SELECTED COUNT
========================= */

function updateSelectedCount() {

    const count =
        problems.filter(
            problem => problem.selected
        ).length;


    selectedCount.textContent = count;


    if (count > 0) {

        analyzeArea.classList.remove("hidden");

    } else {

        analyzeArea.classList.add("hidden");

    }

}


/* =========================
   ANALYZE
========================= */

analyzeButton.addEventListener("click", async () => {

    

    const selectedProblems =
        problems.filter(problem => problem.selected);



    if (selectedProblems.length === 0) {

        alert("Please select at least one problem.");

        return;

    }


    try {

        const response = await fetch("/api/analyze", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                problems: selectedProblems
            })

        });


        const data = await response.json();


        if (!response.ok) {

            alert(data.error || "Failed to send problems.");

            return;

        }


        window.location.href = "/analyze";


    } catch (error) {

        console.error("Error:", error);

        alert("Could not connect to the server.");

    }

});

/* =========================
   SECURITY
========================= */

function escapeHTML(text) {

    const div = document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}


/* =========================
   INITIAL LOAD
========================= */

loadProblems();