const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".section");

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navLinks");


/* CLICK ACTIVE */

navLinks.forEach(link => {

link.addEventListener("click", function(){

navLinks.forEach(link => link.classList.remove("active"));

this.classList.add("active");

navMenu.classList.remove("show");

});

});


/* SCROLL ACTIVE */

window.addEventListener("scroll", () => {

let current = "";

sections.forEach(section => {

const sectionTop = section.offsetTop;

const sectionHeight = section.clientHeight;

if(scrollY >= sectionTop - 200){

current = section.getAttribute("id");

}

});


navLinks.forEach(link => {

link.classList.remove("active");

if(link.getAttribute("href").includes(current)){

link.classList.add("active");

}

});

});


/* MOBILE MENU */

menuToggle.addEventListener("click", () => {

navMenu.classList.toggle("show");

});