
"use strict";

(() => {

    const artworks = document.querySelectorAll(
        ".artwork-image-button"
    );

    if (!artworks.length) return;

    const imagePath = "assets/images/";

    // Create the shared artwork preview.

    const lightbox = document.createElement("dialog");

    lightbox.className = "artwork-lightbox";

    lightbox.setAttribute(
        "aria-labelledby",
        "artwork-preview-title"
    );

    lightbox.innerHTML = `
        <div class="artwork-lightbox-header">

            <span class="artwork-lightbox-title"
                  id="artwork-preview-title"></span>

            <button type="button"
                    class="artwork-lightbox-close"
                    aria-label="Close artwork preview">
                ×
            </button>

        </div>

        <img class="artwork-preview-image" alt="">
    `;

    document.body.appendChild(lightbox);

    const previewImage = lightbox.querySelector(
        ".artwork-preview-image"
    );

    const previewTitle = lightbox.querySelector(
        ".artwork-lightbox-title"
    );

    const closeButton = lightbox.querySelector(
        ".artwork-lightbox-close"
    );

    let previousFocus = null;

    function openArtwork(filename, title) {

        previousFocus = document.activeElement;

        previewImage.src = imagePath + filename;

        previewImage.alt = title + " drawing";

        previewTitle.textContent = title;

        lightbox.showModal();

        closeButton.focus();

    }

    closeButton.addEventListener("click", () => {

        lightbox.close();

    });

    lightbox.addEventListener("close", () => {

        if (previousFocus instanceof HTMLElement) {

            previousFocus.focus({
                preventScroll: true
            });

        }

    });

    lightbox.addEventListener("click", event => {

        if (event.target !== lightbox) return;

        const rect = lightbox.getBoundingClientRect();

        if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
        ) {

            lightbox.close();

        }

    });

    // Automatically load available drawings.

    artworks.forEach(button => {

        const filename = button.dataset.image;
        const title = button.dataset.title;

        const image = button.querySelector("img");

        const placeholder = button.querySelector(
            ".artwork-placeholder"
        );

        button.disabled = true;

        image.addEventListener("load", () => {

            image.hidden = false;

            placeholder.hidden = true;

            button.disabled = false;

            button.setAttribute(
                "aria-label",
                "Enlarge " + title + " drawing"
            );

        });

        image.addEventListener("error", () => {

            image.hidden = true;

            placeholder.hidden = false;

            button.disabled = true;

        });

        image.src = imagePath + filename;

        button.addEventListener("click", () => {

            if (!button.disabled) {

                openArtwork(filename, title);

            }

        });

    });

})();

