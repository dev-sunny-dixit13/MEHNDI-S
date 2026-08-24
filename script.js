// ===============================
// Filter Function
// ===============================

function filterDesign(category) {

    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        if (category === "all" || card.classList.contains(category)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

}


// ===============================
// Live Search
// ===============================

const searchInput = document.getElementById("search");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        const value = this.value.toLowerCase();

        const cards = document.querySelectorAll(".card");

        cards.forEach(card => {

            const text = card.innerText.toLowerCase();

            if (text.includes(value)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

}


// ===============================
// Dark / Light Mode
// ===============================

const themeBtn = document.getElementById("theme-btn");

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

}

updateThemeIcon();

if (themeBtn) {

    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("theme", "dark");
        } else {
            localStorage.setItem("theme", "light");
        }

        updateThemeIcon();

    });

}


// ===============================
// Change Button Icon
// ===============================

function updateThemeIcon() {

    if (!themeBtn) return;

    if (document.body.classList.contains("dark-mode")) {
        themeBtn.innerHTML = "☀️";
        themeBtn.title = "Light Mode";
    } else {
        themeBtn.innerHTML = "🌙";
        themeBtn.title = "Dark Mode";
    }

}