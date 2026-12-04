
"use strict";

(() => {

    const trigger = document.getElementById("inversion-trigger");
    const panel = document.getElementById("inversion-interface");
    const timer = document.getElementById("protocol-timer");
    const exit = document.getElementById("exit-inversion");
    const transition = document.getElementById("inversion-transition");
    const clue = document.getElementById("inversion-clue");

    if (!trigger || !panel || !timer || !exit || !transition || !clue) {
        return;
    }

    // Move the interface outside the cinema section
    // so that its colours are not affected by inversion.

    document.body.append(panel, transition);

    const duration = 15000;

    let active = false;
    let clickCount = 0;
    let clickReset;
    let countdown;
    let transitionTimeout;
    let typedCode = "";
    let deadline = 0;
    let previousFocus = null;

    const originalClue =
        "Some things are better understood backwards.";

    function playTransition() {

        clearTimeout(transitionTimeout);

        transition.classList.remove("is-transitioning");

        void transition.offsetWidth;

        transition.classList.add("is-transitioning");

        transitionTimeout = setTimeout(() => {

            transition.classList.remove("is-transitioning");

        }, 900);

    }

    function updateTimer() {

        const seconds = Math.max(
            0,
            Math.ceil((deadline - Date.now()) / 1000)
        );

        timer.textContent =
            "00:" + String(seconds).padStart(2, "0");

        if (seconds === 0) {
            stopInversion();
        }

    }

    function startInversion() {

        if (active) return;

        active = true;

        previousFocus = document.activeElement;

        clickCount = 0;

        clearTimeout(clickReset);

        clue.textContent = "You found the hidden protocol.";

        playTransition();

        document.body.classList.add("inversion-active");

        panel.hidden = false;

        exit.focus({ preventScroll: true });

        deadline = Date.now() + duration;

        updateTimer();

        countdown = setInterval(updateTimer, 100);

    }

    function stopInversion() {

        if (!active) return;

        active = false;

        clearInterval(countdown);

        playTransition();

        document.body.classList.remove("inversion-active");

        panel.hidden = true;

        timer.textContent = "00:15";

        clue.textContent = "Temporal balance restored.";

        if (previousFocus instanceof HTMLElement) {
            previousFocus.focus({ preventScroll: true });
        }

    }

    // Hidden trigger: three clicks within five seconds.

    trigger.addEventListener("click", () => {

        if (active) return;

        clickCount++;

        clearTimeout(clickReset);

        if (clickCount === 1) {
            clue.textContent = "Signal detected.";
        }

        if (clickCount === 2) {
            clue.textContent = "Temporal anomaly approaching.";
        }

        if (clickCount >= 3) {

            startInversion();

            return;

        }

        clickReset = setTimeout(() => {

            clickCount = 0;

            clue.textContent = originalClue;

        }, 5000);

    });

    // Alternative secret keyboard code: TENET.

    document.addEventListener("keydown", event => {

        if (event.key === "Escape" && active) {

            stopInversion();

            return;

        }

        if (
            event.ctrlKey ||
            event.metaKey ||
            event.altKey ||
            event.repeat
        ) return;

        if (
            event.target instanceof HTMLElement &&
            event.target.closest(
                "input, textarea, select, [contenteditable]"
            )
        ) return;

        if (!/^[a-z]$/i.test(event.key)) return;

        typedCode = (
            typedCode + event.key.toUpperCase()
        ).slice(-5);

        if (typedCode === "TENET") {

            typedCode = "";

            startInversion();

        }

    });

    exit.addEventListener("click", stopInversion);

    document.addEventListener("visibilitychange", () => {

        if (active) updateTimer();

    });

})();

