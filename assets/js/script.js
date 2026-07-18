
// Toggle dropdowns
document.querySelectorAll('.filter-toggle').forEach(button => {
  button.addEventListener('click', (e) => {
    e.stopPropagation();
    let dropdown = button.nextElementSibling;
    let isActive = dropdown.style.display === 'block';
    
    // Close all dropdowns first
    document.querySelectorAll('.filter-dropdown').forEach(d => d.style.display = 'none');
    document.querySelectorAll('.filter-toggle').forEach(b => b.classList.remove('active'));
    
    // Open this one if it was closed
    if (!isActive) {
      dropdown.style.display = 'block';
      button.classList.add('active');
    }
  });
});

// Close dropdowns when clicking outside
document.addEventListener('click', () => {
  document.querySelectorAll('.filter-dropdown').forEach(d => d.style.display = 'none');
  document.querySelectorAll('.filter-toggle').forEach(b => b.classList.remove('active'));
});

// Filtering logic
const checkboxes = document.querySelectorAll('.filter-check');
const radios = document.querySelectorAll('.filter-radio');
const products = document.querySelectorAll('.product');
const productCount = document.getElementById('productCount');
const resetBtn = document.getElementById('resetBtn');

function applyFilters() {
  let activeConcerns = Array.from(document.querySelectorAll('#concernDropdown input:checked')).map(cb => cb.value);
  let activeTypes = Array.from(document.querySelectorAll('#typeDropdown input:checked')).map(cb => cb.value);
  let activePrice = document.querySelector('#priceDropdown input:checked').value;
  
  let visibleCount = 0;
  
  products.forEach(product => {
    let concernMatch = activeConcerns.length === 0 || activeConcerns.includes(product.dataset.concern);
    let typeMatch = activeTypes.length === 0 || activeTypes.includes(product.dataset.type);
    let priceMatch = (activePrice === 'all' || product.dataset.price === activePrice);
    
    if (concernMatch && typeMatch && priceMatch) {
      product.style.display = 'block';
      visibleCount++;
    } else {
      product.style.display = 'none';
    }
  });
  
  productCount.textContent = visibleCount;
}

checkboxes.forEach(cb => cb.addEventListener('change', applyFilters));
radios.forEach(r => r.addEventListener('change', applyFilters));

// Reset button
resetBtn.addEventListener('click', () => {
  document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
  document.querySelector('input[value="all"]').checked = true;
  applyFilters();
});

// Initial count
applyFilters();
























// FAQ toggle
const questions = document.querySelectorAll(".faq-question");

questions.forEach(btn => {
    btn.addEventListener("click", () => {
        const answer = btn.nextElementSibling;
        answer.style.display =
            answer.style.display === "block" ? "none" : "block";
    });
});

// Simple form validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name && email && message) {
        alert("Form submitted successfully!");
    } else {
        alert("Please fill in all fields.");
    }
});







const form = document.getElementById("contactForm"); 

form.addEventListener("submit", function(e){ 

    e.preventDefault(); 

    alert("Contact submitted!");

     form.reset();
     
     });












document.addEventListener('DOMContentLoaded', function() {

  const slides = document.querySelectorAll('.slide');
  const dotsContainer = document.querySelector('.dots');
  let currentSlide = 0;
  let autoSlide;

  // Create dots
  slides.forEach((_, index) => {
    const dot = document.createElement('span');
    dot.classList.add('dot');
    if(index === 0)
    dot.classList.add('active');

    dot.addEventListener('click', () => {
      showSlide(index);
      restartAutoSlide();
    });

    dotsContainer.appendChild(dot);
  });

  const dots = document.querySelectorAll('.dot');

  function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    slides[index].classList.add('active');
    dots[index].classList.add('active');

    currentSlide = index;
  }

  function nextSlide() {
    let next = (currentSlide + 1) % slides.length;
    showSlide(next);
  }

  function prevSlide() {
    let prev = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(prev);
  }

  document.querySelector('.next').addEventListener('click', () => {
    nextSlide();
    restartAutoSlide();
  });

  document.querySelector('.prev').addEventListener('click', () => {
    prevSlide();
    restartAutoSlide();
  });

  function startAutoSlide() {
    autoSlide = setInterval(nextSlide, 5000);
  }

  function restartAutoSlide() {
    clearInterval(autoSlide);
    startAutoSlide();
  }

  startAutoSlide();

});










