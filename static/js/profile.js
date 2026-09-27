let currentStep = 1;

const totalSteps = 3;

const steps = document.querySelectorAll(".step");

const nextButton = document.getElementById("next-btn");
const backButton = document.getElementById("back-btn");

const progressFill = document.getElementById("progress-fill");
const stepLabel = document.getElementById("step-label");
const progressPercent = document.getElementById("progress-percent");


/* ============================= */
/* SHOW STEP */
/* ============================= */

function showStep(stepNumber) {

    steps.forEach(step => {
        step.classList.toggle("active", Number(step.dataset.step) === stepNumber);
    });

    document
        .querySelector(`[data-step="${stepNumber}"]`)
        .classList.add("active");


    const percentage = Math.round((stepNumber / totalSteps) * 100);

    progressFill.style.width = `${percentage}%`;

    stepLabel.textContent =
        `Step ${stepNumber} of ${totalSteps}`;

    progressPercent.textContent =
        `${percentage}%`;


    /* BACK BUTTON */

    if (stepNumber === 1) {

        backButton.style.visibility = "hidden";

    } else {

        backButton.style.visibility = "visible";

    }


    /* NEXT BUTTON */

    if (stepNumber === totalSteps) {

        nextButton.textContent = "Find Projects →";

    } else {

        nextButton.textContent = "Continue →";

    }

}


/* ============================= */
/* VALIDATE CURRENT STEP */
/* ============================= */

function validateStep() {

    const currentSection =
        document.querySelector(
            `[data-step="${currentStep}"]`
        );


    /* STEP 1 — SKILLS */

    if (currentStep === 1) {

        const nameInput = document.getElementById("profile-name");

        if (!nameInput.value.trim()) {

            nameInput.focus();

            alert("Please enter your user name.");

            return false;

        }

        const selectedSkills =
            currentSection.querySelectorAll(
                'input[name="skills"]:checked'
            );


        if (selectedSkills.length === 0) {

            alert("Please select at least one skill.");

            return false;

        }

    }


    /* TEAM SIZE, DURATION, DOMAIN AND DIFFICULTY */

    if (currentStep > 1) {

        const requiredGroups = currentStep === 2
            ? ["team_size"]
            : ["duration", "domain", "difficulty"];

        for (const groupName of requiredGroups) {
            if (!document.querySelector(`input[name="${groupName}"]:checked`)) {
                alert("Please complete each project preference before continuing.");
                return false;
            }
        }

    }

    if (currentStep === totalSteps && !document.getElementById("terms-checkbox").checked) {
        alert("Please agree to the terms before submitting your profile.");
        return false;
    }


    return true;

}


/* ============================= */
/* NEXT / FIND PROJECTS */
/* ============================= */

nextButton.addEventListener("click", () => {

    if (!validateStep()) {

        return;

    }


    if (currentStep < totalSteps) {

        currentStep++;

        showStep(currentStep);

    } else {

        submitProfile();

    }

});


/* ============================= */
/* BACK */
/* ============================= */

backButton.addEventListener("click", () => {

    if (currentStep > 1) {

        currentStep--;

        showStep(currentStep);

    }

});


/* ============================= */
/* SUBMIT PROFILE */
/* ============================= */

async function submitProfile() {

    const selectedSkills =
        [...document.querySelectorAll(
            'input[name="skills"]:checked'
        )].map(input => input.value);


    const teamSize =
        document.querySelector(
            'input[name="team_size"]:checked'
        ).value;


    const duration =
        document.querySelector(
            'input[name="duration"]:checked'
        ).value;


    const domain =
        document.querySelector(
            'input[name="domain"]:checked'
        ).value;


    const difficulty =
        document.querySelector(
            'input[name="difficulty"]:checked'
        ).value;


    /* PROFILE DATA */

    const profileData = {

        skills: selectedSkills,

        team_size: teamSize,

        duration: duration,

        domain: domain,

        difficulty: difficulty

    };


    console.log("Sending profile data:", profileData);


    /* SEND DATA TO FLASK */

    try {

        const response = await fetch("/profile", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(profileData)

        });


        const result = await response.json();


        console.log("Flask response:", result);


        if (response.ok) {

            alert("Profile submitted successfully!");

        } else {

            alert("Something went wrong while submitting your profile.");

        }

    } catch (error) {

        console.error("Error sending profile:", error);

        alert(
            "Could not connect to the server. Make sure Flask is running."
        );

    }

}


/* ============================= */
/* INITIAL STATE */
/* ============================= */

showStep(currentStep);

const skillSearch = document.getElementById("skill-search");
const addSkillButton = document.getElementById("add-skill-button");
const customSkillList = document.getElementById("custom-skill-list");

function filterSkills() {
    const query = skillSearch.value.trim().toLowerCase();

    document.querySelectorAll(".skill-group .option").forEach(option => {
        option.hidden = query !== "" && !option.textContent.toLowerCase().includes(query);
    });
}

function addCustomSkill() {
    const skillName = skillSearch.value.trim();
    if (!skillName) return;

    const existingSkill = [...document.querySelectorAll('input[name="skills"]')]
        .find(input => input.value.toLowerCase() === skillName.toLowerCase());

    if (existingSkill) {
        existingSkill.checked = true;
    } else {
        const item = document.createElement("div");
        item.className = "custom-skill-item";

        const label = document.createElement("label");
        label.className = "option";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.name = "skills";
        checkbox.value = skillName;
        checkbox.checked = true;

        const text = document.createElement("span");
        text.textContent = skillName;

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "remove-skill-button";
        removeButton.setAttribute("aria-label", `Remove ${skillName}`);
        removeButton.textContent = "×";
        removeButton.addEventListener("click", () => item.remove());

        label.append(checkbox, text);
        item.append(label, removeButton);
        customSkillList.append(item);
    }

    skillSearch.value = "";
    filterSkills();
}

skillSearch.addEventListener("input", filterSkills);
addSkillButton.addEventListener("click", addCustomSkill);
skillSearch.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        event.preventDefault();
        addCustomSkill();
    }
});

const photoInput = document.getElementById("profile-photo");
const photoPreview = document.getElementById("photo-preview");

photoInput.addEventListener("change", () => {
    const file = photoInput.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/") || file.size > 2 * 1024 * 1024) {
        alert("Choose an image smaller than 2 MB.");
        photoInput.value = "";
        return;
    }

    const reader = new FileReader();
    reader.addEventListener("load", () => {
        photoPreview.style.backgroundImage = `url("${reader.result}")`;
        photoPreview.classList.add("has-photo");
        photoPreview.textContent = "";
    });
    reader.readAsDataURL(file);
});