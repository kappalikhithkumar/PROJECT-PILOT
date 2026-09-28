// =========================
// ELEMENTS
// =========================

const problemInput =
    document.getElementById("problem-input");

const logButton =
    document.getElementById("log-button");

const characterCount =
    document.getElementById("character-count");

const problemList =
    document.getElementById("problem-list");

const emptyState =
    document.getElementById("empty-state");

const selectedCount =
    document.getElementById("selected-count");

const analyzeArea =
    document.getElementById("analyze-area");

const analyzeButton =
    document.getElementById("analyze-button");


// =========================
// DATA
// =========================

let problems = [];

const MAX_SELECTED = 3;


// =========================
// CHARACTER COUNT
// =========================

problemInput.addEventListener("input", () => {

    const length = problemInput.value.length;

    characterCount.textContent =
        `${length} / 500`;

});


// =========================
// LOG PROBLEM
// =========================

logButton.addEventListener("click", async () => {

    const text =
        problemInput.value.trim();


    if (text === "") {

        alert("Please describe a problem first.");

        return;
    }


    try {

        const response =
            await fetch("/api/problems", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    problem: text
                })

            });


        const data =
            await response.json();


        if (!response.ok) {

            alert(
                data.error ||
                "Failed to save problem."
            );

            return;
        }


        const problem = {

            id: data.id,

            text: data.text,

            date: data.date,

            selected: false

        };


        problems.unshift(problem);


        problemInput.value = "";

        characterCount.textContent =
            "0 / 500";


        renderProblems();


    } catch (error) {

        console.error(
            "Error logging problem:",
            error
        );

        alert(
            "Could not connect to the server."
        );

    }

});


// =========================
// LOAD PROBLEMS
// =========================

async function loadProblems() {

    try {

        const response =
            await fetch("/api/problems");


        const data =
            await response.json();


        if (!response.ok) {

            console.error(
                "Failed to load problems."
            );

            return;
        }


        problems = data;


        renderProblems();


    } catch (error) {

        console.error(
            "Error loading problems:",
            error
        );

    }

}


// =========================
// DISPLAY PROBLEMS
// =========================

