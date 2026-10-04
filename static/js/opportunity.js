// ================================================
// TEMPORARY DUMMY DATA
// ================================================
//
// Later, this will come from:
// Flask → Gemini → Structured JSON → Frontend
//
// Do NOT connect Gemini yet.
// First finish and verify the UI.
//

const sourceProblem =
    "During lunch hours, a large number of students arrive at the college canteen at the same time. Manual ordering and limited service capacity create long waiting times.";


const projectOpportunities = [

    {
        title: "Smart Canteen Pre-Ordering System",

        description:
            "A software system that allows students to browse available food, place orders before reaching the canteen, and track their order status.",

        target_users: [
            "Students",
            "Canteen Staff"
        ],

        required_skills: [
            "Python",
            "Flask",
            "JavaScript",
            "HTML/CSS",
            "SQLite"
        ],

        technologies: [
            "HTML/CSS",
            "JavaScript",
            "Flask",
            "Python",
            "SQLite"
        ],

        difficulty: "Medium",

        estimated_time: "4–8 Weeks",

        core_features: [
            "Digital food menu",
            "Pre-ordering",
            "Order tracking",
            "Order management"
        ],

        requirements: [
            "Student ordering interface",
            "Canteen staff interface",
            "Database for food and orders",
            "Order status management"
        ],

        real_world_usefulness:
            "Can reduce physical queues during peak hours and make the ordering process easier for students and canteen staff.",

        expected_impact:
            "Faster ordering, better queue management, and improved handling of peak-time demand."
    },


    {
        title: "Campus Food Queue Management",

        description:
            "A system that helps students check queue conditions and manage their canteen visits more efficiently.",

        target_users: [
            "Students",
            "Canteen Staff"
        ],

        required_skills: [
            "Python",
            "JavaScript",
            "HTML/CSS",
            "SQLite"
        ],

        technologies: [
            "HTML/CSS",
            "JavaScript",
            "Flask",
            "Python",
            "SQLite"
        ],

        difficulty: "Medium",

        estimated_time: "4–6 Weeks",

        core_features: [
            "Queue status display",
            "Estimated waiting time",
            "Queue updates",
            "Peak-time monitoring"
        ],

        requirements: [
            "Queue data storage",
            "Student interface",
            "Staff update interface",
            "Waiting-time calculation"
        ],

        real_world_usefulness:
            "Can help students decide when to visit the canteen and reduce unnecessary waiting during busy periods.",

        expected_impact:
            "Better awareness of queue conditions and more efficient use of student and staff time."
    }

];


// ================================================
// GET HTML ELEMENTS
// ================================================

const sourceProblemElement =
    document.getElementById("source-problem");

const projectList =
    document.getElementById("project-list");

const projectDetails =
    document.getElementById("project-details");

const projectsHeading =
    document.getElementById("projects-heading");


// ================================================
// SHOW SOURCE PROBLEM
// ================================================

sourceProblemElement.innerHTML = `
    <p>
        ${sourceProblem}
    </p>
`;


// ================================================
// CREATE TAGS
// ================================================

function createTags(items) {

    return items
        .map(item => `<span>${item}</span>`)
        .join("");
}


// ================================================
// CREATE BULLET LIST
// ================================================

function createList(items) {

    return items
        .map(item => `<li>${item}</li>`)
        .join("");
}


// ================================================
// CREATE PROJECT CARD
// ================================================

function createProjectCard(project, index) {

    return `

        <article class="project-card">

            <span class="project-number">
                PROJECT ${String(index + 1).padStart(2, "0")}
            </span>


            <h3>
                ${project.title}
            </h3>


            <p class="project-card-description">
                ${project.description}
            </p>


            <div class="project-meta">

                <span>
                    ${project.difficulty}
                </span>

                <span>
                    ${project.estimated_time}
                </span>

            </div>


            <div class="project-action">

                <a href="#"
                   class="primary-btn"
                   onclick="showProject(${index}); return false;">

                    View Project →

                </a>

            </div>

        </article>

    `;
}


