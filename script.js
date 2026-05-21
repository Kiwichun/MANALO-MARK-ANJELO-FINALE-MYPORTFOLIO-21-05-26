document.addEventListener("DOMContentLoaded", () => {

    // ================= LOAD HTML FILES =================

    Promise.all([
        fetch("nav.html").then(res => res.text()),
        fetch("body.html").then(res => res.text())
    ])

    .then(([navHTML, bodyHTML]) => {

        document.getElementById("nav").innerHTML = navHTML;
        document.getElementById("body").innerHTML = bodyHTML;

        initializeWebsite();

    })

    .catch(error => console.error("Error loading HTML files:", error));

});


// ================= INITIALIZE WEBSITE =================

function initializeWebsite() {

    // ================= ACTIVE NAVIGATION (SCROLL SPY) =================

    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll("nav ul li a");

    function setActiveNav() {

        let current = "";

        sections.forEach((section) => {

            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (window.scrollY >= sectionTop - sectionHeight / 3) {
                current = section.id;
            }

        });

        navLinks.forEach((link) => {

            link.classList.remove("active");

            const href = link.getAttribute("href");

            if (href === `#${current}`) {
                link.classList.add("active");
            }

        });
    }

    window.addEventListener("scroll", setActiveNav, { passive: true });

    // ================= SCROLL ANIMATION =================

    const cards = document.querySelectorAll(
        ".project-card, .skill-card, .testimonial-card, .update-card, .mini-card"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            (entries) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("show");
                        observer.unobserve(entry.target);
                    }

                });

            },

            { threshold: 0.2 }

        );

        cards.forEach((card) => observer.observe(card));
    }

    // ================= SEARCH SYSTEM =================

    const searchInput = document.getElementById("searchInput");

    if (searchInput) {
        searchInput.addEventListener("input", searchSite);
    }

    function searchSite() {

        let filter = searchInput.value.toLowerCase().trim();

        // Scroll to matching section
        const sections = document.querySelectorAll("section");

        let matchedSection = null;

        sections.forEach((section) => {

            const title = section.querySelector("h1, h2");

            if (
                title &&
                title.innerText.toLowerCase().includes(filter)
            ) {
                matchedSection = section;
            }

        });

        if (matchedSection && filter !== "") {

            matchedSection.scrollIntoView({
                behavior: "smooth"
            });

        }

        // Filter cards
        let items = document.querySelectorAll(
            ".update-card, .project-card, .skill-card, .testimonial-card, .mini-card"
        );

        items.forEach((item) => {

            let text = item.innerText.toLowerCase();

            if (filter === "" || text.includes(filter)) {

                item.style.display = "";
                item.classList.add("show");

            } else {

                item.style.display = "none";

            }

        });
    }

    // ================= CONTACT FORM =================

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function(e) {

            e.preventDefault(); // stops page reload

            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const message = this.querySelector('textarea').value;

            if (!name || !email || !message) {
                alert("Please fill in all fields.");
                return;
            }

            alert("Message sent successfully!");

            this.reset();

        });

    }

    // ================= FORCE ACTIVE NAV ON LOAD =================

    window.addEventListener("load", setActiveNav);

}


// ================= SMOOTH SCROLL FUNCTION =================

function scrollToSection(id) {

    const section = document.getElementById(id);

    if (section) {

        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

}


// ================= STOP SCROLL RESET ON REFRESH =================

if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
}