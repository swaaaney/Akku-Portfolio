
(() => {

    const map = document.querySelector(".constellation-map");

    if (!map) return;

    const skills = {

        systems: {
            number: "01",
            title: "Information Systems",
            description:
                "Understanding how technology, people and business processes connect.",
            tags: ["System Design", "Analysis", "Information Systems"]
        },

        programming: {
            number: "02",
            title: "Programming",
            description:
                "Turning ideas into instructions, solving problems and exploring the logic behind software.",
            tags: ["Python", "Java", "C#", "Algorithms"]
        },

        web: {
            number: "03",
            title: "Web Development",
            description:
                "Creating interactive digital experiences where functionality meets visual design.",
            tags: ["HTML", "CSS", "JavaScript"]
        },

        unity: {
            number: "04",
            title: "Game Development",
            description:
                "Building interactive worlds, experimenting with gameplay mechanics and bringing imagination to life.",
            tags: ["Unity", "C#", "Game Design"]
        },

        security: {
            number: "05",
            title: "Cybersecurity",
            description:
                "Exploring how information, networks and digital systems can be protected.",
            tags: ["Network Security", "Access Control", "Risk Management"]
        },

        database: {
            number: "06",
            title: "Databases",
            description:
                "Organizing information and understanding the structures behind data-driven applications.",
            tags: ["SQL", "Database Design", "Data Management"]
        },

        engineering: {
            number: "07",
            title: "Software Engineering",
            description:
                "Learning how software is planned, developed, tested and improved through collaboration.",
            tags: ["Git", "GitHub", "Agile", "Testing"]
        }

    };

    const buttons = map.querySelectorAll(".skill-star");

    function showSkill(button) {

        const skill = skills[button.dataset.skill];

        if (!skill) return;

        buttons.forEach(item => {
            item.setAttribute(
                "aria-pressed",
                String(item === button)
            );
        });

        document.getElementById("skill-index").textContent =
            skill.number + " / 07";

        document.getElementById("skill-title").textContent =
            skill.title;

        document.getElementById("skill-description").textContent =
            skill.description;

        const tags = document.getElementById("skill-tags");

        tags.replaceChildren();

        skill.tags.forEach(tag => {

            const span = document.createElement("span");

            span.textContent = tag;

            tags.appendChild(span);

        });

    }

    buttons.forEach(button => {

        button.addEventListener("click", () => {
            showSkill(button);
        });

        button.addEventListener("mouseenter", () => {
            showSkill(button);
        });

        button.addEventListener("focus", () => {
            showSkill(button);
        });

    });

    // Decorative background stars

    for (let i = 0; i < 65; i++) {

        const star = document.createElement("span");

        star.className = "background-star";

        star.setAttribute("aria-hidden", "true");

        star.style.left = Math.random() * 96 + 2 + "%";
        star.style.top = Math.random() * 96 + 2 + "%";

        const size = Math.random() * 2.5 + 1;

        star.style.width = size + "px";
        star.style.height = size + "px";

        star.style.animationDelay =
            Math.random() * -5 + "s";

        map.appendChild(star);

    }

})();

