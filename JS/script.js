// SCROLL BEHAVIOUR
window.onload = function() {
    window.scrollTo(0,0);
};


// WELCOME MODAL BOX
document.addEventListener("DOMContentLoaded", function () {
    const modal = document.querySelector(".modalWindow");
    const closeBtn = document.querySelector(".closedBtn");

    modal.classList.add("showModal");

    closeBtn.addEventListener("click", function () {
        modal.classList.remove("showModal");
    });
});


// HAMBURGER 
const menuBtn = document.querySelector(".menuBtn");
const navList = document.querySelector(".navList");
const navLinks = document.querySelectorAll(".navList a");

menuBtn.addEventListener("click", () => {
  navList.classList.toggle("show");
  const isOpen = navList.classList.contains("show");
  menuBtn.textContent = isOpen ? "✖" : "☰";
  menuBtn.setAttribute("aria-expanded", isOpen);
});

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navList.classList.remove("show");
    menuBtn.textContent = "☰";
    menuBtn.setAttribute("aria-expanded", false);
  });
});


// NAV-BAR SCROLLING
const navBar = document.querySelector(".navBar");
let lastScrollTop = 0;
window.addEventListener("scroll", () => {
  let st = window.pageYOffset || document.documentElement.scrollTop;

  if (st > lastScrollTop) {
    navBar.style.opacity = 0;
  } else {
    navBar.style.opacity = 1;
  }

  lastScrollTop = st <= 0 ? 0 : st;
});


// ABOUT SECTION
document.querySelector(".aboutUsBtn").addEventListener("click", function () {
    document.querySelector(".viewMoreDetail").classList.add("showMoreDatail");
    document.querySelector(".offModelBox").addEventListener("click", function(){
        document.querySelector(".viewMoreDetail").classList.remove("showMoreDatail");
    });
});


// CONTACT SECTION
const form = document.getElementById("contactForm");
  form.addEventListener("submit", function(e) {
    e.preventDefault(); 
    alert("Your form was submitted successfully!");
    form.reset(); 
});

