
// Automatic slideshow
let slideIndex = 0;

function showSlides() {

    let slides = document.getElementsByClassName("slide");

    // Hide all images
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slideIndex++;

    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Display current image
    slides[slideIndex - 1].style.display = "block";

    // Change image every 3 seconds
    setTimeout(showSlides, 3000);
}

showSlides();


// Volunteer registration progress bar
let progress = 0;

const join = document.getElementById("join");
const reset = document.getElementById("reset");
const bar = document.getElementById("bar");
const percentage = document.getElementById("percentage");
const message = document.getElementById("message");

// Increase progress by 10%
join.addEventListener("click", function () {

    if (progress < 100) {

        progress += 10;

        bar.style.width = progress + "%";

        percentage.textContent = progress + "%";
    }

    // Disable Join button when registration is full
    if (progress === 100) {

        message.textContent = "Registration full!";

        join.disabled = true;
    }
});

// Reset progress bar
reset.addEventListener("click", function () {

    progress = 0;

    bar.style.width = "0%";

    percentage.textContent = "0%";

    message.textContent = "";

    join.disabled = false;
});


// Collapsible FAQ section
const buttons = document.querySelectorAll(".collapsible");

// Allow each FAQ to open and close independently
buttons.forEach(function (btn) {

    btn.addEventListener("click", function () {

        const panel = this.nextElementSibling;

        if (panel.style.display === "block") {

            panel.style.display = "none";

        } else {

            panel.style.display = "block";
        }
    });
});
