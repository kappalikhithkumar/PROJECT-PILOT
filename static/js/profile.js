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
        step.classList.remove("active");
    });

    document
        .querySelector(`[data-step="${stepNumber}"]`)
        .classList.add("active");


    const percentage = (stepNumber / totalSteps) * 100;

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

        const selectedSkills =
            currentSection.querySelectorAll(
                'input[name="skills"]:checked'
            );


        if (selectedSkills.length === 0) {

            alert("Please select at least one skill.");

            return false;

        }

    }


    /* STEPS 2–5 */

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