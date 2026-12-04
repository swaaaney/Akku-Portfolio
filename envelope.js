
"use strict";

(() => {

    const scene = document.getElementById("envelope-scene");
    const seal = document.getElementById("wax-seal");
    const paper = document.getElementById("future-letter-paper");
    const fold = document.getElementById("fold-letter");

    if (!scene || !seal || !paper || !fold) return;

    let openingTimer;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    function openLetter() {

        clearTimeout(openingTimer);

        scene.classList.add("is-open");

        seal.setAttribute("aria-expanded", "true");
        seal.disabled = true;

        openingTimer = setTimeout(() => {

            paper.hidden = false;

            paper.setAttribute("tabindex", "-1");
            paper.focus({ preventScroll: true });

            paper.scrollIntoView({
                behavior: reducedMotion.matches
                    ? "instant"
                    : "smooth",
                block: "nearest"
            });

        }, reducedMotion.matches ? 0 : 700);

    }

    function closeLetter() {

        clearTimeout(openingTimer);

        paper.hidden = true;

        scene.classList.remove("is-open");

        seal.disabled = false;

        seal.setAttribute("aria-expanded", "false");

        seal.focus({ preventScroll: true });

        scene.scrollIntoView({
            behavior: reducedMotion.matches
                ? "instant"
                : "smooth",
            block: "center"
        });

    }

    seal.addEventListener("click", openLetter);

    fold.addEventListener("click", closeLetter);

})();

