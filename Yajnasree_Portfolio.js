
// Select all sections
const sections = document.querySelectorAll(".section");

// Create an observer
const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.15
});

// Observe each section
sections.forEach((section) => {

    section.classList.add("hidden");

    observer.observe(section);

});


// SELECT NAVIGATION LINKS
const navLinks = document.querySelectorAll(".nav-links a");

// SELECT SECTIONS
const pageSections = document.querySelectorAll(
    "main section[id]"
);

// CREATE NAVIGATION OBSERVER
const navObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            navLinks.forEach((link) => {

                link.classList.remove("active");

                if (link.getAttribute("href") === "#" + entry.target.id) {

                    link.classList.add("active");

                }

            });

        }

    });

}, {
    threshold: 0.4
});

// OBSERVE ALL SECTIONS
pageSections.forEach((section) => {

    navObserver.observe(section);

});
