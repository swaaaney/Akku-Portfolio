"use strict";

const menu = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

menu.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(isOpen));
});

navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menu.setAttribute("aria-expanded", "false");
    });
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        navigation.classList.remove("open");
        menu.setAttribute("aria-expanded", "false");
    }
});

// ==================================
// Interactive travel photo gallery
// ==================================

const photoFiles = [
    "china-team.webp",
    "china-friends.webp",
    "china-kbtu.webp",
    "china-event.webp",
    "china-portrait.webp",
    "china-travel.webp",
    "china-memories.webp"
];

const viewer = document.getElementById("photo-viewer");
const viewerImage = document.getElementById("viewer-image");
const photoCounter = document.getElementById("photo-counter");

let currentPhoto = 0;
let lastPhotoButton = null;

function showPhoto(index) {
    currentPhoto =
        (index + photoFiles.length) % photoFiles.length;

    const filename = photoFiles[currentPhoto];

    viewerImage.src = "assets/images/" + filename;

    const thumbnail = document.querySelector(
        `.album-photo[data-photo="${filename}"] img`
    );

    viewerImage.alt = thumbnail ? thumbnail.alt : "China 2026";

    photoCounter.textContent =
        `${currentPhoto + 1} / ${photoFiles.length}`;
}

document.querySelectorAll("[data-photo]").forEach(button => {
    button.addEventListener("click", () => {
        const index = photoFiles.indexOf(button.dataset.photo);

        if (index === -1) return;

        lastPhotoButton = button;
        showPhoto(index);

        if (!viewer.open) {
            viewer.showModal();
        }
    });
});

document.getElementById("close-viewer")
    .addEventListener("click", () => viewer.close());

document.getElementById("previous-photo")
    .addEventListener("click", () => showPhoto(currentPhoto - 1));

document.getElementById("next-photo")
    .addEventListener("click", () => showPhoto(currentPhoto + 1));

viewer.addEventListener("click", event => {
    if (event.target === viewer) {
        viewer.close();
    }
});

viewer.addEventListener("close", () => {
    if (lastPhotoButton) {
        lastPhotoButton.focus();
    }
});

document.addEventListener("keydown", event => {
    if (!viewer.open) return;

    if (event.key === "ArrowRight") {
        showPhoto(currentPhoto + 1);
    }

    if (event.key === "ArrowLeft") {
        showPhoto(currentPhoto - 1);
    }
});


// Reading progress indicator

const readingProgress = document.createElement("div");

readingProgress.className = "reading-progress";
readingProgress.setAttribute("aria-hidden", "true");

document.body.appendChild(readingProgress);

function updateReadingProgress() {
    const scrollableHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress = scrollableHeight > 0
        ? window.scrollY / scrollableHeight
        : 0;

    readingProgress.style.transform =
        `scaleX(${Math.max(0, Math.min(1, progress))})`;
}

window.addEventListener("scroll", updateReadingProgress, {
    passive: true
});

window.addEventListener("resize", updateReadingProgress);
window.addEventListener("load", updateReadingProgress);

updateReadingProgress();


// Scroll reveal animations

if (
    "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
    const revealElements = document.querySelectorAll(
        ".chapter h2, .timeline article, .project-card, " +
        ".universe-grid article, .album-heading, .letter"
    );

    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.08
    });

    revealElements.forEach(element => {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });
}


// Reset scroll position on page reload

if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
}

const navigationEntry =
    performance.getEntriesByType("navigation")[0];

if (navigationEntry && navigationEntry.type === "reload") {
    history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
    );

    window.addEventListener("load", () => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "instant"
        });
    });
}


// Interactive cinematic posters

const cinematicCards =
    document.querySelectorAll(".cinematic-card");

cinematicCards.forEach(card => {
    card.addEventListener("click", () => {
        const wasActive = card.classList.contains("active");

        cinematicCards.forEach(other => {
            other.classList.remove("active");
            other.setAttribute("aria-pressed", "false");
        });

        if (!wasActive) {
            card.classList.add("active");
            card.setAttribute("aria-pressed", "true");
        }
    });
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        cinematicCards.forEach(card => {
            card.classList.remove("active");
            card.setAttribute("aria-pressed", "false");
        });
    }
});


