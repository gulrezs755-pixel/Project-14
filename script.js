const menuBtn = document.getElementById("menu-btn");
const navLinks = document.querySelector(".nav-links");
const exploreBtn = document.getElementById("explore-btn");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

exploreBtn.addEventListener("click", () => {
  document.getElementById("bikes").scrollIntoView({
    behavior: "smooth"
  });
});

const buyButtons = document.querySelectorAll(".buy-btn");

buyButtons.forEach(button => {
  button.addEventListener("click", () => {
    alert("Bike added to cart!");
  });
});