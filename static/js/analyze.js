
// ================================================
// PROJECT PILOT - REAL AI ANALYSIS
// ================================================

// Get actual analysis results from Flask response
let analysisData = [];

try {
    analysisData = JSON.parse(
        sessionStorage.getItem("analysisResults") || "[]"
    );
} catch (error) {
    console.error("Could not read analysis results:", error);
}

const analysisResultsContainer =
    document.getElementById("analysis-results");


// ================================================
// SAFE HTML OUTPUT
// ================================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}


// ================================================
// CREATE TAGS
// ================================================

function createTags(items = []) {
    return items
        .map(item => `<span>${escapeHTML(item)}</span>`)
        .join("");
}


// ================================================
// CREATE LIST
// ================================================

function createList(items = []) {
    return items
        .map(item => `<li>${escapeHTML(item)}</li>`)
        .join("");
}


// ================================================
// PROJECT IDEAS
// ================================================

function createOpportunitySection(analysis, problemId) {

    const opportunities = analysis.project_opportunities || [];

    if (
        analysis.project_potential === "Low" ||
        opportunities.length === 0
    ) {
        return `
            <div class="no-opportunity">
                <strong>
                    No strong software project idea identified.
                </strong>

                <p>
                    This problem may not currently have enough
                    potential for a practical software project.
                </p>
            </div>
        `;
    }

    const firstOpportunity = opportunities[0];

    return `
        <div class="opportunity-box">

            <span class="card-label">
                POTENTIAL PROJECT
            </span>

            <h4>
                ${escapeHTML(firstOpportunity.title)}
            </h4>

            <p>
                ${escapeHTML(firstOpportunity.description)}
            </p>

            <div class="opportunity-footer">

                <span class="opportunity-count">
                    ${opportunities.length}
                    ${opportunities.length === 1
                        ? "project idea"
                        : "project ideas"}
                    identified
                </span>

                <a
                    href="/opportunity?problem_id=${encodeURIComponent(problemId)}"
                    class="primary-btn"
                >
                    Idea of Project →
                </a>

            </div>

        </div>
    `;
}


// ================================================
// CREATE ANALYSIS CARD
// ================================================

function createAnalysisCard(result, index) {

    const analysis = result.analysis || {};
    const problem = result.problem || "Problem description unavailable";

    return `
        <article class="analysis-card">

            <div class="analysis-card-header">

                <span class="problem-number">
                    PROBLEM ${String(index + 1).padStart(2, "0")}
                </span>

                <h3>
                    ${escapeHTML(problem)}
                </h3>

            </div>


            <!-- AI ASSESSMENT -->

            <div class="assessment-grid">

                <div class="assessment-card">
                    <span class="card-label">RELEVANCE</span>
                    <strong>${escapeHTML(analysis.relevance)}</strong>
                </div>

                <div class="assessment-card">
                    <span class="card-label">FREQUENCY</span>
                    <strong>${escapeHTML(analysis.frequency)}</strong>
                </div>

                <div class="assessment-card">
                    <span class="card-label">IMPACT</span>
                    <strong>${escapeHTML(analysis.impact)}</strong>
                </div>

                <div class="assessment-card">
                    <span class="card-label">SOFTWARE FEASIBILITY</span>
                    <strong>${escapeHTML(analysis.software_feasibility)}</strong>
                </div>

                <div class="assessment-card">
                    <span class="card-label">PROJECT POTENTIAL</span>
                    <strong>${escapeHTML(analysis.project_potential)}</strong>
                </div>

            </div>


            <!-- ANALYSIS CONTENT -->

            <div class="analysis-content">

                <div class="content-card full-width">

                    <span class="card-label">
                        PROBLEM SUMMARY
                    </span>

                    <p>
                        ${escapeHTML(analysis.problem_summary)}
                    </p>

                </div>


                <div class="content-card">

                    <span class="card-label">
                        AFFECTED USERS
                    </span>

                    <div class="tag-list">
                        ${createTags(analysis.affected_users)}
                    </div>

                </div>


                <div class="content-card">

                    <span class="card-label">
                        POSSIBLE CAUSES
                    </span>

                    <ul>
                        ${createList(analysis.possible_causes)}
                    </ul>

                </div>


                <div class="content-card full-width">

                    <span class="card-label">
                        POSSIBLE SOLUTIONS
                    </span>

                    <ul>
                        ${createList(analysis.possible_solutions)}
                    </ul>

                </div>

            </div>


            <!-- PROJECT IDEAS -->

            ${createOpportunitySection(analysis, result.problem_id)}

        </article>
    `;
}


// ================================================
// RENDER ANALYSIS
// ================================================

function renderAnalysis() {

    if (!analysisResultsContainer) {
        console.warn("analysis-results container not found.");
        return;
    }

    analysisResultsContainer.innerHTML = "";

    if (!Array.isArray(analysisData) || analysisData.length === 0) {

        analysisResultsContainer.innerHTML = `
            <div class="no-opportunity">

                <strong>
                    No analysis results found.
                </strong>

                <p>
                    Go back to the Problem Journal and analyze
                    at least one problem.
                </p>

                <a href="/problems" class="primary-btn">
                    Back to Problem Journal
                </a>

            </div>
        `;

        return;
    }

    analysisData.forEach((result, index) => {

        if (!result.analysis) {
            return;
        }

        analysisResultsContainer.innerHTML +=
            createAnalysisCard(result, index);

    });
}


// ================================================
// START PAGE
// ================================================

renderAnalysis();
