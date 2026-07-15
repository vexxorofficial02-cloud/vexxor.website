// ==========================
// VEXXOR PREMIUM SCRIPT
// ==========================

// Mobile Menu
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
});

// Header Shadow
window.addEventListener("scroll", () => {
    const header = document.querySelector("header");

    if (window.scrollY > 30) {
        header.style.boxShadow = "0 0 20px rgba(0,200,255,.25)";
    } else {
        header.style.boxShadow = "none";
    }
});

// Fade Animation
const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";
            entry.target.style.transform="translateY(0)";
        }

    });
});

cards.forEach((card)=>{

card.style.opacity="0";
card.style.transform="translateY(50px)";
card.style.transition=".6s";

observer.observe(card);

});

window.addEventListener("load", () => {

setTimeout(() => {

const loader = document.getElementById("loader");

loader.style.opacity = "0";

setTimeout(() => {
loader.style.display = "none";
}, 600);

}, 1200);

});