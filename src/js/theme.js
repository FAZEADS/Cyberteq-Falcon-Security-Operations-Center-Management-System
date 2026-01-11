document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("theme-toggle");
    const body = document.body;

    // Load saved preference
    const darkMode = localStorage.getItem("darkMode") === "enabled";

    if (darkMode) {
        body.classList.add("dark-mode");
        if (toggle) toggle.checked = true;
    }

    // Toggle handler
    if (toggle) {
        toggle.addEventListener("change", () => {
            if (toggle.checked) {
                body.classList.add("dark-mode");
                localStorage.setItem("darkMode", "enabled");
            } else {
                body.classList.remove("dark-mode");
                localStorage.setItem("darkMode", "disabled");
            }
        });
    }
});
