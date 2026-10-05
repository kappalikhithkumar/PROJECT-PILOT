const usernameStorageKey = "projectPilotUsername";
const usernameInput = document.getElementById("profile-name");
const userLabels = document.querySelectorAll(".user-label");
const userAvatars = document.querySelectorAll(".user-avatar");

function setUsername(value) {
    const username = value.trim().slice(0, 32);

    if (username) {
        localStorage.setItem(usernameStorageKey, username);
    } else {
        localStorage.removeItem(usernameStorageKey);
    }

    userLabels.forEach(label => {
        label.textContent = username || "Guest";
        label.title = username || "Guest";
    });

    userAvatars.forEach(avatar => {
        avatar.textContent = username ? username.charAt(0).toUpperCase() : "G";
    });
}

const savedUsername = localStorage.getItem(usernameStorageKey) || "";

if (usernameInput && savedUsername) {
    usernameInput.value = savedUsername;
}

setUsername(usernameInput ? usernameInput.value : savedUsername);

if (usernameInput) {
    usernameInput.addEventListener("input", () => setUsername(usernameInput.value));
}

window.addEventListener("storage", event => {
    if (event.key === usernameStorageKey) {
        setUsername(event.newValue || "");
        if (usernameInput) usernameInput.value = event.newValue || "";
    }
});
