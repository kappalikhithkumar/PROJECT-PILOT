const selectedProblems =
    JSON.parse(sessionStorage.getItem("selectedProblems")) || [];

const analysisResults =
    document.getElementById("analysis-results");

if (!analysisResults) {
    console.warn("analysis-results container not found.");
}

// ------------------------------------
// DUMMY AI DATA
// ------------------------------------

const dummyAnalysis = {

    problem_summary:
        "During lunch hours, a large number of students arrive at the college canteen at the same time. Manual ordering and limited service capacity create long waiting times.",

    affected_users: [
        "Students",
        "Canteen Staff"
    ],

    relevance: "High",

    frequency: "Daily",

    impact: "High",

    software_feasibility: "High",

    project_potential: "High",

    possible_causes: [
        "Manual food ordering",
        "High demand during lunch",
        "Limited service counters"
    ],

    possible_solutions: [
        "Allow students to pre-order food",
        "Provide digital order tracking",
        "Reduce physical queues"
    ],

    project_opportunities: [
        {
            title:
                "Smart Canteen Pre-Ordering System",

            description:
                "A software system that allows students to browse available food, place orders before reaching the canteen, and track their order status."
        },

        {
            title:
                "Campus Food Queue Management",

            description:
                "A system that helps students check queue conditions and manage their canteen visits more efficiently."
        }
    ]

};


// ------------------------------------
// CREATE TAGS
// ------------------------------------

function createTags(items) {

    return items
        .map(item => `<span>${item}</span>`)
        .join("");

}


// ------------------------------------
// CREATE LIST
// ------------------------------------

function createList(items) {

    return items
        .map(item => `<li>${item}</li>`)
        .join("");

}


// ------------------------------------
// CREATE OPPORTUNITY SECTION
// ------------------------------------

function createOpportunitySection(analysis) {

    if (
        analysis.project_potential === "Low" ||
        analysis.project_opportunities.length === 0
    ) {

        return `
            <div class="no-opportunity">

                <strong>
                    No strong software project opportunity identified.
                </strong>

                <p>
                    This problem may not currently have enough
                    potential for a practical software project.
                </p>

            </div>
        `;

    }


    const firstOpportunity =
        analysis.project_opportunities[0];


    return `
        <div class="opportunity-box">

            <span class="card-label">
                POTENTIAL PROJECT
            </span>

            <h4>
                ${firstOpportunity.title}
            </h4>

            <p>
                ${firstOpportunity.description}
            </p>

            <div class="opportunity-footer">

                <span class="opportunity-count">
                    ${analysis.project_opportunities.length}
                    ${analysis.project_opportunities.length === 1
                     ? "project opportunity"
                        : "project opportunities"}
                    identified
                </span>

                <a
                    href="/opportunity"
                    class="primary-btn"
                >
                    View Opportunities →
                </a>

            </div>

        </div>
    `;

}


// ------------------------------------
// CREATE PROBLEM CARD
// ------------------------------------

function createAnalysisCard(problem, index) {

    return `
        <article class="analysis-card">

            <div class="analysis-card-header">

                <span class="problem-number">
                    PROBLEM ${String(index + 1).padStart(2, "0")}
                </span>

                <h3>
                    ${problem}
                </h3>

            </div>


            <!-- AI ASSESSMENT -->

            <div class="assessment-grid">

                <div class="assessment-card">
                    <span class="card-label">
                        RELEVANCE
                    </span>

                    <strong>
                        ${dummyAnalysis.relevance}
                    </strong>
                </div>


                <div class="assessment-card">
                    <span class="card-label">
                        FREQUENCY
                    </span>

                    <strong>
                        ${dummyAnalysis.frequency}
                    </strong>
                </div>


                <div class="assessment-card">
                    <span class="card-label">
                        IMPACT
                    </span>

                    <strong>
                        ${dummyAnalysis.impact}
                    </strong>
                </div>


                <div class="assessment-card">
                    <span class="card-label">
                        SOFTWARE FEASIBILITY
                    </span>

                    <strong>
                        ${dummyAnalysis.software_feasibility}
                    </strong>
                </div>


                <div class="assessment-card">
                    <span class="card-label">
                        PROJECT POTENTIAL
                    </span>

                    <strong>
                        ${dummyAnalysis.project_potential}
                    </strong>
                </div>

            </div>


            <!-- ANALYSIS CONTENT -->

            <div class="analysis-content">

                <div class="content-card full-width">

                    <span class="card-label">
                        PROBLEM SUMMARY
                    </span>

                    <p>
                        ${dummyAnalysis.problem_summary}
                    </p>

                </div>


                <div class="content-card">

                    <span class="card-label">
                        AFFECTED USERS
                    </span>

                    <div class="tag-list">
                        ${createTags(
                            dummyAnalysis.affected_users
                        )}
                    </div>

                </div>


                <div class="content-card">

                    <span class="card-label">
                        POSSIBLE CAUSES
                    </span>

                    <ul>
                        ${createList(
                            dummyAnalysis.possible_causes
                        )}
                    </ul>

                </div>


                <div class="content-card full-width">

                    <span class="card-label">
                        POSSIBLE SOLUTIONS
                    </span>

                    <ul>
                        ${createList(
                            dummyAnalysis.possible_solutions
                        )}
                    </ul>

                </div>

            </div>


            <!-- PROJECT OPPORTUNITY -->

            ${createOpportunitySection(dummyAnalysis)}

        </article>
    `;

}


// ------------------------------------
// RENDER ANALYSIS
// ------------------------------------

function renderAnalysis() {

    if (!analysisResults) {
        return;
    }

    analysisResults.innerHTML = "";


    if (selectedProblems.length === 0) {

        analysisResults.innerHTML = `
            <div class="no-opportunity">

                <strong>
                    No problems selected.
                </strong>

                <p>
                    Go back to the Problem Journal and
                    select at least one problem.
                </p>

            </div>
        `;

        return;
    }


    selectedProblems.forEach((problem, index) => {

        analysisResults.innerHTML +=
            createAnalysisCard(problem, index);

    });

}


// ------------------------------------
// START
// ------------------------------------

renderAnalysis();