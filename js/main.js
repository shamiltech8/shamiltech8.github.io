
"use strict";

/* ========================================
   MUHAMMED SHAMIL — MAIN APPLICATION
   ======================================== */

document.addEventListener("DOMContentLoaded", () => {

    const sections = [
        ...document.querySelectorAll("main > section")
    ];

    const navLinks = document.querySelectorAll(
        ".nav-link"
    );

    const sectionDots = document.querySelectorAll(
        ".section-dot"
    );

    const menuToggle = document.getElementById(
        "menu-toggle"
    );

    const mainNav = document.getElementById(
        "main-nav"
    );

    const header = document.getElementById(
        "site-header"
    );


    /* ========================================
       ACTIVE SECTION HIGHLIGHTING
       ======================================== */

    let activeSection = "";

    function updateActiveSection(sectionId) {

        if (activeSection === sectionId) {
            return;
        }

        activeSection = sectionId;

        const navigationItems = [
            ...navLinks,
            ...sectionDots
        ];

        navigationItems.forEach(item => {

            const isActive =
                item.getAttribute("href") ===
                `#${sectionId}`;

            item.classList.toggle(
                "active",
                isActive
            );

            if (isActive) {

                item.setAttribute(
                    "aria-current",
                    "location"
                );

            } else {

                item.removeAttribute(
                    "aria-current"
                );

            }

        });

        console.log(
            `Active section: ${sectionId}`
        );

    }


    /* ========================================
       AUTOMATIC SECTION DETECTION
       ======================================== */

    function detectActiveSection() {

        const referencePoint =
            window.innerHeight * 0.45;

        let currentSection = sections[0];

        sections.forEach(section => {

            const rect =
                section.getBoundingClientRect();

            if (rect.top <= referencePoint) {

                currentSection = section;

            }

        });

        // Ensure the final section becomes active
        // when the visitor reaches the page bottom.

        const atPageBottom =
            window.scrollY + window.innerHeight >=
            document.documentElement.scrollHeight - 5;

        if (atPageBottom) {

            currentSection =
                sections[sections.length - 1];

        }

        if (currentSection) {

            updateActiveSection(
                currentSection.id
            );

        }

    }


    let scrollScheduled = false;

    function scheduleSectionDetection() {

        if (scrollScheduled) {
            return;
        }

        scrollScheduled = true;

        window.requestAnimationFrame(() => {

            detectActiveSection();

            scrollScheduled = false;

        });

    }


    const sectionObserver =
        new IntersectionObserver(
            scheduleSectionDetection,
            {
                root: null,
                threshold: [0, 0.25, 0.5, 0.75, 1]
            }
        );

    sections.forEach(section => {

        sectionObserver.observe(section);

    });

    window.addEventListener(
        "scroll",
        scheduleSectionDetection,
        { passive: true }
    );


    /* ========================================
       MOBILE NAVIGATION MENU
       ======================================== */

    function setMenuState(isOpen) {

        mainNav.classList.toggle(
            "is-open",
            isOpen
        );

        menuToggle.classList.toggle(
            "is-open",
            isOpen
        );

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen
                ? "Close navigation menu"
                : "Open navigation menu"
        );

    }


    menuToggle.addEventListener("click", () => {

        const isOpen =
            menuToggle.getAttribute(
                "aria-expanded"
            ) === "true";

        setMenuState(!isOpen);

    });


    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            const wasOpen =
                mainNav.classList.contains("is-open");

            setMenuState(false);

            if (wasOpen) {

                const target =
                    document.querySelector(
                        link.getAttribute("href")
                    );

                if (target) {

                    target.setAttribute("tabindex", "-1");

                    target.focus({
                        preventScroll: true
                    });

                }

            }

        });

    });


    /* Close menu when clicking outside */

    document.addEventListener("click", event => {

        if (!header.contains(event.target)) {

            setMenuState(false);

        }

    });


    /* Close menu using Escape */

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            mainNav.classList.contains("is-open")
        ) {

            setMenuState(false);

            menuToggle.focus();

        }

    });


    /* Reset mobile menu on desktop resize */

    window.addEventListener("resize", () => {

        if (window.innerWidth > 900) {

            setMenuState(false);

        }

        scheduleSectionDetection();

    });


    /* ========================================
       INITIALIZATION
       ======================================== */

    detectActiveSection();

    console.log(
        "Muhammed Shamil portfolio initialized."
    );

    console.log(
        `Portfolio sections detected: ${sections.length}`
    );

    console.log(
        `Navigation links detected: ${navLinks.length}`
    );

    console.log(
        `Section dots detected: ${sectionDots.length}`
    );

    if (
        sections.length === 7 &&
        navLinks.length === 7 &&
        sectionDots.length === 7
    ) {

        console.log(
            "Navigation system verification: PASSED"
        );

    } else {

        console.warn(
            "Navigation system verification: FAILED"
        );

    }

});

