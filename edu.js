function enroll(course){
    document.getElementById('courseSelect').value = course;
    const nameInput = document.getElementById('name');
    nameInput.focus();
    alert(course + ' uchun ro\'yxatdan o\'tilish oynasi ochildi. Formani to\'ldiring va "Jo\'natish" ni bosing.');
  }
  
  function submitForm(e){
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const course = document.getElementById('courseSelect').value;
    if(!name || !email){
      alert('Iltimos, ism va emailni to\'ldiring');
      return;
    }
    alert('Rahmat, ' + name + '! Siz muvaffaqiyatli ro\'yxatdan o\'tdingiz. Biz tez orada ' + email + ' ga murojaat qilamiz.');
    document.getElementById('contact').reset();
  }
  
  function openContact(){
    document.getElementById('name').scrollIntoView({behavior:'smooth'});
    document.getElementById('name').focus();
  }
  
  const testimonials = [
    {text:"I scored 7.0 in IELTS thanks to Smash Point — the teachers were really helpful.", author:"Nilufar, 2024"},
    {text:"Through volleyball training, our team improved a lot, and the coaches are true professionals.", author:"Jasur, coach"},
    {text:"The computer course is great for beginners — I learned how to code.", author:"Diyor, student"}
  ];
  
  let tIndex=0;
  setInterval(()=>{
    tIndex = (tIndex+1) % testimonials.length;
    document.getElementById('testText').textContent = '"' + testimonials[tIndex].text + '"';
    document.getElementById('testAuthor').textContent = '— ' + testimonials[tIndex].author;
  },4000);
  // Kurslar haqida ma'lumot
const courseInfo = {
  "Volleyball": {
    title: "Volleyball Training",
    description: "Team training sessions focusing on techniques, tactics, and physical conditioning."
  },
  "Mathematics": {
    title: "Mathematics",
    description: "Learn formulas, solve problems, and develop logical thinking."
  },
  "Physics": {
    title: "Physics",
    description: "Understand the laws of motion, energy, and the universe."
  },
  "Biology": {
    title: "Biology",
    description: "Explore living organisms and the laws of nature."
  },
  "CHEMISTRY": {
    title: "CHEMISTRY",
    description:"Study the composition, structure, properties, and changes of matter through experiments and theory."
  },
  "IT": {
    title: "IT",
    description:"Learn to work with computers, software, networks, and digital systems to solve real-world problems."
  },
  "HISTORY": {
  title: "HISTORY",
  description: "Explore past events, civilizations, and cultures to understand how they shaped the modern world."
},
    "IELTS": {
  title: "IELTS Preparation",
  description: "Prepare for the IELTS exam by improving your listening, reading, writing, and speaking skills."
},
"SPORT": {
  title: "Football Training",
  description: "Develop your football skills, teamwork, and strategy through practical training and matches."
}



  
};

// Modal ochish
function showDetails(courseName) {
  document.getElementById("courseTitle").innerText = courseInfo[courseName].title;
  document.getElementById("courseDescription").innerText = courseInfo[courseName].description;
  document.getElementById("courseModal").style.display = "block";
}

// Modal yopish
function closeModal() {
  document.getElementById("courseModal").style.display = "none";
}

// Foydalanuvchi fon ustiga bossagina yopish
window.onclick = function(event) {
  if (event.target == document.getElementById("courseModal")) {
    closeModal();
  }
}

function enroll(courseName) {
  document.getElementById("regCourseTitle").innerText = courseName + " Registration";
  document.getElementById("registrationForm").classList.add("show");
}

function closeRegistration() {
  document.getElementById("registrationForm").classList.remove("show");
}

let currentSlide = 0;
const slides = document.querySelectorAll("#testimonials .slide");

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

// Har 4 soniyada slayd almashadi
setInterval(nextSlide, 4000);
let currentIndex = 0;

function moveSlide(direction) {
  const slider = document.getElementById("achievementSlider");
  const cardWidth = document.querySelector(".achievement-card").offsetWidth + 20;
  const totalCards = document.querySelectorAll(".achievement-card").length;
  const maxIndex = totalCards - 3; // 3 ta kartani ko‘rsatamiz

  currentIndex += direction;
  if (currentIndex < 0) currentIndex = maxIndex;
  if (currentIndex > maxIndex) currentIndex = 0;

  slider.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
}

// Avtomatik aylanish
setInterval(() => {
  moveSlide(1);
}, 4000);
let slideInterval;

function startSlideShow() {
  slideInterval = setInterval(() => {
    moveSlide(1);
  }, 3000); // 3 sekundda bir slayd
}

function stopSlideShow() {
  clearInterval(slideInterval);
}

// Slayder container ustida hover eventlarni qo‘shamiz:
const slider = document.getElementById('achievementSlider');

slider.addEventListener('mouseenter', stopSlideShow);
slider.addEventListener('mouseleave', startSlideShow);

// Slayderni ishga tushiramiz sahifa yuklanganda
startSlideShow();
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetID = this.getAttribute('href').substring(1);
    const target = document.getElementById(targetID);
    const headerOffset = 80;  // header balandligi
    const elementPosition = target.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  });
});
