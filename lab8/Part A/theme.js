
// Wait until the HTML document is loaded
document.addEventListener("DOMContentLoaded", function () {

    // 1. Automatically update the footer year
    document.getElementById("year").textContent =
        new Date().getFullYear();


    // 2. Prevent users from selecting past dates
    const checkIn = document.getElementById("checkIn");
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    checkIn.min = `${year}-${month}-${day}`;


    // 3. Bootstrap form validation
    const bookingForm = document.getElementById("bookingForm");
    const successAlert = document.getElementById("successAlert");

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();
        event.stopPropagation();

        // Hide previous success message
        successAlert.classList.add("d-none");

        const fullName = document.getElementById("fullName");

        // Prevent empty names containing only spaces
        fullName.setCustomValidity(
            fullName.value.trim() === "" ? "Enter your name." : ""
        );

        // Check whether all required fields are valid
        if (!bookingForm.checkValidity()) {

            bookingForm.classList.add("was-validated");

        } else {

            // Display success alert
            successAlert.classList.remove("d-none");

            // Reset the form
            bookingForm.reset();

            bookingForm.classList.remove("was-validated");

            // Scroll to success message
            successAlert.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }

    });


    // Remove custom name error when the user types
    document.getElementById("fullName")
        .addEventListener("input", function () {

            this.setCustomValidity(
                this.value.trim() === "" ? "Enter your name." : ""
            );

        });


    // 4. Automatically select room when Book is clicked
    const bookButtons = document.querySelectorAll(".book-btn");
    const roomType = document.getElementById("roomType");

    bookButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedRoom = this.getAttribute("data-room");

            roomType.value = selectedRoom;

            successAlert.classList.add("d-none");

            document.getElementById("contact").scrollIntoView({
                behavior: "smooth"
            });

        });

    });


    // 5. Today's Offer booking button
    const offerBook = document.getElementById("offerBook");

    offerBook.addEventListener("click", function () {

        roomType.value = "Sea View Deluxe";

        document.getElementById("nights").value = 3;

        successAlert.classList.add("d-none");

        document.getElementById("contact").scrollIntoView({
            behavior: "smooth"
        });

    });


    // 6. Close mobile navigation after clicking a link
    const navbarMenu = document.getElementById("navbarMenu");
    const navLinks = document.querySelectorAll(".navbar .nav-link");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (navbarMenu.classList.contains("show")) {

                const mobileMenu =
                    bootstrap.Collapse.getOrCreateInstance(
                        navbarMenu,
                        { toggle: false }
                    );

                mobileMenu.hide();

            }

            // Remove active class from all links
            navLinks.forEach(function (navLink) {

                navLink.classList.remove("active");

            });

            // Highlight selected link
            this.classList.add("active");

        });

    });


    // 7. Highlight navigation based on scroll position
    const sections = document.querySelectorAll(
        "header[id], main section[id]"
    );

    function updateActiveLink() {

        let currentSection = "home";

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop - 120;

            if (window.scrollY >= sectionTop) {

                currentSection = section.id;

            }

        });

        navLinks.forEach(function (link) {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {

                link.classList.add("active");

            }

        });

    }

    window.addEventListener("scroll", updateActiveLink);

    updateActiveLink();

});
