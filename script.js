// =========================
// TYPING EFFECT
// =========================

const text = "Full-Stack Developer";

const typing = document.getElementById("typing");

let index = 0;

function type(){

  if(index < text.length){

    typing.innerHTML += text.charAt(index);

    index++;

    setTimeout(type, 100);

  }

}

type();


// =========================
// SCROLL REVEAL ANIMATION
// =========================

const cards = document.querySelectorAll(
  ".skill-card, .project-card, .about-card"
);

function revealCards(){

  cards.forEach(card => {

    const windowHeight = window.innerHeight;

    const cardTop = card.getBoundingClientRect().top;

    const revealPoint = 100;

    if(cardTop < windowHeight - revealPoint){

      card.style.opacity = "1";
      card.style.transform = "translateY(0)";

    }

  });

}

window.addEventListener("scroll", revealCards);

revealCards();


// =========================
// HEADER SHADOW ON SCROLL
// =========================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

  if(window.scrollY > 50){

    header.style.boxShadow =
      "0 0 25px rgba(139,92,246,0.2)";

  } else {

    header.style.boxShadow = "none";

  }

});


// =========================
// SMOOTH ACTIVE MENU
// =========================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {

    const sectionTop = section.offsetTop - 150;

    const sectionHeight = section.clientHeight;

    if(scrollY >= sectionTop){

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


// =========================
// CURSOR GLOW EFFECT
// =========================

const glow = document.createElement("div");

glow.classList.add("cursor-glow");

document.body.appendChild(glow);

document.addEventListener("mousemove", (e) => {

  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";

});


// =========================
// PARALLAX EFFECT
// =========================

const heroImage = document.querySelector(".hero-image");

window.addEventListener("mousemove", (e) => {

  const x = (window.innerWidth / 2 - e.pageX) / 40;

  const y = (window.innerHeight / 2 - e.pageY) / 40;

  heroImage.style.transform =
    `translateX(${x}px) translateY(${y}px)`;

});


// =========================
// BUTTON RIPPLE EFFECT
// =========================

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

  button.addEventListener("click", function(e){

    let x = e.clientX - e.target.offsetLeft;

    let y = e.clientY - e.target.offsetTop;

    let ripple = document.createElement("span");

    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    ripple.classList.add("ripple");

    this.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);

  });

});