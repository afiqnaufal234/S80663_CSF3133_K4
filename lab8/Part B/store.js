
// Wait until the page is fully loaded
document.addEventListener("DOMContentLoaded", function () {

    // 1. Automatically update footer year
    document.getElementById("year").textContent =
        new Date().getFullYear();


    // 2. Shopping cart variables
    let cart = [];

    const cartCount = document.getElementById("cartCount");
    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");

    const addButtons =
        document.querySelectorAll(".add-to-cart");

    const clearCartButton =
        document.getElementById("clearCart");

    const toastMessage =
        document.getElementById("toastMessage");

    const cartToast = new bootstrap.Toast(
        document.getElementById("cartToast"),
        { delay: 2500 }
    );


    // 3. Add products to shopping cart
    addButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const name = this.getAttribute("data-name");

            const price = Number(
                this.getAttribute("data-price")
            );

            // Check if the product already exists
            const existingProduct = cart.find(function (item) {

                return item.name === name;

            });

            if (existingProduct) {

                // Increase quantity
                existingProduct.quantity++;

            } else {

                // Add new product
                cart.push({
                    name: name,
                    price: price,
                    quantity: 1
                });

            }

            // Update cart display
            updateCart();

            // Show toast notification
            toastMessage.textContent =
                name + " added to cart successfully!";

            cartToast.show();

        });

    });


    // 4. Update shopping cart
    function updateCart() {

        let totalQuantity = 0;
        let totalPrice = 0;

        // Remove previous cart display
        cartItems.innerHTML = "";

        // Check whether the cart is empty
        if (cart.length === 0) {

            const emptyItem = document.createElement("li");

            emptyItem.className =
                "list-group-item text-muted";

            emptyItem.textContent =
                "Your cart is empty.";

            cartItems.appendChild(emptyItem);

        } else {

            cart.forEach(function (item, index) {

                // Calculate quantity and price
                totalQuantity += item.quantity;

                const subtotal =
                    item.price * item.quantity;

                totalPrice += subtotal;

                // Create cart list item
                const listItem =
                    document.createElement("li");

                listItem.className =
                    "list-group-item d-flex " +
                    "justify-content-between align-items-center gap-2";

                // Product information
                const productInfo =
                    document.createElement("div");

                const productName =
                    document.createElement("strong");

                productName.textContent = item.name;

                const productDetails =
                    document.createElement("div");

                productDetails.className =
                    "small text-muted";

                productDetails.textContent =
                    "RM " + item.price.toFixed(2) +
                    " × " + item.quantity;

                productInfo.appendChild(productName);
                productInfo.appendChild(productDetails);

                // Price and remove button
                const priceSection =
                    document.createElement("div");

                priceSection.className = "text-end";

                const priceText =
                    document.createElement("div");

                priceText.textContent =
                    "RM " + subtotal.toFixed(2);

                const removeButton =
                    document.createElement("button");

                removeButton.type = "button";

                removeButton.className =
                    "btn btn-sm btn-outline-danger mt-1";

                removeButton.textContent = "Remove";

                // Remove one quantity
                removeButton.addEventListener(
                    "click",
                    function () {

                        removeItem(index);

                    }
                );

                priceSection.appendChild(priceText);
                priceSection.appendChild(removeButton);

                listItem.appendChild(productInfo);
                listItem.appendChild(priceSection);

                cartItems.appendChild(listItem);

            });

        }

        // Update cart counter badge
        cartCount.textContent = totalQuantity;

        // Update total price
        cartTotal.textContent =
            "RM " + totalPrice.toFixed(2);

        // Disable clear button when cart is empty
        clearCartButton.disabled = cart.length === 0;

    }


    // 5. Remove an item from the cart
    function removeItem(index) {

        if (cart[index].quantity > 1) {

            cart[index].quantity--;

        } else {

            cart.splice(index, 1);

        }

        updateCart();

    }


    // 6. Clear shopping cart
    clearCartButton.addEventListener("click", function () {

        cart = [];

        updateCart();

        toastMessage.textContent =
            "Shopping cart has been cleared.";

        cartToast.show();

    });


    // 7. Contact form validation
    const contactForm =
        document.getElementById("contactForm");

    const contactSuccess =
        document.getElementById("contactSuccess");

    const nameInput =
        document.getElementById("name");

    const messageInput =
        document.getElementById("message");


    // Validate text fields against empty spaces
    function validateTextFields() {

        nameInput.setCustomValidity(
            nameInput.value.trim() === ""
                ? "Please enter your name."
                : ""
        );

        messageInput.setCustomValidity(
            messageInput.value.trim() === ""
                ? "Please enter your message."
                : ""
        );

    }

    nameInput.addEventListener("input", validateTextFields);

    messageInput.addEventListener(
        "input",
        validateTextFields
    );


    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();
        event.stopPropagation();

        contactSuccess.classList.add("d-none");

        validateTextFields();

        if (!contactForm.checkValidity()) {

            contactForm.classList.add("was-validated");

        } else {

            // Display success message
            contactSuccess.classList.remove("d-none");

            // Reset form
            contactForm.reset();

            nameInput.setCustomValidity("");
            messageInput.setCustomValidity("");

            contactForm.classList.remove("was-validated");

        }

    });


    // 8. Close mobile navigation after clicking a link
    const menu = document.getElementById("menu");

    const navLinks =
        document.querySelectorAll(".navbar .nav-link");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (menu.classList.contains("show")) {

                const mobileMenu =
                    bootstrap.Collapse.getOrCreateInstance(
                        menu,
                        { toggle: false }
                    );

                mobileMenu.hide();

            }

            // Remove previous active class
            navLinks.forEach(function (navLink) {

                navLink.classList.remove("active");

            });

            // Highlight selected link
            this.classList.add("active");

        });

    });


    // 9. Highlight current section while scrolling
    const sections =
        document.querySelectorAll(
            "header[id], main section[id]"
        );

    function updateActiveLink() {

        let currentSection = "home";

        sections.forEach(function (section) {

            if (window.scrollY >= section.offsetTop - 120) {

                currentSection = section.id;

            }

        });

        navLinks.forEach(function (link) {

            link.classList.remove("active");

            if (
                link.getAttribute("href") ===
                "#" + currentSection
            ) {

                link.classList.add("active");

            }

        });

    }

    window.addEventListener("scroll", updateActiveLink);

    // Initialize page
    updateCart();
    updateActiveLink();

});
