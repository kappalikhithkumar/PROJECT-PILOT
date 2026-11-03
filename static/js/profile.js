let currentStep = 1;

const totalSteps = 5;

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

        nextButton.textContent = "Next →";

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

        return true;
    }

    if (currentStep === 2) {
        if (!document.querySelector('input[name="team_size"]:checked')) {
            alert("Please select your team size.");
            return false;
        }
        return true;
    }

    if (currentStep === 3) {
        if (!document.querySelector('input[name="duration"]:checked')) {
            alert("Please select your available duration.");
            return false;
        }
        return true;
    }

    if (currentStep === 4) {
        if (!document.querySelector('input[name="domain"]:checked')) {
            alert("Please choose your preferred domain.");
            return false;
        }
        return true;
    }

    if (currentStep === 5) {
        if (!document.querySelector('input[name="difficulty"]:checked')) {
            alert("Please select your preferred difficulty level.");
            return false;
        }
        return true;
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

            body: JSON.stringify({
                ...profileData,
                username: document.getElementById("profile-name").value.trim()
            })

        });

        const result = await response.json();

        console.log("Flask response:", result);

        if (response.ok) {
            const params = new URLSearchParams({
                username: document.getElementById("profile-name").value.trim(),
                skills: selectedSkills.join(","),
                team_size: teamSize,
                duration: duration,
                domain: domain,
                difficulty: difficulty
            });
            window.location.href = `/recommendations?${params.toString()}`;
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
const skillEmptyState = document.getElementById("skill-empty-state");
const profileNameInput = document.getElementById("profile-name");
const topUserName = document.getElementById("top-user-name");
const topUserAvatar = document.getElementById("top-user-avatar");

function updateTopUserDisplay() {
    const name = profileNameInput.value.trim();
    const firstLetter = name ? name.charAt(0).toUpperCase() : "G";

    topUserName.textContent = name || "Guest";
    topUserAvatar.textContent = firstLetter;
}

profileNameInput.addEventListener("input", updateTopUserDisplay);
updateTopUserDisplay();

function filterSkills() {
    const query = skillSearch.value.trim().toLowerCase();
    const skillOptions = [...document.querySelectorAll(".skill-group .option")];
    let matchCount = 0;

    skillOptions.forEach(option => {
        const optionText = option.textContent.toLowerCase();
        const matches = query === "" || optionText.includes(query);
        option.hidden = !matches;

        if (matches) {
            matchCount++;
        }
    });

    const hasNoMatches = query !== "" && matchCount === 0;
    skillEmptyState.hidden = !hasNoMatches;
    addSkillButton.disabled = query === "" || hasNoMatches;

    if (customSkillList) {
        customSkillList.innerHTML = "";
    }
}

function handleSkillSearchSubmit() {
    const query = skillSearch.value.trim();
    if (!query) {
        return;
    }

    const matchingInput = [...document.querySelectorAll('.skill-group .option input')]
        .find(input => input.value.toLowerCase() === query.toLowerCase() || input.closest('.option').textContent.toLowerCase().includes(query.toLowerCase()));

    if (matchingInput) {
        matchingInput.checked = true;
        skillSearch.value = "";
        filterSkills();
    }
}

skillSearch.addEventListener("input", filterSkills);
addSkillButton.addEventListener("click", handleSkillSearchSubmit);
skillSearch.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        event.preventDefault();
        handleSkillSearchSubmit();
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