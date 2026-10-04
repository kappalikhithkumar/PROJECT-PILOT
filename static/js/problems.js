const problemInput = document.getElementById("problem-input");
const logButton = document.getElementById("log-button");

const characterCount = document.getElementById("character-count");

const problemList = document.getElementById("problem-list");
const emptyState = document.getElementById("empty-state");

const selectedCount = document.getElementById("selected-count");

const analyzeArea = document.getElementById("analyze-area");
const analyzeButton = document.getElementById("analyze-button");


let problems = [];

let nextId = 1;


/* CHARACTER COUNT */

problemInput.addEventListener("input", () => {

    const length = problemInput.value.length;

    characterCount.textContent = `${length} / 500`;

});


/* LOG PROBLEM */

logButton.addEventListener("click", () => {

    const text = problemInput.value.trim();


    if (text === "") {

        alert("Please describe a problem first.");

        return;

    }


    const problem = {

        id: nextId,

        text: text,

        selected: false,

        date: new Date().toLocaleDateString()

    };


    problems.push(problem);

    nextId++;


    problemInput.value = "";

    characterCount.textContent = "0 / 500";


    renderProblems();

});


/* DISPLAY PROBLEMS */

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
                Logged on ${problem.date}
            </div>

        `;


        problemList.appendChild(card);

    });


    addCheckboxListeners();

    addDeleteListeners();

    updateSelectedCount();

}


/* CHECKBOXES */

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

            const id =
                Number(checkbox.dataset.id);


            const problem =
                problems.find(item => item.id === id);


            problem.selected = checkbox.checked;


            renderProblems();

        });

    });

}


/* DELETE */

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


/* SELECTED COUNT */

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


/* ANALYZE */

analyzeButton.addEventListener("click", () => {

    const selectedProblems =
        problems.filter(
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

    console.log(
        "Problems selected for AI analysis:",
        selectedProblems
    );

    window.location.href = "/analyze";

});


/* SECURITY */

function escapeHTML(text) {

    const div = document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}


/* INITIAL RENDER */

renderProblems();