const icon = document.querySelector(".icon");
const navLinks = document.querySelector(".navLinks");
const callUs = document.querySelector(".callUs");

const toggleMenu = () => {
    navLinks.classList.toggle("active");
    callUs.classList.toggle("active");
}