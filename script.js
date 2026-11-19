console.log("JavaScript file is connected!");
// Welcome message
alert("Welcome to my portfolio! Explore my projects.");

// Wait until the page is loaded
document.addEventListener("DOMContentLoaded", function () {

    const themeButton = document.getElementById("theme-toggle");

    themeButton.addEventListener("click", function () {

        alert("Button clicked!");

        document.body.classList.toggle("light-mode");

        if (document.body.classList.contains("light-mode")) {
            themeButton.textContent = "🌙 Dark Mode";
        } else {
            themeButton.textContent = "☀️ Light Mode";
        }

    
    });

    // Back to Top Button
    const backToTopButton = document.getElementById("back-to-top");

    backToTopButton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    // Contact Form Validation
    const contactForm = document.getElementById("contact-form");

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const formStatus = document.getElementById("form-status");

        if (name === "" || email === "" || message === "") {
            formStatus.textContent = "Please fill in all fields.";
            formStatus.style.color = "red";
        } else {
            formStatus.textContent = "Your form has been validated successfully!";
            formStatus.style.color = "lightgreen";
            contactForm.reset();
        }

    });


    // Scroll Reveal Animation
    const revealElements = document.querySelectorAll(".section");

    function revealOnScroll() {

        revealElements.forEach(function (element) {

            const windowHeight = window.innerHeight;
            const elementTop = element.getBoundingClientRect().top;

            if (elementTop < windowHeight - 100) {
                element.classList.add("reveal", "active");
            }

        });

    }

    window.addEventListener("scroll", revealOnScroll);

    revealOnScroll();

        // Active Navigation Highlight
    const navLinks = document.querySelectorAll(".navbar a");

    window.addEventListener("scroll", function () {

        let currentSection = "";

        document.querySelectorAll("section[id]").forEach(function (section) {

            const sectionTop = section.offsetTop - 150;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
                currentSection = section.getAttribute("id");
            }

        });

        navLinks.forEach(function (link) {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active");
            }

        });

    });

    
    // Mobile Navigation Menu
    const menuToggle = document.getElementById("menu-toggle");
    const navbar = document.querySelector(".navbar");

    menuToggle.addEventListener("click", function () {

        navbar.classList.toggle("show");

        if (navbar.classList.contains("show")) {
            menuToggle.textContent = "✕";
        } else {
            menuToggle.textContent = "☰";
        }

    });

    // Automatically Close Menu After Clicking a Link
    const navItems = document.querySelectorAll(".navbar a");

    navItems.forEach(function (link) {

        link.addEventListener("click", function () {

            navbar.classList.remove("show");
            menuToggle.textContent = "☰";

        });

    });

});
