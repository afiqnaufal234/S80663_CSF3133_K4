
// Select all registration form fields
const fields = document.querySelectorAll(
    "#joinForm input, #joinForm select"
);

// Select progress bar elements
const bar = document.getElementById("bar");
const percentage = document.getElementById("percentage");
const message = document.getElementById("message");

// Function to update registration progress
function updateProgress() {

    let completed = 0;

    // Count the number of completed fields
    fields.forEach(function (field) {

        if (field.value.trim() !== "") {
            completed++;
        }
    });

    // Each completed field contributes 25%
    let progress = completed * 25;

    // Update progress bar and percentage text
    bar.style.width = progress + "%";
    percentage.textContent = progress + "%";

    // Display message when all fields are completed
    if (progress === 100) {

        message.textContent = "Ready to submit!";

    } else {

        message.textContent = "";
    }
}

// Detect changes in every form field
fields.forEach(function (field) {

    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
});

// Contact button
document.getElementById("contact").addEventListener(
    "click", function () {

        alert("Please contact KampusFit Club for more information.");
    }
);

// Handle membership form submission
const form = document.getElementById("joinForm");

form.addEventListener("submit", function (event) {

    // Prevent the page from reloading
    event.preventDefault();

    // Display confirmation message
    alert("Membership form submitted successfully!");

    // Clear all form fields
    form.reset();

    // Reset progress bar to 0%
    updateProgress();
});

// Set initial progress
updateProgress();
