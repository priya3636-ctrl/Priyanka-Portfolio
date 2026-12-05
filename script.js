/* ===== Typing animation ===== */
const roles = [
    "Data Science Student",
    "Aspiring AI/ML Engineer",
    "Python Developer",
    "Problem Solver"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

const typingElement = document.getElementById("typing-text");

function typeEffect() {
    const currentRole = roles[roleIndex];

    charIndex += deleting ? -1 : 1;
    typingElement.textContent = currentRole.substring(0, charIndex);

    let speed = deleting ? 45 : 90;

    if (!deleting && charIndex === currentRole.length) {
        deleting = true;
        speed = 1200;
    } else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

if (typingElement) typeEffect();

/* ===== Highlight the active navigation link while scrolling ===== */
const navLinks = document.querySelectorAll(".navbar ul a");
const sections = [...navLinks]
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

function setActiveLink() {
    const y = window.scrollY + 120;
    let current = sections[0];
    sections.forEach(section => {
        if (section.offsetTop <= y) current = section;
    });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        current = sections[sections.length - 1];
    }
    navLinks.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + current.id);
    });
}

window.addEventListener("scroll", setActiveLink, { passive: true });
window.addEventListener("load", setActiveLink);
