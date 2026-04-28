console.log("JS loaded for landing page.");


// Hero title সিলেক্ট
const heroTitle = document.querySelector(".hero-text h2");
const heroSubTitle = document.querySelector(".hero-text p");

// Initial log
console.log("Initial hero title: ", heroTitle.textContent);

// টেক্সট আপডেট
heroTitle.textContent = "Modern, Responsive Frontend by Antor";
heroSubTitle.textContent = "I build clean UI with HTML, CSS, and JavaScript.";

// Style একটু change
heroTitle.style.color = "#1a237e";
heroTitle.style.fontSize = "32px";

// Hire btn
const hireButton = document.querySelector(".hero .btn-primary");

hireButton.addEventListener("click",function(event){
  event.preventDefault();

  console.log("Hire Me button was clicked.");
  alert("Thanks for clicking Hire Me! Let's build something great.");
});

// Add new features card using js
const services = [
  {
    title: "Portfolio Website",
    description: "A personal portfolio to showcase your projects.",
    price: 120,
  },

  {
    title: "Landing Page Design",
    description: "A modern landing page for your product.",
    price: 80,
  },

  {
    title: "Bug Fix & Improvements",
    description: "Fix layout issues and improve styles.",
    price: 40,
  }
];

const featuresGrid = document.querySelector(".features-grid");

// আগের স্ট্যাটিক HTML থাকলে পরিষ্কার করা (optional)
featuresGrid.innerHTML = "";

for(let i = 0; i < services.length; i++){
  const service = services[i];

  // একটা div element তৈরি
  const card = document.createElement("div");
  card.classList.add("feature-card");

  // card এর inner HTML সেট করি
  card.innerHTML = `
  <h3>${service.title}</h3>
  <p>${service.description}</p>
  <p><strong>Price: $${service.price}</strong></p>
  `;

  // featuresGrid এর ভেতরে card এপেন্ড করি
  featuresGrid.appendChild(card);
}

// CTA Form
const emailInput = document.querySelector("#emailInput");
const ctaSubmit = document.querySelector("#ctaSubmit");
const ctaMessage = document.querySelector("#ctaMessage");

ctaSubmit.addEventListener("click",function(){
  const email = emailInput.value;

  if(email === ""){
    ctaMessage.textContent = "Pleace enter your email to continue."
    ctaMessage.style.color = "yellow";
  }else{
    ctaMessage.textContent = `Thanks, ${email}! I will contact you soon.`;
    ctaMessage.style.color = "lightgreen";
    emailInput.value = "";
  }
});