"use strict";

(() => {
    const root = document.documentElement;
    const toggle = document.getElementById("theme-toggle");
    const stars = document.querySelector(".night-stars");
    const title = document.querySelector('[data-i18n="heroTitle2"]');
    const caption = document.querySelector(".art-caption");
    const themeColor = document.querySelector('meta[name="theme-color"]');

    if (!toggle) return;

    const titles = {
        en: {
            day: "Becoming.",
            night: "Dreaming."
        },
        ru: {
            day: "становления.",
            night: "мечтать."
        },
        kk: {
            day: "қалыптасу.",
            night: "армандау."
        }
    };

    function createStars() {
        if (!stars || stars.children.length) return;

        const fragment = document.createDocumentFragment();

        for (let i = 0; i < 85; i++) {
            const star = document.createElement("span");

            star.className = "night-star";

            const size = Math.random() * 2.5 + 1;

            star.style.width = size + "px";
            star.style.height = size + "px";
            star.style.left = Math.random() * 100 + "%";
            star.style.top = Math.random() * 80 + "%";

            star.style.setProperty(
                "--duration",
                (Math.random() * 3 + 2) + "s"
            );

            star.style.setProperty(
                "--delay",
                (Math.random() * -5) + "s"
            );

            fragment.appendChild(star);
        }

        stars.appendChild(fragment);
    }



    function updateTitle() {

        if (window.portfolioI18n) {
            window.portfolioI18n.updateHero();
        }

    }

    function setTheme(theme) {
        const isNight = theme === "night";

        root.dataset.theme = isNight ? "night" : "day";

        toggle.setAttribute(
            "aria-pressed",
            String(isNight)
        );

        toggle.setAttribute(
            "aria-label",
            isNight
                ? "Switch to day mode"
                : "Switch to night mode"
        );

        if (themeColor) {
            themeColor.content = isNight
                ? "#141d2d"
                : "#e8dfcd";
        }

        if (isNight) createStars();

        updateTitle();

        try {
            localStorage.setItem(
                "akku-theme",
                root.dataset.theme
            );
        } catch (error) {
            // Theme still works if storage is unavailable.
        }
    }

    toggle.addEventListener("click", () => {
        setTheme(
            root.dataset.theme === "night"
                ? "day"
                : "night"
        );
    });

    document.querySelectorAll("[data-lang]").forEach(button => {
        button.addEventListener("click", () => {
            requestAnimationFrame(updateTitle);
        });
    });

    let savedTheme = "day";

    try {
        savedTheme =
            localStorage.getItem("akku-theme") || "day";
    } catch (error) {
        // Use day mode by default.
    }

    setTheme(savedTheme);
})();
