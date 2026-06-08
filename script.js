const burger = document.getElementById("burger");
const links = document.querySelector(".links");

burger.addEventListener("click", () => {
    links.classList.toggle("active");
});