const hamburger = document .getElementById("hamburger");
const nav = document .getElementById("nav-menus");

hamburger.addEventListener("click" , () => {
    hamburger.classList.toggle('active');
    nav.classList.toggle('active');
}) 