/* ========================================
   HOME SECTION INTERACTIONS
   ======================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* Initialize Lucide icons */

    if (window.lucide) {

        window.lucide.createIcons();

        console.log(
            "Lucide icons initialized."
        );

    } else {

        console.warn(
            "Lucide icon library unavailable."
        );

    }


    /* CV download dropdown */

    const cvDropdown =
        document.getElementById("cv-dropdown");

    const cvToggle =
        document.getElementById("cv-toggle");

    const cvOptions =
        document.getElementById("cv-options");

    if (!cvDropdown || !cvToggle || !cvOptions) {
        return;
    }


    function setCvMenuState(isOpen) {

        cvOptions.hidden = !isOpen;

        cvToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    }


    cvToggle.addEventListener("click", () => {

        const isOpen =
            cvToggle.getAttribute("aria-expanded")
            === "true";

        setCvMenuState(!isOpen);

    });


    /* Close dropdown after CV selection */

    cvOptions.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            setCvMenuState(false);

            cvToggle.focus();

        });

    });


    /* Close when clicking outside */

    document.addEventListener("click", event => {

        if (!cvDropdown.contains(event.target)) {

            setCvMenuState(false);

        }

    });


    /* Keyboard accessibility */

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            !cvOptions.hidden
        ) {

            setCvMenuState(false);

            cvToggle.focus();

        }

    });


    /* Home section verification */

    const portrait =
        document.querySelector(".hero-portrait");

    const socialLinks =
        document.querySelectorAll(".hero-socials a");

    const cvLinks =
        cvOptions.querySelectorAll("a");

    console.log(
        `Social links detected: ${socialLinks.length}`
    );

    console.log(
        `CV options detected: ${cvLinks.length}`
    );

    if (
        portrait &&
        socialLinks.length === 3 &&
        cvLinks.length === 3
    ) {

        console.log(
            "Home section structure verification: PASSED"
        );

    } else {

        console.warn(
            "Home section structure verification: FAILED"
        );

    }

});

// ========================================
// CONTACT SECTION FUNCTIONALITY
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    const copyButton = document.getElementById("copy-email");

    const emailLink = document.getElementById("contact-email");

    const feedback = document.getElementById("contact-feedback");

    const footerYear = document.getElementById("footer-year");

    let feedbackTimer;


    if (footerYear) {

        footerYear.textContent = new Date().getFullYear();

    }


    if (copyButton && emailLink && feedback) {

        copyButton.addEventListener("click", async () => {

            const email = emailLink.textContent.trim();

            clearTimeout(feedbackTimer);

            try {

                await navigator.clipboard.writeText(email);

                feedback.textContent =
                    "Email copied to clipboard.";

                copyButton.innerHTML =
                    '<i data-lucide="check"></i>';

                copyButton.setAttribute(
                    "aria-label",
                    "Email address copied"
                );

            } catch (error) {

                feedback.textContent =
                    "Unable to copy. Please select the email manually.";

                console.warn("Email copy failed:", error);

            }

            if (window.lucide) {

                window.lucide.createIcons();

            }

            feedbackTimer = setTimeout(() => {

                feedback.textContent = "";

                copyButton.innerHTML =
                    '<i data-lucide="copy"></i>';

                copyButton.setAttribute(
                    "aria-label",
                    "Copy email address"
                );

                if (window.lucide) {

                    window.lucide.createIcons();

                }

            }, 2500);

        });

    }


    console.log("Contact section initialized successfully.");

    console.log("Footer year initialized successfully.");

});

// ========================================
// GLOBAL SCROLL REVEAL ANIMATIONS
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (
        reducedMotion.matches ||
        !("IntersectionObserver" in window)
    ) {
        console.log("Scroll reveal animations disabled.");
        return;
    }


    const revealGroups = [

        "#home .hero-content",
        "#home .hero-visual",

        "#about .about-content",
        "#about .focus-card",

        "#skills .skill-card",

        "#projects .projects-intro",
        "#projects .carousel-controls",

        "#experience .experience-item",

        "#education .degree-card",
        "#education .learning-card",
        "#education .credential-card",

        "#contact .contact-content",
        "#contact .contact-card"

    ];


    const revealObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.remove(
                        "reveal-pending"
                    );

                    entry.target.classList.add(
                        "reveal-visible"
                    );

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.08,
            rootMargin: "0px 0px 0px 0px"
        }

    );


    let revealCount = 0;


    revealGroups.forEach((selector) => {

        const elements = document.querySelectorAll(selector);

        elements.forEach((element, index) => {

            const delay = Math.min(index * 65, 260);

            element.style.setProperty(
                "--reveal-delay",
                `${delay}ms`
            );

            element.classList.add(
                "reveal-element",
                "reveal-pending"
            );

            revealObserver.observe(element);

            revealCount++;

        });

    });


    document.addEventListener("focusin", (event) => {

        const element = event.target.closest(".reveal-pending");

        if (element) {

            element.classList.remove("reveal-pending");

            element.classList.add("reveal-visible");

            revealObserver.unobserve(element);

        }

    });


    reducedMotion.addEventListener("change", (event) => {

        if (event.matches) {

            revealObserver.disconnect();

            document.querySelectorAll(".reveal-pending")
                .forEach((element) => {

                    element.classList.remove("reveal-pending");

                    element.classList.add("reveal-visible");

                });

        }

    });


    console.log(`Reveal elements registered: ${revealCount}`);

    console.log("Scroll reveal animations initialized successfully.");

});
