
"use strict";

(() => {

    const collections = {

        ponti: [
            "first.webp",
            "second.webp",
            "third.webp",
            "fourth.webp",
            "fifth.webp",
            "sixth.webp"
        ],

        movie: [
            "movie-picker.webp"
        ],

        eco: Array.from(
            { length: 8 },
            (_, i) => `qayta-onde-${i + 1}.webp`
        )

    };

    const imagePath = "assets/images/";

    const galleries = document.querySelectorAll(
        ".exhibition-gallery"
    );

    // Create one shared fullscreen preview.

    const lightbox = document.createElement("dialog");

    lightbox.className = "exhibition-lightbox";

    lightbox.setAttribute(
        "aria-labelledby",
        "exhibition-preview-title"
    );

    lightbox.innerHTML = `
        <div class="lightbox-header">

            <span class="lightbox-title"
                  id="exhibition-preview-title"></span>

            <button type="button"
                    class="lightbox-close"
                    aria-label="Close screenshot">
                ×
            </button>

        </div>

        <img class="lightbox-image" alt="">

        <div class="lightbox-navigation">

            <button type="button"
                    class="lightbox-prev"
                    aria-label="Previous screenshot">
                ‹ Previous
            </button>

            <span class="lightbox-counter"></span>

            <button type="button"
                    class="lightbox-next"
                    aria-label="Next screenshot">
                Next ›
            </button>

        </div>
    `;

    document.body.appendChild(lightbox);

    const previewImage =
        lightbox.querySelector(".lightbox-image");

    const previewTitle =
        lightbox.querySelector(".lightbox-title");

    const previewCounter =
        lightbox.querySelector(".lightbox-counter");

    const previewNavigation =
        lightbox.querySelector(".lightbox-navigation");

    let activeGallery = null;
    let previousFocus = null;

    function formatNumber(number) {
        return String(number).padStart(2, "0");
    }

    function updatePreview() {

        if (!activeGallery) return;

        const { images, index, title } = activeGallery;

        previewImage.src = imagePath + images[index];

        previewImage.alt =
            `${title} screenshot ${index + 1}`;

        previewTitle.textContent = title;

        previewCounter.textContent =
            `${index + 1} / ${images.length}`;

        previewNavigation.hidden = images.length <= 1;

    }

    function openPreview(gallery) {

        previousFocus = document.activeElement;

        activeGallery = gallery;

        updatePreview();

        lightbox.showModal();

        lightbox.querySelector(".lightbox-close").focus();

    }

    function movePreview(direction) {

        if (!activeGallery) return;

        activeGallery.move(direction);

        updatePreview();

    }

    lightbox.querySelector(".lightbox-close")
        .addEventListener("click", () => {
            lightbox.close();
        });

    lightbox.querySelector(".lightbox-prev")
        .addEventListener("click", () => {
            movePreview(-1);
        });

    lightbox.querySelector(".lightbox-next")
        .addEventListener("click", () => {
            movePreview(1);
        });

    lightbox.addEventListener("click", event => {

        if (event.target === lightbox) {

            const rect = lightbox.getBoundingClientRect();

            if (
                event.clientX < rect.left ||
                event.clientX > rect.right ||
                event.clientY < rect.top ||
                event.clientY > rect.bottom
            ) {
                lightbox.close();
            }

        }

    });

    lightbox.addEventListener("close", () => {

        activeGallery = null;

        if (previousFocus instanceof HTMLElement) {
            previousFocus.focus({ preventScroll: true });
        }

    });

    lightbox.addEventListener("keydown", event => {

        if (event.key === "ArrowLeft") {

            event.preventDefault();

            movePreview(-1);

        }

        if (event.key === "ArrowRight") {

            event.preventDefault();

            movePreview(1);

        }

    });

    // Initialize each project gallery.

    galleries.forEach(element => {

        const images = collections[element.dataset.gallery];

        if (!images || !images.length) return;

        const image = element.querySelector(".gallery-image");

        const counter =
            element.querySelector(".gallery-counter");

        const thumbnails =
            element.querySelector(".gallery-thumbnails");

        const screen =
            element.querySelector(".exhibition-screen");

        const gallery = {

            images,

            index: 0,

            title: element.dataset.title,

            move(direction) {

                showImage(this.index + direction);

            }

        };

        const thumbnailButtons = [];

        function showImage(index) {

            gallery.index =
                (index + images.length) % images.length;

            image.src =
                imagePath + images[gallery.index];

            image.alt =
                `${gallery.title} screenshot ${gallery.index + 1}`;

            image.classList.remove("image-changing");

            void image.offsetWidth;

            image.classList.add("image-changing");

            if (counter) {

                counter.textContent =
                    `${formatNumber(gallery.index + 1)} / ` +
                    `${formatNumber(images.length)}`;

            }

            thumbnailButtons.forEach((button, i) => {

                button.setAttribute(
                    "aria-pressed",
                    String(i === gallery.index)
                );

            });

        }

        if (thumbnails) {

            images.forEach((filename, index) => {

                const button = document.createElement("button");

                button.type = "button";

                button.className = "gallery-thumbnail";

                button.setAttribute(
                    "aria-label",
                    `View screenshot ${index + 1}`
                );

                button.setAttribute(
                    "aria-pressed",
                    String(index === 0)
                );

                const thumbnail = document.createElement("img");

                thumbnail.src = imagePath + filename;

                thumbnail.alt = "";

                thumbnail.loading = "lazy";

                button.appendChild(thumbnail);

                button.addEventListener("click", () => {

                    showImage(index);

                });

                thumbnails.appendChild(button);

                thumbnailButtons.push(button);

            });

        }

        element.querySelector(".gallery-prev")
            ?.addEventListener("click", () => {
                gallery.move(-1);
            });

        element.querySelector(".gallery-next")
            ?.addEventListener("click", () => {
                gallery.move(1);
            });

        element.querySelector(".gallery-expand")
            ?.addEventListener("click", () => {
                openPreview(gallery);
            });

        image.addEventListener("click", () => {
            openPreview(gallery);
        });

        // Keyboard navigation.

        element.addEventListener("keydown", event => {

            if (images.length <= 1) return;

            if (event.key === "ArrowLeft") {

                event.preventDefault();

                gallery.move(-1);

            }

            if (event.key === "ArrowRight") {

                event.preventDefault();

                gallery.move(1);

            }

        });

        // Mobile swipe navigation.

        let touchX = 0;
        let touchY = 0;

        screen.addEventListener("touchstart", event => {

            touchX = event.changedTouches[0].screenX;
            touchY = event.changedTouches[0].screenY;

        }, { passive: true });

        screen.addEventListener("touchend", event => {

            if (images.length <= 1) return;

            const deltaX =
                event.changedTouches[0].screenX - touchX;

            const deltaY =
                event.changedTouches[0].screenY - touchY;

            if (
                Math.abs(deltaX) > 50 &&
                Math.abs(deltaX) > Math.abs(deltaY)
            ) {

                gallery.move(deltaX < 0 ? 1 : -1);

            }

        }, { passive: true });

    });

})();

