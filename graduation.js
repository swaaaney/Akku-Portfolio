
"use strict";

(() => {

    const video = document.getElementById("graduation-video");
    const playButton = document.getElementById("graduation-play");
    const status = document.getElementById("graduation-status");
    const frame = document.querySelector(".golden-film-frame");
    const dust = document.querySelector(".golden-dust");

    if (!video || !playButton || !frame || !dust) return;

    // Create floating golden particles.

    for (let i = 0; i < 35; i++) {

        const particle = document.createElement("span");

        particle.className = "golden-particle";

        const size = Math.random() * 3 + 1;

        particle.style.width = size + "px";
        particle.style.height = size + "px";

        particle.style.left = Math.random() * 100 + "%";

        particle.style.animationDuration =
            Math.random() * 8 + 7 + "s";

        particle.style.animationDelay =
            Math.random() * -12 + "s";

        dust.appendChild(particle);

    }

    // Pause the music when the graduation video plays.

    function pauseMusic() {

        document.querySelectorAll("audio").forEach(audio => {
            audio.pause();
        });

    }

    // Start the memory.

    playButton.addEventListener("click", async () => {

        try {

            await video.play();

            status.textContent = "";

        } catch (error) {

            status.textContent =
                "The video could not be played. Please check the video file.";

        }

    });

    video.addEventListener("play", () => {

        pauseMusic();

        playButton.hidden = true;

        frame.classList.add("is-playing");

    });

    video.addEventListener("pause", () => {

        frame.classList.remove("is-playing");

    });

    video.addEventListener("ended", () => {

        frame.classList.remove("is-playing");

        playButton.hidden = false;

    });

    video.addEventListener("error", () => {

        status.textContent =
            "Unable to load the graduation video.";

    });

    // Pause the video if the visitor starts playing music.

    document.addEventListener("play", event => {

        if (event.target instanceof HTMLAudioElement) {
            video.pause();
        }

    }, true);

})();

