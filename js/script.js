const menuToggle=document.querySelector(".menu-toggle");
const navMenu=document.querySelector(".nav-menu");

menuToggle.onclick=()=>{

    menuToggle.classList.toggle("active");

    navMenu.classList.toggle("active");

    document.body.classList.toggle("menu-open");

}

document.querySelectorAll(".nav-links a").forEach(link=>{

    link.onclick=()=>{

        menuToggle.classList.remove("active");

        navMenu.classList.remove("active");

        document.body.classList.remove("menu-open");

    }

});


/*=========================================
        HAMBURGER ANIMATION
=========================================*/

menuToggle.addEventListener("click", () => {

    const bars = menuToggle.querySelectorAll("span");

    bars[0].classList.toggle("bar1");
    bars[1].classList.toggle("bar2");
    bars[2].classList.toggle("bar3");

});


/*=========================================
        CLOSE MENU AFTER CLICK
=========================================*/

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");
        menuToggle.classList.remove("active");

        const bars = menuToggle.querySelectorAll("span");

        bars[0].classList.remove("bar1");
        bars[1].classList.remove("bar2");
        bars[2].classList.remove("bar3");

    });

});


/*=========================================
        STICKY SHADOW
=========================================*/

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 20){

        header.classList.add("sticky");

    }else{

        header.classList.remove("sticky");

    }

});

/*=========================================
            HERO SLIDER
=========================================*/

const slides = document.querySelectorAll(".hero-slide");
const nextBtn = document.getElementById("nextSlide");
const prevBtn = document.getElementById("prevSlide");

let currentSlide = 0;

function showSlide(index){

    slides.forEach((slide)=>{

        slide.classList.remove("active");

    });

    slides[index].classList.add("active");

}

nextBtn.addEventListener("click",()=>{

    currentSlide++;

    if(currentSlide >= slides.length){

        currentSlide = 0;

    }

    showSlide(currentSlide);

});

prevBtn.addEventListener("click",()=>{

    currentSlide--;

    if(currentSlide < 0){

        currentSlide = slides.length - 1;

    }

    showSlide(currentSlide);

});

/*=========================================
        AUTO PLAY
=========================================*/

setInterval(()=>{

    currentSlide++;

    if(currentSlide >= slides.length){

        currentSlide = 0;

    }

    showSlide(currentSlide);

},5000);

/*=========================================
        HERO FADE ANIMATION
=========================================*/

window.addEventListener("load",()=>{

    showSlide(0);

});

/*=========================================
            COUNTER ANIMATION
=========================================*/

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;
        const target = +counter.getAttribute("data-target");

        let current = 0;

        const increment = target / 150;

        const updateCounter = () => {

            current += increment;

            if (current < target) {

                if (target >= 1000) {

                    counter.innerText = Math.floor(current).toLocaleString();

                } else {

                    counter.innerText = Math.floor(current);

                }

                requestAnimationFrame(updateCounter);

            } else {

                if (target >= 1000) {

                    counter.innerText = target.toLocaleString() + "+";

                } else if (target === 98) {

                    counter.innerText = target + "%";

                } else {

                    counter.innerText = target + "+";

                }

            }

        };

        updateCounter();

        counterObserver.unobserve(counter);

    });

}, {

    threshold: 0.5

});

counters.forEach(counter => {

    counterObserver.observe(counter);

});