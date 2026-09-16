let currentStep = 1;

const totalSteps = 5;

const steps = document.querySelectorAll(".step");

const nextButton = document.getElementById("next-btn");
const backButton = document.getElementById("back-btn");

const progressFill = document.getElementById("progress-fill");
const stepLabel = document.getElementById("step-label");
const progressPercent = document.getElementById("progress-percent");


function showStep(stepNumber) {

    steps.forEach(step => {
        step.classList.remove("active");
    });

    document
        .querySelector(`[data-step="${stepNumber}"]`)
        .classList.add("active");


    const percentage = (stepNumber / totalSteps) * 100;

    progressFill.style.width = `${percentage}%`;

    stepLabel.textContent = `Step ${stepNumber} of ${totalSteps}`;

    progressPercent.textContent = `${percentage}%`;


    if (stepNumber === 1) {
        backButton.style.visibility = "hidden";
    } else {
        backButton.style.visibility = "visible";
    }


    if (stepNumber === totalSteps) {
        nextButton.textContent = "Save Profile →";
    } else {
        nextButton.textContent = "Continue →";
    }
}


function validateStep() {

    const currentSection =
        document.querySelector(`[data-step="${currentStep}"]`);

    const inputs =
        currentSection.querySelectorAll("input");


    if (currentStep === 1) {

        const selectedSkills =
            currentSection.querySelectorAll(
                'input[name="skills"]:checked'
            );

        if (selectedSkills.length === 0) {
            alert("Please select at least one skill.");
            return false;
        }
    }


    if (currentStep > 1) {

        const checked =
            currentSection.querySelector(
                "input:checked"
            );

        if (!checked) {
            alert("Please select an option before continuing.");
            return false;
        }
    }


    return true;
}


nextButton.addEventListener("click", () => {

    if (!validateStep()) {
        return;
    }


    if (currentStep < totalSteps) {

        currentStep++;

        showStep(currentStep);

    } else {

        saveProfile();

    }

});


backButton.addEventListener("click", () => {

    if (currentStep > 1) {

        currentStep--;

        showStep(currentStep);

    }

});


function saveProfile() {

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


    const profile = {

        skills: selectedSkills,

        teamSize: teamSize,

        durationWeeks: duration,

        domain: domain,

        difficulty: difficulty

    };


    console.log("Profile:", profile);

    alert("Profile collected successfully!");

}