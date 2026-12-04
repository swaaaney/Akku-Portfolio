
"use strict";

(() => {

    const links = Array.from(
        document.querySelectorAll(
            '.navigation a[href^="#"]'
        )
    );

    const destinations = links.map(link => ({
        link,
        section: document.getElementById(
            link.getAttribute("href").slice(1)
        )
    })).filter(item => item.section);

    function updateNavigation() {

        const header = document.querySelector(".site-header");

        const offset = (header?.offsetHeight || 100) + 60;

        let current = null;

        destinations.forEach(item => {

            const rect = item.section.getBoundingClientRect();

            if (rect.top <= offset && rect.bottom > offset) {

                if (
                    !current ||
                    rect.top >= current.section
                        .getBoundingClientRect().top
                ) {
                    current = item;
                }

            }

        });

        links.forEach(link => {

            const active = current?.link === link;

            link.classList.toggle(
                "active-chapter",
                active
            );

            if (active) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }

        });

    }

    let scheduled = false;

    window.addEventListener("scroll", () => {

        if (scheduled) return;

        scheduled = true;

        requestAnimationFrame(() => {

            updateNavigation();

            scheduled = false;

        });

    }, { passive: true });

    window.addEventListener("resize", updateNavigation);

    updateNavigation();

})();

