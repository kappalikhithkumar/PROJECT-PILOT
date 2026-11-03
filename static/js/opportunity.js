
document.addEventListener("DOMContentLoaded", () => {

    // ================================================
    // 1. GET PAGE ELEMENTS
    // ================================================

    const sourceProblemElement =
        document.getElementById("source-problem");

    const projectListElement =
        document.getElementById("project-list");

    const projectDetailsElement =
        document.getElementById("project-details");

    const projectsHeadingElement =
        document.getElementById("projects-heading");

    const opportunityCountElement =
        document.getElementById("opportunity-count");


    // ================================================
    // 2. GET PROBLEM ID FROM URL
    // ================================================

    const params = new URLSearchParams(window.location.search);

    const problemId = params.get("problem_id");


    // ================================================
    // 3. GET SAVED AI ANALYSIS
    // ================================================

    let analysisResults = [];

    try {

        analysisResults = JSON.parse(
            sessionStorage.getItem("analysisResults") || "[]"
        );

    } catch (error) {

        console.error(
            "Could not read analysis results:",
            error
        );

    }

    if (!Array.isArray(analysisResults)) {
        analysisResults = [];
    }


    // ================================================
    // 4. FIND ANALYSIS FOR SELECTED PROBLEM
    // ================================================

    const selectedResult = problemId
        ? analysisResults.find(
            result =>
                String(result.problem_id) === String(problemId)
        )
        : analysisResults[0];


    // ================================================
    // 5. SAFE HTML OUTPUT
    // ================================================

    function escapeHTML(value) {

        return String(value ?? "").replace(
            /[&<>"']/g,
            character => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            })[character]
        );

    }


    // ================================================
    // 6. NORMALIZE LIST DATA
    // ================================================

    function getList(items) {

        if (!Array.isArray(items)) {
            return [];
        }

        return items.filter(
            item =>
                typeof item === "string" &&
                item.trim().length > 0
        );

    }


    // ================================================
    // 7. CREATE TARGET USER TAGS
    // ================================================

    function createTags(users) {

        const validUsers = getList(users);

        if (validUsers.length === 0) {

            return `
                <p>Target users not specified.</p>
            `;

        }

        return `
            <div class="tag-list">

                ${validUsers.map(user => `
                    <span>${escapeHTML(user)}</span>
                `).join("")}

            </div>
        `;

    }


    // ================================================
    // 8. CREATE LIST SECTIONS
    // ================================================

    function createListSection(title, items, fallback) {

        const validItems = getList(items);

        const content = validItems.length > 0
            ? `
                <ul>
                    ${validItems.map(item => `
                        <li>${escapeHTML(item)}</li>
                    `).join("")}
                </ul>
            `
            : `
                <p>${escapeHTML(fallback)}</p>
            `;

        return `
            <div class="detail-content-card">

                <h3>${escapeHTML(title)}</h3>

                ${content}

            </div>
        `;

    }


    // ================================================
    // 9. CREATE TEXT SECTIONS
    // ================================================

    function createTextSection(title, content, fallback) {

        const text = typeof content === "string" &&
            content.trim().length > 0
                ? content
                : fallback;

        return `
            <div class="detail-content-card">

                <h3>${escapeHTML(title)}</h3>

                <p>${escapeHTML(text)}</p>

            </div>
        `;

    }


    // ================================================
    // 10. SHOW EMPTY OR ERROR MESSAGE
    // ================================================

    function showMessage(message) {

        if (projectListElement) {

            projectListElement.innerHTML = `
                <div class="project-card">

                    <div class="project-card-content">

                        <p class="project-card-description">
                            ${escapeHTML(message)}
                        </p>

                    </div>

                </div>
            `;

        }

        if (projectDetailsElement) {

            projectDetailsElement.classList.add("hidden");

        }

    }


    // ================================================
    // 11. CHECK WHETHER ANALYSIS EXISTS
    // ================================================

    if (!selectedResult || !selectedResult.analysis) {

        if (sourceProblemElement) {

            sourceProblemElement.textContent =
                "No analyzed problem is available.";

        }

        if (opportunityCountElement) {

            opportunityCountElement.textContent =
                "No results";

        }

        showMessage(
            "Analysis not found. Please return to the Analyze page and try again."
        );

        return;

    }


    // ================================================
    // 12. GET SOURCE PROBLEM AND OPPORTUNITIES
    // ================================================

    const sourceProblem =
        selectedResult.problem ||
        "Problem description unavailable.";

    const opportunities = Array.isArray(
        selectedResult.analysis.project_opportunities
    )
        ? selectedResult.analysis.project_opportunities
        : [];


    // ================================================
    // 13. DISPLAY ORIGINAL PROBLEM
    // ================================================

    if (sourceProblemElement) {

        sourceProblemElement.textContent = sourceProblem;

    }


    // ================================================
    // 14. UPDATE OPPORTUNITY COUNT
    // ================================================

    if (opportunityCountElement) {

        opportunityCountElement.textContent =
            `${opportunities.length} promising idea${opportunities.length === 1 ? "" : "s"}`;

    }


    // ================================================
    // 15. UPDATE SECTION HEADING
    // ================================================

    if (projectsHeadingElement) {

        projectsHeadingElement.textContent =
            opportunities.length > 0
                ? "Project Ideas"
                : "No Project Ideas Found";

    }


    // ================================================
    // 16. CREATE PROJECT IDEA CARD
    // ================================================

    function createProjectCard(project, index) {

        // Support old saved analyses containing description.
        const overview =
            project.project_overview ||
            project.description ||
            "Project overview unavailable.";

        const problemConnection =
            project.problem_connection ||
            "Problem connection unavailable.";

        const targetUsers = getList(project.target_users);

        return `
            <div class="project-card">

                <div class="project-card-content">

                    <span class="project-number">
                        PROJECT ${String(index + 1).padStart(2, "0")}
                    </span>

                    <h3>
                        ${escapeHTML(
                            project.title || "Untitled Project"
                        )}
                    </h3>

                    <p class="project-card-description">
                        ${escapeHTML(overview)}
                    </p>

                    <div class="detail-content-card">

                        <h3>Problem Connection</h3>

                        <p>
                            ${escapeHTML(problemConnection)}
                        </p>

                    </div>

                    <div class="project-meta">

                        <strong>Target users:</strong>

                    </div>

                    ${createTags(targetUsers)}

                    <button
                        class="project-action"
                        type="button"
                        data-project-index="${index}"
                    >
                        Explore Project →
                    </button>

                </div>

            </div>
        `;

    }


    // ================================================
    // 17. DISPLAY SELECTED PROJECT DETAILS
    // ================================================

    function showProject(index) {

        const project = opportunities[index];

        if (!project || !projectDetailsElement) {
            return;
        }

        const overview =
            project.project_overview ||
            project.description ||
            "Project overview unavailable.";

        projectDetailsElement.innerHTML = `

            <div class="detail-header">

                <span class="project-number">
                    PROJECT ${String(index + 1).padStart(2, "0")}
                </span>

                <h2>
                    ${escapeHTML(
                        project.title || "Untitled Project"
                    )}
                </h2>

                <button
                    class="back-projects"
                    type="button"
                    data-action="back"
                >
                    ← Back to Ideas
                </button>

            </div>


            <div class="detail-content">

                ${createTextSection(
                    "Problem Connection",
                    project.problem_connection,
                    "Problem connection unavailable."
                )}

                ${createTextSection(
                    "Project Overview",
                    overview,
                    "Project overview unavailable."
                )}

                <div class="detail-content-card">

                    <h3>Target Users</h3>

                    ${createTags(project.target_users)}

                </div>

                ${createListSection(
                    "Possible Features",
                    project.possible_features,
                    "No feature suggestions available."
                )}

                ${createListSection(
                    "Possible Approaches",
                    project.possible_approaches,
                    "No approach suggestions available."
                )}

                ${createListSection(
                    "Learning Opportunities",
                    project.learning_opportunities,
                    "No learning opportunities specified."
                )}

                ${createTextSection(
                    "Outcome",
                    project.expected_impact,
                    "Outcome unavailable."
                )}

                ${createListSection(
                    "Challenges to Consider",
                    project.challenges_to_consider,
                    "No challenges specified."
                )}

            </div>

        `;

        if (projectListElement) {

            projectListElement.classList.add("hidden");

        }

        projectDetailsElement.classList.remove("hidden");

        projectDetailsElement.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }


    // ================================================
    // 18. RETURN TO PROJECT IDEAS
    // ================================================

    function showProjectList() {

        if (projectDetailsElement) {

            projectDetailsElement.classList.add("hidden");

        }

        if (projectListElement) {

            projectListElement.classList.remove("hidden");

        }

        if (projectsHeadingElement) {

            projectsHeadingElement.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    }


    // ================================================
    // 19. HANDLE PROJECT CARD BUTTON CLICKS
    // ================================================

    if (projectListElement) {

        projectListElement.addEventListener(
            "click",
            event => {

                const button = event.target.closest(
                    "[data-project-index]"
                );

                if (!button) {
                    return;
                }

                const index = Number(
                    button.dataset.projectIndex
                );

                showProject(index);

            }
        );

    }


    // ================================================
    // 20. HANDLE BACK BUTTON
    // ================================================

    if (projectDetailsElement) {

        projectDetailsElement.addEventListener(
            "click",
            event => {

                const button = event.target.closest(
                    '[data-action="back"]'
                );

                if (button) {

                    showProjectList();

                }

            }
        );

    }


    // ================================================
    // 21. DISPLAY ALL PROJECT IDEAS
    // ================================================

    function renderProjects() {

        if (!projectListElement) {
            return;
        }

        if (opportunities.length === 0) {

            showMessage(
                "The AI analysis did not generate any project ideas for this problem."
            );

            return;

        }

        projectListElement.innerHTML = opportunities
            .map((project, index) =>
                createProjectCard(project, index)
            )
            .join("");

    }


    // ================================================
    // 22. START PAGE
    // ================================================

    renderProjects();

});
