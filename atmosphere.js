
document.addEventListener("DOMContentLoaded", () => {

    if (document.querySelector(".site-atmosphere")) return;

    const atmosphere = document.createElement("div");

    atmosphere.className = "site-atmosphere";
    atmosphere.setAttribute("aria-hidden", "true");

    atmosphere.innerHTML = `
        <div class="atmosphere-orbit orbit-left"></div>
        <div class="atmosphere-orbit orbit-right"></div>
    `;

    const symbols = ["✦", "✧", "·", "⋆", "✶"];

    for (let i = 0; i < 90; i++) {

        const star = document.createElement("span");

        star.className = "atmosphere-star";

        star.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        star.style.fontSize =
            5 + Math.random() * 12 + "px";

        star.style.animationDelay =
            Math.random() * -10 + "s";

        star.style.animationDuration =
            4 + Math.random() * 8 + "s";

        atmosphere.appendChild(star);
    }

    document.body.prepend(atmosphere);

});