function renderProblems() {

    problemList.innerHTML = "";


    // -------------------------
    // EMPTY STATE
    // -------------------------

    if (problems.length === 0) {

        emptyState.style.display =
            "block";

        analyzeArea.classList.add(
            "hidden"
        );

        updateSelectedCount();

        return;
    }


    emptyState.style.display =
        "none";


    // -------------------------
    // CREATE PROBLEM CARDS
    // -------------------------

    problems.forEach(problem => {

        const card =
            document.createElement("div");


        card.className =
            "problem-card";


        if (problem.selected) {

            card.classList.add(
                "selected"
            );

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
                    type="button"
                    class="delete-button"
                    data-delete-id="${problem.id}"
                >
                    Delete
                </button>

            </div>

            <div class="problem-date">
                Logged on ${escapeHTML(problem.date)}
            </div>

        `;


        // -------------------------
        // CARD CLICK
        // -------------------------

        card.addEventListener(
            "click",
            (event) => {

                // Don't select when clicking
                // checkbox or delete button.

                if (
                    event.target.closest(
                        ".delete-button"
                    ) ||
                    event.target.closest(
                        ".problem-checkbox"
                    )
                ) {
                    return;
                }


                toggleProblem(
                    problem.id
                );

            }
        );


        problemList.appendChild(card);

    });


    addCheckboxListeners();

    addDeleteListeners();

    updateSelectedCount();

}


// =========================
// TOGGLE PROBLEM
// =========================

function toggleProblem(id) {

    const problem =
        problems.find(
            item => item.id === id
        );


    if (!problem) {
        return;
    }


    // -------------------------
    // UNSELECT
    // -------------------------

    if (problem.selected) {

        problem.selected = false;

        renderProblems();

        return;
    }


    // -------------------------
    // MAXIMUM LIMIT
    // -------------------------

    const selectedTotal =
        problems.filter(
            item => item.selected
        ).length;


    if (selectedTotal >= MAX_SELECTED) {

        alert(
            "You can analyze up to 3 problems at a time."
        );

        return;
    }


    // -------------------------
    // SELECT
    // -------------------------

    problem.selected = true;

    renderProblems();

}


// =========================
// CHECKBOXES
// =========================

function addCheckboxListeners() {

    const checkboxes =
        document.querySelectorAll(".problem-checkbox");


    checkboxes.forEach(checkbox => {

        checkbox.addEventListener("change", () => {

            const id =
                Number(checkbox.dataset.id);


            const problem =
                problems.find(
                    item => item.id === id
                );


            if (!problem) {
                return;
            }


            // Checkbox was checked
            if (checkbox.checked) {

                const selectedTotal =
                    problems.filter(
                        item => item.selected
                    ).length;


                if (selectedTotal >= MAX_SELECTED) {

                    checkbox.checked = false;

                    alert(
                        "You can analyze up to 3 problems at a time."
                    );

                    return;
                }


                problem.selected = true;

            }

            // Checkbox was unchecked
            else {

                problem.selected = false;

            }


            renderProblems();

        });

    });

}


// =========================
// DELETE
// =========================

function addDeleteListeners() {

    const deleteButtons =
        document.querySelectorAll(
            ".delete-button"
        );


    deleteButtons.forEach(button => {

        button.addEventListener(
            "click",
            async (event) => {

                event.stopPropagation();


                const id =
                    Number(
                        button.dataset.deleteId
                    );


                try {

                    const response =
                        await fetch(
                            "/api/problems",
                            {
                                method: "DELETE",

                                headers: {
                                    "Content-Type":
                                        "application/json"
                                },

                                body: JSON.stringify({
                                    id: id
                                })
                            }
                        );


                    if (!response.ok) {

                        throw new Error(
                            "Failed to delete problem."
                        );

                    }


                    problems =
                        problems.filter(
                            problem =>
                                problem.id !== id
                        );


                    renderProblems();


                } catch (error) {

                    console.error(
                        "Error deleting problem:",
                        error
                    );

                    alert(
                        "Could not delete the problem."
                    );

                }

            }
        );

    });

}


// =========================
// SELECTED COUNT
// =========================

function updateSelectedCount() {

    const count =
        problems.filter(
            problem => problem.selected
        ).length;


    selectedCount.textContent =
        count;


    // -------------------------
    // SHOW / HIDE ANALYZE AREA
    // -------------------------

    if (count > 0) {

        analyzeArea.classList.remove(
            "hidden"
        );

    } else {

        analyzeArea.classList.add(
            "hidden"
        );

    }

}


// =========================
// ANALYZE
// =========================

analyzeButton.addEventListener(
    "click",
    async () => {

        const selectedProblems =
            problems.filter(
                problem => problem.selected
            );


        // -------------------------
        // VALIDATION
        // -------------------------

        if (selectedProblems.length === 0) {

            alert(
                "Please select at least one problem."
            );

            return;
        }


        // -------------------------
        // GET IDS
        // -------------------------

        const selectedIds =
            selectedProblems.map(
                problem => problem.id
            );


        try {

            analyzeButton.disabled = true;

            analyzeButton.textContent =
                "Analyzing...";


            // -------------------------
            // SEND TO FLASK
            // -------------------------

            const response =
                await fetch(
                    "/api/analyze",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body: JSON.stringify({
                            problem_ids:
                                selectedIds
                        })

                    }
                );


            const data =
                await response.json();


            if (!response.ok) {

                alert(
                    data.error ||
                    "Failed to analyze problems."
                );

                return;
            }


            // -------------------------
            // SAVE FOR ANALYSIS PAGE
            // -------------------------

            sessionStorage.setItem(
                "selectedProblems",
                JSON.stringify(
                    data.problems
                )
            );


            // -------------------------
            // GO TO ANALYSIS
            // -------------------------

            window.location.href =
                "/analyze";


        } catch (error) {

            console.error(
                "Error analyzing problems:",
                error
            );

            alert(
                "Could not connect to the server."
            );


        } finally {

            analyzeButton.disabled = false;

            analyzeButton.textContent =
                "Analyze Problems →";

        }

    }
);


// =========================
// SECURITY
// =========================

function escapeHTML(text) {

    const div =
        document.createElement("div");


    div.textContent =
        text;


    return div.innerHTML;

}


// =========================
// INITIAL LOAD
// =========================

loadProblems();