// ================================================
// SHOW PROJECT DETAILS
// ================================================

function showProject(index) {

    const project =
        projectOpportunities[index];


    if (!project) {
        return;
    }


    // Hide project list
    projectList.style.display = "none";


    // Show project details
    projectDetails.classList.remove("hidden");


    // Change section heading
    projectsHeading.textContent =
        "Project details";


    // Build project details
    projectDetails.innerHTML = `

        <!-- PROJECT HEADER -->

        <div class="detail-header">

            <span class="project-number">
                PROJECT ${String(index + 1).padStart(2, "0")}
            </span>


            <h2>
                ${project.title}
            </h2>


            <p>
                ${project.description}
            </p>

        </div>


        <!-- BASIC INFORMATION -->

        <div class="detail-grid">

            <div class="detail-card">

                <span>
                    DIFFICULTY
                </span>

                <strong>
                    ${project.difficulty}
                </strong>

            </div>


            <div class="detail-card">

                <span>
                    ESTIMATED TIME
                </span>

                <strong>
                    ${project.estimated_time}
                </strong>

            </div>

        </div>


        <!-- PROJECT INFORMATION -->

        <div class="detail-content">


            <!-- TARGET USERS -->

            <div class="detail-content-card">

                <h3>
                    Target Users
                </h3>

                <div class="tag-list">

                    ${createTags(project.target_users)}

                </div>

            </div>


            <!-- REQUIRED SKILLS -->

            <div class="detail-content-card">

                <h3>
                    Required Skills
                </h3>

                <div class="tag-list">

                    ${createTags(project.required_skills)}

                </div>

            </div>


            <!-- TECHNOLOGIES -->

            <div class="detail-content-card full-width">

                <h3>
                    Technologies
                </h3>

                <div class="tag-list">

                    ${createTags(project.technologies)}

                </div>

            </div>


            <!-- CORE FEATURES -->

            <div class="detail-content-card">

                <h3>
                    Core Features
                </h3>

                <ul>

                    ${createList(project.core_features)}

                </ul>

            </div>


            <!-- REQUIREMENTS -->

            <div class="detail-content-card">

                <h3>
                    Requirements
                </h3>

                <ul>

                    ${createList(project.requirements)}

                </ul>

            </div>


            <!-- REAL WORLD USEFULNESS -->

            <div class="detail-content-card">

                <h3>
                    Real-World Usefulness
                </h3>

                <p>
                    ${project.real_world_usefulness}
                </p>

            </div>


            <!-- EXPECTED IMPACT -->

            <div class="detail-content-card">

                <h3>
                    Expected Impact
                </h3>

                <p>
                    ${project.expected_impact}
                </p>

            </div>


        </div>


        <!-- BACK BUTTON -->

        <button
            type="button"
            class="back-projects"
            onclick="showProjectList()">

            ← Back to Opportunities

        </button>

    `;
}


// ================================================
// RETURN TO PROJECT LIST
// ================================================

function showProjectList() {

    // Hide details
    projectDetails.classList.add("hidden");


    // Show project list
    projectList.style.display = "flex";


    // Restore heading
    projectsHeading.textContent =
        "Project opportunities";
}


// ================================================
// RENDER PROJECTS
// ================================================

function renderProjects() {

    projectList.innerHTML = "";


    // No opportunities
    if (projectOpportunities.length === 0) {

        projectList.innerHTML = `

            <div class="empty-state">

                <strong>
                    No project opportunities found.
                </strong>

                <p>
                    PROJECT PILOT could not identify a
                    strong software project opportunity
                    from this problem.
                </p>

            </div>

        `;

        return;
    }


    // Create project cards
    projectOpportunities.forEach(
        (project, index) => {

            projectList.innerHTML +=
                createProjectCard(project, index);

        }
    );
}


// ================================================
// START PAGE
// ================================================

renderProjects();