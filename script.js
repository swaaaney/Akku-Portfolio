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
