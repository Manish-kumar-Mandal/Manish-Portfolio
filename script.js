const header = document.querySelector("header");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");
const resumeLinks = document.querySelectorAll(".resume-btn");
const mobileSectionQuery = window.matchMedia("(max-width: 652px)");
let aosInitialized = false;
const mobileSections = new Map([
    ["home", [document.querySelector("#home"), document.querySelector(".stats")]],
    ["about", [document.querySelector("#about")]],
    ["skills", [document.querySelector("#skills")]],
    ["projects", [document.querySelector("#projects")]],
    ["experience", [document.querySelector("#experience")]],
    ["certificates", [document.querySelector("#certificates")]],
    ["contact", [document.querySelector("#contact"), document.querySelector(".site-footer")]]
]);
const mobileSectionElements = [...mobileSections.values()].flat();

const getMobileSectionFromHash = () => {
    const section = window.location.hash.slice(1);
    return mobileSections.has(section) ? section : "home";
};

const showMobileSection = (section) => {
    const visibleElements = new Set(mobileSections.get(section));
    mobileSectionElements.forEach((element) => {
        element.hidden = !visibleElements.has(element);
    });
    document.body.dataset.mobileSection = section;

    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    document.documentElement.style.removeProperty("scroll-behavior");

    if (aosInitialized && typeof AOS !== "undefined") {
        AOS.refreshHard();
    }
};

const showAllSections = () => {
    mobileSectionElements.forEach((element) => {
        element.hidden = false;
    });
    delete document.body.dataset.mobileSection;

    if (aosInitialized && typeof AOS !== "undefined") {
        AOS.refreshHard();
    }
};

if (mobileSectionQuery.matches) {
    showMobileSection(getMobileSectionFromHash());
}

mobileSectionQuery.addEventListener("change", (event) => {
    if (event.matches) {
        showMobileSection(getMobileSectionFromHash());
    } else {
        showAllSections();
    }
});

window.addEventListener("popstate", () => {
    if (mobileSectionQuery.matches) {
        showMobileSection(getMobileSectionFromHash());
    }
});

resumeLinks.forEach((resumeLink) => {
    resumeLink.addEventListener("click", (event) => {
        if (!window.confirm("Would you like to download my resume?")) {
            event.preventDefault();
        }
    });
});

if (header && menuToggle && mainNav) {
    const closeMenu = () => {
        header.classList.remove("menu-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    };

    menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        header.classList.toggle("menu-open", !isOpen);
        menuToggle.setAttribute("aria-expanded", String(!isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    });

    mainNav.addEventListener("click", (event) => {
        if (event.target instanceof Element && event.target.closest("a")) {
            closeMenu();
        }
    });

    document.addEventListener("click", (event) => {
        if (event.target instanceof Node && !header.contains(event.target)) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
            closeMenu();
            menuToggle.focus();
        }
    });

    window.matchMedia("(min-width: 1301px)").addEventListener("change", closeMenu);
}

document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element) || !mobileSectionQuery.matches) {
        return;
    }

    const link = event.target.closest('a[href^="#"]');
    const section = link && link.hash.slice(1);
    if (!link || !mobileSections.has(section)) {
        return;
    }

    event.preventDefault();
    if (window.location.hash !== link.hash) {
        window.history.pushState(null, "", link.hash);
    }
    showMobileSection(section);
});

const staggeredRevealItems = document.querySelectorAll(
    ".box, .info-card, .about-card, .drive-card, .journey-card, .timeline-item, .stat-box, .about-quote, " +
    ".project-card, .contact-card, .experience-heading, .internship-card, .award-highlight, .award-photo-card, " +
    ".certificates-heading, .certificate-category-heading"
);

staggeredRevealItems.forEach((item, index) => {
    if (!item.hasAttribute("data-aos")) {
        item.setAttribute("data-aos", "fade-up");
    }

    if (!item.hasAttribute("data-aos-delay")) {
        item.setAttribute("data-aos-delay", String((index % 5) * 50));
    }
});

document.querySelectorAll(".skills-grid .skill-card").forEach((card, index) => {
    if (!card.hasAttribute("data-aos")) {
        card.setAttribute("data-aos", "fade-up");
    }

    card.setAttribute("data-aos-delay", String((index % 5) * 50));
    card.setAttribute("data-aos-duration", "400");
    card.setAttribute("data-aos-offset", "100");
});

document.querySelectorAll(".certificate-grid").forEach((grid) => {
    grid.querySelectorAll(".certificate-card").forEach((card, index) => {
        card.setAttribute("data-aos", "fade-up");
        card.setAttribute("data-aos-delay", String((index % 3) * 50));
    });
});

if (typeof AOS !== "undefined") {
    AOS.init({
        duration: 500,
        once: false,
        offset: 50,
        easing: "ease-out-cubic"
    });
    aosInitialized = true;
    AOS.refreshHard();
}