// ===== FAQ ACCORDION =====
document.addEventListener('DOMContentLoaded', function() {
  console.log("script.js is working!");

  const faqQuestions = document.querySelectorAll('.faq-question');
  console.log('Found FAQ questions:', faqQuestions.length);

  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const answer = question.nextElementSibling;
      
      // Close all other answers
      faqQuestions.forEach(otherQ => {
        if (otherQ !== question) {
          otherQ.classList.remove('active');
          const otherAnswer = otherQ.nextElementSibling;
          if (otherAnswer) otherAnswer.classList.remove('open'); // <-- null check
          
          // Only update icon if it exists
          const otherIcon = otherQ.querySelector('.icon');
          if (otherIcon) otherIcon.textContent = '+';
        }
      });
      
      // Toggle current answer
      question.classList.toggle('active');
      if (answer) answer.classList.toggle('open'); // <-- null check
      
      // Update current icon
      const icon = question.querySelector('.icon');
      if (icon && answer) { // <-- check both exist
        if (answer.classList.contains('open')) {
          icon.textContent = '−';
        } else {
          icon.textContent = '+';
        }
      }
    });
  });
});





// Toggle dropdowns
document.querySelectorAll('.filter-toggle').forEach(button => {
  button.addEventListener('click', (e) => {
    e.stopPropagation();
    let dropdown = button.nextElementSibling;
    let isActive = dropdown.style.display === 'block';
    
    // Close all dropdowns first
    document.querySelectorAll('.filter-dropdown').forEach(d => d.style.display = 'none');
    document.querySelectorAll('.filter-toggle').forEach(b => b.classList.remove('active'));
    
    // Open this one if it was closed
    if (!isActive) {
      dropdown.style.display = 'block';
      button.classList.add('active');
    }
  });
});






const images =
document.querySelectorAll(".team-card img");

const lightbox =
document.getElementById("lightbox");

const lightboxImg =
document.getElementById("lightbox-img");

const close =
document.querySelector(".close");


images.forEach(img=>{

img.addEventListener("click",()=>{

lightbox.style.display="flex";

lightboxImg.src=img.src;

});

});


close.addEventListener("click",()=>{

lightbox.style.display="none";

});


lightbox.addEventListener("click",(e)=>{

if(e.target===lightbox){

lightbox.style.display="none";

}

});


document.addEventListener("DOMContentLoaded", function () {

  const images = [
    "images/red.jpg",
    "images/blue.jpg",
    "images/green.jpg"
  ];

  let index = 0;
  const slide = document.getElementById("slide");

  setInterval(() => {
    index = (index + 1) % images.length;
    slide.src = images[index];
  }, 3000);

});




const form = document.querySelector("form");

form.addEventListener("submit", function(e){

e.preventDefault();

alert("Thank you! Your message has been sent.");

form.reset();

});







function openProduct(name, price, image) {
  document.getElementById("popup").style.display = "flex";
  document.getElementById("popup-title").innerText = name;
  document.getElementById("popup-price").innerText = price;
  document.getElementById("popup-img").src = image;
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}






  const items = [...document.querySelectorAll('.meet-skin-section [data-lightbox="products"]')];
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.querySelector('.close');
  const prevBtn = document.querySelector('.prev');
  const nextBtn = document.querySelector('.next');

  let currentIndex = 0;

  function openLightbox(index) {
    currentIndex = index;
    const item = items[currentIndex];
    lightboxImg.src = item.getAttribute('href');
    lightboxImg.alt = item.querySelector('img').alt;
    lightboxCaption.textContent = item.dataset.caption || '';
    lightbox.classList.add('open');
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightboxImg.src = '';
  }

  function showNext() {
    openLightbox((currentIndex + 1) % items.length);
  }

  function showPrev() {
    openLightbox((currentIndex - 1 + items.length) % items.length);
  }

  items.forEach((item, index) => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      openLightbox(index);
    });
  });

  closeBtn.addEventListener('click', closeLightbox);
  nextBtn.addEventListener('click', showNext);
  prevBtn.addEventListener('click', showPrev);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft') showPrev();
  });


