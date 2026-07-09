/* ==========================================================
                ShopNexa Hero Slider
========================================================== */

const slides = [

{
    title:"Discover Your Next Favorite Product",
    description:"Premium quality products with modern design, fast delivery and amazing offers.",
    image:"images/hero-1.jpg"
},

{
    title:"Latest Electronics Collection",
    description:"Explore smart gadgets, laptops, accessories and premium electronics.",
    image:"images/hero-2.jpg"
},

{
    title:"Fashion That Defines You",
    description:"Discover trending fashion, shoes and accessories at amazing prices.",
    image:"images/hero-3.jpg"
}

];

let currentSlide = 0;

const heroTitle = document.getElementById("heroTitle");
const heroDescription = document.getElementById("heroDescription");
const heroImage = document.getElementById("heroImage");

/* ==========================================================
                Update Hero
========================================================== */

function updateHero(){

    if(!heroTitle || !heroDescription || !heroImage) return;

    heroTitle.textContent = slides[currentSlide].title;

    heroDescription.textContent = slides[currentSlide].description;

    heroImage.src = slides[currentSlide].image;

}

/* ==========================================================
                Next Slide
========================================================== */

function nextSlide(){

    currentSlide++;

    if(currentSlide >= slides.length){

        currentSlide = 0;

    }

    updateHero();

}

/* ==========================================================
                Previous Slide
========================================================== */

function previousSlide(){

    currentSlide--;

    if(currentSlide < 0){

        currentSlide = slides.length - 1;

    }

    updateHero();

}

/* ==========================================================
                Auto Play
========================================================== */

setInterval(nextSlide,4000);

/* ==========================================================
                Hero Buttons
========================================================== */

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

if(nextBtn){

    nextBtn.addEventListener("click",nextSlide);

}

if(prevBtn){

    prevBtn.addEventListener("click",previousSlide);

}

updateHero();