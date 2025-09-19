// ===== Selectors =====
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

const hamburger = document.getElementById("hamburger");
const navLinksContainer = document.getElementById("navLinks");
const hamburgerIcon = hamburger.querySelector("i");

const contactBtn = document.getElementById("contact-btn");

// ===== Special mapping: treat about-section-part-2 as "about" =====
const sectionAliasMap = {
  "about-section-part-2": "about",
};

// ===== Scroll-based Section Highlight =====

window.addEventListener("scroll", () => {
  let currentSection = "";

  // Check if user has reached footer
  const footer = document.querySelector("#footer");
  const footerTop = footer.offsetTop;

  if (scrollY + window.innerHeight >= footerTop + 100) {
    currentSection = ""; // Clear active nav on footer
  } else {
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;

      if (scrollY >= sectionTop - sectionHeight / 3) {
        const sectionId = section.getAttribute("id");
        currentSection = sectionAliasMap[sectionId] || sectionId;
      }
    });
  }

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (currentSection && link.getAttribute("href").includes(currentSection)) {
      link.classList.add("active");
    }
  });
});

// ===== Toggle Menu on Mobile =====
hamburger.addEventListener("click", () => {
  navLinksContainer.classList.toggle("show");

  // Toggle hamburger ↔ close icon
  hamburgerIcon.classList.toggle("fa-bars");
  hamburgerIcon.classList.toggle("fa-xmark");
});

// ===== Close menu when a link is clicked (on mobile) =====
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (navLinksContainer.classList.contains("show")) {
      navLinksContainer.classList.remove("show");
      hamburgerIcon.classList.add("fa-bars");
      hamburgerIcon.classList.remove("fa-xmark");
    }
  });
});

// ===== Toggle contact button text based on screen width =====
function updateContactText() {
  if (window.innerWidth <= 950) {
    contactBtn.textContent = "CONTACT";
  } else {
    contactBtn.textContent = "CONTACT US";
  }
}

updateContactText();
window.addEventListener("resize", updateContactText);

// Home Carousel +++++++++++++++++++++++++++++++++=

const carouselItems = document.querySelectorAll(".carousel-img"); // includes img and video
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const dotContainer = document.getElementById("carouselDots");

let currentIndex = 0;
let carouselInterval;

// Create dots
carouselItems.forEach((_, index) => {
  const dot = document.createElement("div");
  dot.classList.add("dot");
  if (index === 0) dot.classList.add("active");
  dot.addEventListener("click", () => {
    goToSlide(index);
    resetCarouselInterval();
  });
  dotContainer.appendChild(dot);
});

const updateCarousel = () => {
  carouselItems.forEach((item, i) => {
    item.classList.remove("active");

    // Pause and reset all videos
    if (item.tagName === "VIDEO") {
      item.pause();
      item.currentTime = 0;
    }
  });

  document
    .querySelectorAll(".dot")
    .forEach((dot) => dot.classList.remove("active"));

  const currentItem = carouselItems[currentIndex];
  currentItem.classList.add("active");
  document.querySelectorAll(".dot")[currentIndex].classList.add("active");

  // If it's a video slide, play it
  if (currentItem.tagName === "VIDEO") {
    currentItem.play();

    // Stop autoplay while video plays
    clearInterval(carouselInterval);

    currentItem.onended = () => {
      nextSlide();
      resetCarouselInterval();
    };
  }
};

const goToSlide = (index) => {
  currentIndex = index;
  updateCarousel();
};

const nextSlide = () => {
  currentIndex = (currentIndex + 1) % carouselItems.length;
  updateCarousel();
};

const prevSlide = () => {
  currentIndex =
    (currentIndex - 1 + carouselItems.length) % carouselItems.length;
  updateCarousel();
};

const resetCarouselInterval = () => {
  clearInterval(carouselInterval);
  carouselInterval = setInterval(() => {
    const currentItem = carouselItems[currentIndex];
    if (currentItem.tagName !== "VIDEO") {
      nextSlide();
    }
  }, 10000);
};

// Event listeners
nextBtn.addEventListener("click", () => {
  nextSlide();
  resetCarouselInterval();
});

prevBtn.addEventListener("click", () => {
  prevSlide();
  resetCarouselInterval();
});

// Start carousel
updateCarousel(); // shows first image
resetCarouselInterval();

// Heading text animation

const homeSection = document.getElementById("home");
const heading = document.querySelector(".hero-heading");
const subheading = document.getElementById("typewriterText");
const message = "A MODEL INSTITUTE FOR DIGITAL WORLD";

function typewriterEffect(text, element) {
  element.textContent = "";
  let index = 0;

  const type = () => {
    if (index <= text.length) {
      element.textContent = text.slice(0, index++);
      setTimeout(type, 80); // typing speed
    }
  };

  type();
}

// Intersection Observer to detect when #home is in view
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        heading.classList.add("animate");
        typewriterEffect(message, subheading);
      } else {
        heading.classList.remove("animate");
        subheading.textContent = "";
      }
    });
  },
  {
    threshold: 0.6, // 60% of #home visible
  }
);

observer.observe(homeSection);

// Course Carousel ====================================

const courseSliderContainer = document.querySelector(
  ".courses-carousel-card-container"
);
const courseSliderTrack = document.querySelector(".courses-carousel-track");
const courseCard = document.querySelector(".courses-card");
const courseNext = document.getElementById("courseNext");
const coursePrev = document.getElementById("coursePrev");

let currentCourseScrollIndex = 0;

function getCardScrollAmount() {
  const cardStyles = window.getComputedStyle(courseCard);
  const cardWidth = courseCard.offsetWidth;
  return cardWidth + 20; // 20px gap between cards
}

function getMaxScrollIndex() {
  const totalCards = document.querySelectorAll(".courses-card").length;
  const visibleCards = 4;
  return totalCards - visibleCards;
}

courseNext.addEventListener("click", () => {
  const maxIndex = getMaxScrollIndex();
  if (currentCourseScrollIndex >= maxIndex) {
    currentCourseScrollIndex = 0; // loop to start
  } else {
    currentCourseScrollIndex++;
  }
  courseSliderContainer.scrollLeft =
    currentCourseScrollIndex * getCardScrollAmount();
});

coursePrev.addEventListener("click", () => {
  const maxIndex = getMaxScrollIndex();
  if (currentCourseScrollIndex <= 0) {
    currentCourseScrollIndex = maxIndex; // loop to end
  } else {
    currentCourseScrollIndex--;
  }
  courseSliderContainer.scrollLeft =
    currentCourseScrollIndex * getCardScrollAmount();
});

window.addEventListener("resize", () => {
  courseSliderContainer.scrollLeft =
    currentCourseScrollIndex * getCardScrollAmount();
});

// Course button modal JS ==========================================

// Get all "Learn More" buttons
const learnMoreBtns = document.querySelectorAll(".course-detail-btn button");
const modals = document.querySelectorAll(".course-modal");
const closes = document.querySelectorAll(".course-modal-close");

learnMoreBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const courseName = e.target
      .closest(".courses-card")
      .querySelector(".course-heading p")
      .textContent.trim()
      .toLowerCase()
      .replace(/\+/g, "plus")
      .replace(/\s+/g, "-");

    // Example: "OS-CIT" => "modal-os-cit"
    const modalId = `modal-${courseName}`;
    const modal = document.getElementById(modalId);
    if (modal) modal.style.display = "flex";
  });
});

// Close buttons
closes.forEach((close) => {
  close.addEventListener("click", () => {
    close.closest(".course-modal").style.display = "none";
  });
});

// Close when clicking outside modal content
window.addEventListener("click", (e) => {
  if (e.target.classList.contains("course-modal")) {
    e.target.style.display = "none";
  }
});

// Skills Section JS ==================================

const track = document.querySelector(".skills-track");
const speed = 0.8; // scroll speed (px per frame)

function duplicateItems() {
  const items = Array.from(track.children);
  items.forEach((item) => {
    const clone = item.cloneNode(true);
    track.appendChild(clone);
  });
}

// Duplicate once for seamless scroll
duplicateItems();

let position = 0;

function animateScroll() {
  position -= speed;
  if (Math.abs(position) >= track.scrollWidth / 2) {
    position = 0; // Reset position when half of the track is scrolled
  }
  track.style.transform = `translateX(${position}px)`;
  requestAnimationFrame(animateScroll);
}

animateScroll();

// ========================================

// About Section JS =======================================================

// Sub Heading typewriting effect +++++++++++++++

const word1 = document.getElementById("word1");
const word2 = document.getElementById("word2");
const word3 = document.getElementById("word3");

const wordSets = [
  ["teach", "motivate", "encourage"],
  ["guide", "inspire", "uplift"],
  ["support", "energize", "empower"],
  ["train", "drive", "build"],
];

let currentSet = 0;

function eraseAll(callback) {
  const interval = setInterval(() => {
    word1.textContent = word1.textContent.slice(0, -1);
    word2.textContent = word2.textContent.slice(0, -1);
    word3.textContent = word3.textContent.slice(0, -1);

    if (
      word1.textContent === "" &&
      word2.textContent === "" &&
      word3.textContent === ""
    ) {
      clearInterval(interval);
      callback();
    }
  }, 60); // Erase speed
}

function typeAll(newWords) {
  let charIndex = 0;
  const interval = setInterval(() => {
    word1.textContent += newWords[0][charIndex] || "";
    word2.textContent += newWords[1][charIndex] || "";
    word3.textContent += newWords[2][charIndex] || "";

    charIndex++;
    if (
      word1.textContent === newWords[0] &&
      word2.textContent === newWords[1] &&
      word3.textContent === newWords[2]
    ) {
      clearInterval(interval);
    }
  }, 80); // Type speed
}

function rotateWords() {
  eraseAll(() => {
    currentSet = (currentSet + 1) % wordSets.length;
    const nextWords = wordSets[currentSet];
    typeAll(nextWords);
  });
}

// Start initial typing after page load
window.addEventListener("DOMContentLoaded", () => {
  setInterval(rotateWords, 7000); // Change every 7 seconds
});

// About boxes Js --------

const gicsCounters = document.querySelectorAll("#why-gics-section .counter");
let gicsCounted = false;

function animateGicsCounter(counterElement) {
  const targetValue = +counterElement.getAttribute("data-target");
  const suffix = counterElement.getAttribute("data-suffix") || "";
  const increment = targetValue / 100;

  let current = 0;

  const updateCount = () => {
    current += increment;
    if (current < targetValue) {
      counterElement.innerText = Math.floor(current) + suffix;
      requestAnimationFrame(updateCount);
    } else {
      counterElement.innerText = targetValue + suffix;
    }
  };

  updateCount();
}

// Intersection Observer
const gicsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !gicsCounted) {
        gicsCounters.forEach((counter) => animateGicsCounter(counter));
        gicsCounted = true;
      }
    });
  },
  {
    threshold: 0.5,
  }
);

// Start observing the section
const gicsSection = document.getElementById("why-gics-section");
gicsObserver.observe(gicsSection);

// About section part 2 Facilities carousel JS =================

const facSlides = document.querySelectorAll(".facilities-slide");
const facDotsContainer = document.querySelector(".facilities-dots");
const facNextBtn = document.querySelector(".facilities-next");
const facPrevBtn = document.querySelector(".facilities-prev");

let facIndex = 0;
let facAutoTimer;

// Generate dots dynamically
facDotsContainer.innerHTML = ""; // Clear old dots
facSlides.forEach((_, i) => {
  const dot = document.createElement("span");
  dot.classList.add("fac-dot");
  if (i === 0) dot.classList.add("active");
  dot.addEventListener("click", () => {
    updateFacilitiesCarousel(i);
    resetFacilitiesTimer();
  });
  facDotsContainer.appendChild(dot);
});

// Now select them after creation
let facDots = document.querySelectorAll(".fac-dot");

// Function to update active slide/dot
function updateFacilitiesCarousel(index) {
  facSlides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
  });

  facDots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });

  facIndex = index;
}

// Next/Prev Functions
function nextFacSlide() {
  const nextIndex = (facIndex + 1) % facSlides.length;
  updateFacilitiesCarousel(nextIndex);
}
function prevFacSlide() {
  const prevIndex = (facIndex - 1 + facSlides.length) % facSlides.length;
  updateFacilitiesCarousel(prevIndex);
}

// Buttons
facNextBtn.addEventListener("click", () => {
  nextFacSlide();
  resetFacilitiesTimer();
});
facPrevBtn.addEventListener("click", () => {
  prevFacSlide();
  resetFacilitiesTimer();
});

// Auto Slide Logic
function startFacilitiesTimer() {
  facAutoTimer = setInterval(() => {
    nextFacSlide();
  }, 10000);
}

function resetFacilitiesTimer() {
  clearInterval(facAutoTimer);
  startFacilitiesTimer();
}

// Init
updateFacilitiesCarousel(facIndex);
startFacilitiesTimer();

// Photo Gallery JavaScript =========================

const photoUrls = [
  "assets/photo_gallery_img/1_Ganesh_Puja_2025_1.webp",
  "assets/photo_gallery_img/2_Ganesh_Puja_2025_2.webp",
  "assets/photo_gallery_img/3_Saraswati_Puja_2023_2.webp",
  "assets/photo_gallery_img/4_Saraswati_Puja_2023_1.webp",
  "assets/photo_gallery_img/5_Picnic_2025_1.webp",
  "assets/photo_gallery_img/6_Teachers_day_2025.webp",
  "assets/photo_gallery_img/7_Ganesh_Puja_2024_2.webp",
  "assets/photo_gallery_img/8_Ganesh_Puja_2024_1.webp",
  "assets/photo_gallery_img/9_Saraswati_Puja_2022_2.webp",
  "assets/photo_gallery_img/10_Saraswati_Puja_2022_1.webp",
  "assets/photo_gallery_img/11_Old_Students_Picnic_Shinhashini_1.webp",
  "assets/photo_gallery_img/12_OKCL_Campaign.webp",
  "assets/photo_gallery_img/13_Ganesh_Puja_2023_1.webp",
  "assets/photo_gallery_img/14_Ganesh_Puja_2023_2.webp",
  "assets/photo_gallery_img/15_Chairman_Sir_in_our_Institute.webp",
  "assets/photo_gallery_img/16_Certificate_Distribution_of_our_Students.webp",
  "assets/photo_gallery_img/17_Utkal_Divas_Celebration.webp",
  "assets/photo_gallery_img/18_CSC_Cencus_Campaign.webp",
];

const photoDescriptions = [
  "Ganesh Puja celebration at our Institute in 2025",
  "Ganesh Puja celebration at our Institute in 2025",
  "Saraswati Puja celebration at our Institute in 2023",
  "Saraswati Puja celebration at our Institute in 2023",
  "Picnic organized for students in 2025",
  "Teachers Day celebration at GICS in 2025",
  "Ganesh Puja celebration at our Institute in 2024",
  "Ganesh Puja celebration at our Institute in 2024",
  "Saraswati Puja celebration at our Institute in 2022",
  "Saraswati Puja celebration at our Institute in 2022",
  "Old Students Get Together and Picnic at Shinhashini in 2023",
  "Campaign by OKCL at GICS",
  "Ganesh Puja celebration at our Institute in 2023",
  "Ganesh Puja celebration at our Institute in 2023",
  "Kodala NAC Chairman Sir visiting our Institute",
  "Certificate distribution ceremony for our students",
  "Utkal Divas celebration at GICS",
  "CSC Cencus Campaign at GICS",
];

const photoDivs = document.querySelectorAll(".gallery-photo");
let currentSetphoto = 0;

// Calculate total sets based on 6 photos per set
const photosPerSet = 6;
const totalSets = Math.ceil(photoUrls.length / photosPerSet);

function updateGalleryPhotos() {
  const startIndex = currentSetphoto * photosPerSet;

  photoDivs.forEach((div, i) => {
    const photoIndex = startIndex + i;
    if (photoIndex < photoUrls.length) {
      div.style.backgroundImage = `url(${photoUrls[photoIndex]})`;
      div.style.backgroundSize = "cover";
      div.style.backgroundPosition = "center";
      div.setAttribute("data-index", photoIndex);
      div.style.display = "block";
    } else {
      // Hide any extra divs if there are fewer than 6 images in the last set
      div.style.display = "none";
    }
  });

  currentSetphoto = (currentSetphoto + 1) % totalSets;
}

updateGalleryPhotos();
setInterval(updateGalleryPhotos, 20000);

// Create modal viewer
const modal = document.createElement("div");
modal.id = "gallery-modal";
modal.style.cssText = `
  position: fixed;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: rgba(0,0,0,0.85);
  display: none;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  cursor: pointer;
`;
document.body.appendChild(modal);

// Modal image
const modalImg = document.createElement("img");
modalImg.style.cssText = `
  max-width: 90%;
  max-height: 75%;
  border-radius: 10px;
  box-shadow: 0 0 20px rgba(255, 255, 255, 0.4);
  margin-bottom: 15px;
`;
modal.appendChild(modalImg);

// Modal description
const modalText = document.createElement("p");
modalText.style.cssText = `
  color: white;
  font-family: 'Quicksand', sans-serif;
  font-size: 18px;
  max-width: 80%;
  text-align: center;
  margin: 0;
  padding: 10px 20px;
  background: rgba(255, 255, 255, 0.1);
  border-left: 5px solid #74c0fc;
  border-right: 5px solid #74c0fc;
  border-radius: 6px;
`;
modal.appendChild(modalText);

// Close modal
modal.addEventListener("click", () => {
  modal.style.display = "none";
  modalImg.src = "";
  modalText.textContent = "";
});

// Image click to open modal
photoDivs.forEach((div) => {
  div.addEventListener("click", () => {
    const index = parseInt(div.getAttribute("data-index"));
    modalImg.src = photoUrls[index];
    modalText.textContent = photoDescriptions[index];
    modal.style.display = "flex";
  });
});

// Achievements Section JS ===================================

// ===================================================================
// ACHIEVEMENTS SECTION JS (DEFINITIVE - All variables namespaced)
// ===================================================================

const achieveData = [
  { //1st achievement
    images: [
      "assets/achievements_img/1_1.webp",
      "assets/achievements_img/1_2.webp",
      "assets/achievements_img/1_3.webp"
    ],
    title: "Training Programme for MBKs(Master Book Keepers) 2024",
    description: "“Our institute hosted a Training Programme for MBKs (Master Book Keepers) under Odisha Livelihoods Mission, focusing on bookkeeping, auditing, and financial management. The programme strengthened the capacity of participants to support SHGs and GPLFs through transparent and sustainable practices.”"
  },
  { //2nd achievement
    images: [
      "assets/achievements_img/2_1.webp",
      "assets/achievements_img/2_2.webp",
      "assets/achievements_img/2_3.webp"
    ],
    title: "Orientation Program on Career Opportunities at Laxmi Narayan Degree College, Kodala.",
    description: "“Our institute organized an Orientation Program on Career Opportunities in 21st Century Digital Skills, sponsored by OKCL, at Laxmi Narayan Degree College, Kodala. The session highlighted the importance of emerging technologies and equipped students with insights into digital competencies and career prospects in the evolving job market.”"
  },
  { //3rd achievemwebp
    images: [
      "assets/achievements_img/3_1.webp",
      "assets/achievements_img/3_2.webp",
      "assets/achievements_img/3_3.webp"
    ],
    title: "Orientation Program on Career Opportunities at Laxmi Narayan Higher Secondary School, Kodala.",
    description: "“An Orientation Program on Career Opportunities in 21st Century Digital Skills was conducted, sponsored by OKCL, at Laxmi Narayan Higher Secondary School, Kodala. The session underlined the vital role of computer literacy at the higher secondary stage as the groundwork for higher education and future careers as today's market skills are very necessary.”"
  },
  { //4th achievement
    images: [
      "assets/achievements_img/4_1.webp",
      "assets/achievements_img/4_2.webp",
      "assets/achievements_img/4_3.webp"
    ],
    title: "Completion and Certificate Distribution for MBKs(Master Book Keepers) 2024",
    description: "“Our institute successfully completed the Training Programme for MBKs (Master Book Keepers) under Odisha Livelihoods Mission, culminating in a certificate distribution ceremony. The event recognized participants’ achievement in enhancing their skills in bookkeeping, auditing, and financial management.”"
  },
  { //5th achievement
    images: [
      "assets/achievements_img/5_1.webp",
      "assets/achievements_img/5_2.webp",
      "assets/achievements_img/5_3.webp"
    ],
    title: "Orientation Program on Career Opportunities at Several Schools in our locality.",
    description: "“An Orientation Program on Career Opportunities in 21st Century Digital Skills was organized, sponsored by OKCL, at local schools. The program highlighted that for school students, computer knowledge is no longer optional but a fundamental requirement, as it forms the base for their higher education and future career choices...."
  },
  { //6th achievement
    images: [
      "assets/achievements_img/6_1.webp",
      "assets/achievements_img/6_2.webp",
      "assets/achievements_img/6_3.webp"
    ],
    title: "We continued our Orientation program in some other Schools.",
    description: "... It was emphasized that education in the present era remains incomplete without digital literacy, as every subject and stream now integrates technology in some form. Acquiring IT skills at an early stage not only builds a strong foundation for academics but also enhances problem-solving, creativity, and adaptability.”"
  },
  { //7th achievement
    images: [
      "assets/achievements_img/7_1.webp",
      "assets/achievements_img/7_2.webp",
      "assets/achievements_img/7_3.webp"
    ],
    title: "Training on Skill Developement for CRCCs at DIET, Khalikote, Ganjam.",
    description: "“A skill development training on modern IT competencies was held for CRCCs at District Institute of Education & Training, Khalikote, Ganjam. The program equipped coordinators with digital tools and methodologies to strengthen academic support and promote technology-driven learning across schools. It further enhanced their capacity to guide teachers in integrating IT skills into classroom practices.”"
  },
  { //8th achievement
    images: [
      "assets/achievements_img/8_1.webp",
      "assets/achievements_img/8_2.webp",
      "assets/achievements_img/8_3.webp"
    ],
    title: "The Learning Recovery Programme (LRP)",
    description: "“The Learning Recovery Programme (LRP), launched by OSEPA, provided training to teachers across Odisha to bridge learning gaps caused by the pandemic. Through the 100-day curriculum in core subjects, teachers were equipped with tools and strategies to deliver focused remedial instruction and support accelerated student learning. The initiative strengthened classroom practices and ensured students regained foundational competencies essential for higher learning.”"
  },
  {  //9th achievement
    images: [
      "assets/achievements_img/9_1.webp",
      "assets/achievements_img/9_2.webp",
      "assets/achievements_img/9_3.webp"
    ],
    title: "High School Smart Panel Training Programme for Teachers",
    description: "“A comprehensive training on the use of Smart Panels was conducted for teachers across government high schools in Odisha following the rollout of smart classrooms. The program familiarized educators with operating the interactive panels and associated digital tools to enable effective, technology-driven teaching. As a result, teachers gained confidence and competence in integrating smart classroom infrastructure into daily instruction, enriching student learning experiences.”"
  },
  { //10th achievement
    images: [
      "assets/achievements_img/10_1.webp",
      "assets/achievements_img/10_2.webp",
      "assets/achievements_img/10_3.webp"
    ],
    title: "PMKVY Training Programme",
    description: "“The Pradhan Mantri Kaushal Vikas Yojana (PMKVY) training program was conducted in our institute to provide industry-relevant skills to youth. The initiative offered government-certified training modules aimed at enhancing employability and recognizing prior learning. Through this program, participants gained valuable certifications that support better career opportunities.”"
  },
  { //11th achievement
    images: [
      "assets/achievements_img/11_1.webp",
      "assets/achievements_img/11_2.webp",
      "assets/achievements_img/11_3.webp"
    ],
    title: "CSC–HDFC Block Level Workshop",
    description: "“A CSC–HDFC Block Level Workshop was conducted in our institute with a focus on business studies and financial awareness. The sessions highlighted the role of finance, digital banking, and Business Facilitator Agents in strengthening rural entrepreneurship. Through this workshop, participants gained practical insights into business operations and financial services to support local economic growth.”"
  },
  { //12th achievemwebp
    images: [
      "assets/achievements_img/12_1.webp",
      "assets/achievements_img/12_2.webp",
      "assets/achievements_img/12_3.webp"
    ],
    title: "Digital Awareness Programme under PMGDISHA",
    description: "“A Digital Awareness Programme under PMGDISHA (Pradhan Mantri Gramin Digital Saksharta Abhiyan) was carried out in Odisha to promote digital literacy among citizens aged 15 to 60 years. As part of this initiative, our team visited several schools and local communities to register people and create awareness about basic computer usage, online services, and digital empowerment. The programme helped participants gain confidence in using digital tools and contributed to building an inclusive digital society.”"
  },
  { //13th achievement
    images: [
      "assets/achievements_img/13_1.webp",
      "assets/achievements_img/13_2.webp",
      "assets/achievements_img/13_3.webp"
    ],
    title: "Solo Quiz Competitions in Schools",
    description: "“Solo quiz competitions, organized by OKCL, were conducted across several schools to test students’ individual knowledge of digital literacy and 21st-century skills. Participants engaged in a challenging format that encouraged critical thinking and personal achievement. Certificates were awarded to high-performing individuals to recognize their accomplishments and motivate further learning.”"
  },
  { //14th achievement
    images: [
      "assets/achievements_img/14_1.webp",
      "assets/achievements_img/14_2.webp",
      "assets/achievements_img/14_3.webp"
    ],
    title: "Team Quiz Competitions in Schools",
    description: "“Also like solo, team quiz competitions were hosted by OKCL, brought together student teams from multiple schools to collaboratively answer questions on digital awareness and modern IT skills. This format fostered teamwork, communication, and peer learning while reinforcing key subject knowledge. Teams that excelled received certificates, celebrating their collective effort and success.”"
  },
  { //15th achievement
    images: [
      "assets/achievements_img/15_1.webp",
      "assets/achievements_img/15_2.webp",
      "assets/achievements_img/15_3.webp"
    ],
    title: "Achievements and Recognition by OKCL for GICS",
    description: "“GICS has received consistent acknowledgement and recognition from OKCL for its outstanding performance in digital skill development initiatives. The institute has been appreciated for its strong student participation, high pass percentages, and effective implementation of training programs. These awards highlight GICS’s commitment to excellence in building digital competencies and empowering youth for future opportunities.”"
  }
];

let achieveCurrentSetIndex = 0;
let achieveActiveTimers = [];

function renderAchieveSection() {
  const achieveContainer = document.getElementById("achievementBody");
  achieveActiveTimers.forEach((timer) => clearInterval(timer));
  achieveActiveTimers = [];
  achieveContainer.classList.add("fade");
  setTimeout(() => {
    achieveContainer.innerHTML = "";
    const achieveStartIndex = achieveCurrentSetIndex * 3;
    const achieveCurrentSet = achieveData.slice(
      achieveStartIndex,
      achieveStartIndex + 3
    );
    achieveCurrentSet.forEach((achievement) => {
      achieveContainer.appendChild(createAchieveBox(achievement));
    });
    initAchieveCarousels();
    setTimeout(() => achieveContainer.classList.remove("fade"), 100);
  }, 300);
}

function createAchieveBox(achievement) {
  const achieveBox = document.createElement("div");
  achieveBox.classList.add("achievement-box");
  const achievePictureContainer = document.createElement("div");
  achievePictureContainer.classList.add("achievement-pictures");
  achievement.images.forEach((imgUrl, index) => {
    const achievePhoto = document.createElement("div");
    achievePhoto.classList.add("achievement-photo");
    if (index === 0) achievePhoto.classList.add("active");
    achievePhoto.style.backgroundImage = `url(${imgUrl})`;
    achievePhoto.addEventListener("click", () => openAchieveModal(imgUrl));
    achievePictureContainer.appendChild(achievePhoto);
  });
  const achievePrevBtn = document.createElement("button");
  achievePrevBtn.classList.add("achieve-carousel-btn", "prev");
  achievePrevBtn.innerHTML = "&#10094;";
  achievePictureContainer.appendChild(achievePrevBtn);
  const achieveNextBtn = document.createElement("button");
  achieveNextBtn.classList.add("achieve-carousel-btn", "next");
  achieveNextBtn.innerHTML = "&#10095;";
  achievePictureContainer.appendChild(achieveNextBtn);
  const achieveInfo = document.createElement("div");
  achieveInfo.classList.add("achievement-info");
  achieveInfo.innerHTML = `<h3>${achievement.title}</h3><p>${achievement.description}</p>`;
  achieveBox.appendChild(achievePictureContainer);
  achieveBox.appendChild(achieveInfo);
  return achieveBox;
}

function initAchieveCarousels() {
  const allAchievePictureContainers = document.querySelectorAll(
    ".achievement-pictures"
  );
  allAchievePictureContainers.forEach((achieveContainer) => {
    let achieveCurrentImageIndex = 0;
    const achievePhotos =
      achieveContainer.querySelectorAll(".achievement-photo");
    const achieveNavPrevBtn = achieveContainer.querySelector(
      ".achieve-carousel-btn.prev"
    );
    const achieveNavNextBtn = achieveContainer.querySelector(
      ".achieve-carousel-btn.next"
    );
    if (achievePhotos.length <= 1) return;
    const achieveShowImage = (index) => {
      achievePhotos.forEach((p) => p.classList.remove("active"));
      achievePhotos[index].classList.add("active");
    };
    let achieveTimer = setInterval(() => {
      achieveCurrentImageIndex =
        (achieveCurrentImageIndex + 1) % achievePhotos.length;
      achieveShowImage(achieveCurrentImageIndex);
    }, 10000);
    achieveActiveTimers.push(achieveTimer);
    achieveNavNextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      clearInterval(achieveTimer);
      achieveCurrentImageIndex =
        (achieveCurrentImageIndex + 1) % achievePhotos.length;
      achieveShowImage(achieveCurrentImageIndex);
    });
    achieveNavPrevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      clearInterval(achieveTimer);
      achieveCurrentImageIndex =
        (achieveCurrentImageIndex - 1 + achievePhotos.length) %
        achievePhotos.length;
      achieveShowImage(achieveCurrentImageIndex);
    });
  });
}

(function setupAchieveModal() {
  const achieveModal = document.createElement("div");
  achieveModal.id = "gics-achievement-modal";
  achieveModal.style.cssText = `position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.85); display: none; justify-content: center; align-items: center; z-index: 5000; cursor: pointer;`;
  const achieveModalImg = document.createElement("img");
  achieveModalImg.style.cssText = `max-width: 90%; max-height: 90%; border-radius: 10px; box-shadow: 0 0 20px black;`;
  achieveModal.appendChild(achieveModalImg);
  achieveModal.addEventListener("click", () => {
    achieveModal.style.display = "none";
  });
  document.body.appendChild(achieveModal);
})();

function openAchieveModal(imgUrl) {
  const achieveModal = document.getElementById("gics-achievement-modal");
  achieveModal.querySelector("img").src = imgUrl;
  achieveModal.style.display = "flex";
}

renderAchieveSection();

setInterval(() => {
  achieveCurrentSetIndex =
    (achieveCurrentSetIndex + 1) % (achieveData.length / 3);
  renderAchieveSection();
}, 30000);



// Student reviews JS ===================================

// Student Reviews Videos (Story-like) with Play/Pause button
const srVideos = document.querySelectorAll(".review-video");
const srProgressBarsContainer = document.getElementById("progressBars");
const srTapLeft = document.querySelector(".tap-left");
const srTapRight = document.querySelector(".tap-right");
const srPlayPauseBtn = document.getElementById("playPauseBtn");

let srCurrentIndex = 0;
let srIsPlaying = false;

// Create progress bars dynamically
srVideos.forEach(() => {
  const srBar = document.createElement("div");
  srBar.classList.add("progress-bar");
  const srFill = document.createElement("div");
  srFill.classList.add("progress-bar-fill");
  srBar.appendChild(srFill);
  srProgressBarsContainer.appendChild(srBar);
});

const srProgressFills = document.querySelectorAll(".progress-bar-fill");

function srShowVideo(index) {
  srVideos.forEach((vid, i) => {
    vid.pause();
    vid.classList.remove("active");
    if (i > index) {
      vid.currentTime = 0;
      srProgressFills[i].style.width = "0%";
    }
  });

  srVideos[index].classList.add("active");
  srPlayPauseBtn.textContent = srIsPlaying ? "⏸" : "▶";
}

function srPlayCurrentVideo() {
  const activeVid = srVideos[srCurrentIndex];
  const fill = srProgressFills[srCurrentIndex];

  if (!activeVid) return;

  activeVid.play();
  srIsPlaying = true;
  srPlayPauseBtn.textContent = "⏸";

  let remaining = activeVid.duration - activeVid.currentTime;
  fill.style.transition = `width ${remaining}s linear`;
  fill.style.width = "100%";

  activeVid.onended = () => {
    fill.style.transition = "none";
    fill.style.width = "100%";
    if (srCurrentIndex < srVideos.length - 1) {
      srCurrentIndex++;
      srShowVideo(srCurrentIndex);
      srPlayCurrentVideo(); // auto continue next video
    } else {
      srIsPlaying = false;
      srPlayPauseBtn.textContent = "▶";
    }
  };
}

function srPauseCurrentVideo() {
  const activeVid = srVideos[srCurrentIndex];
  if (!activeVid) return;
  activeVid.pause();
  srIsPlaying = false;
  srPlayPauseBtn.textContent = "▶";

  // freeze progress bar
  const fill = srProgressFills[srCurrentIndex];
  const percent = (activeVid.currentTime / activeVid.duration) * 100;
  fill.style.transition = "none";
  fill.style.width = `${percent}%`;
}

// Toggle Play / Pause
function srTogglePlayPause() {
  if (srIsPlaying) {
    srPauseCurrentVideo();
  } else {
    srPlayCurrentVideo();
  }
}

// Start with first video paused
srShowVideo(srCurrentIndex);

// Left tap
srTapLeft.addEventListener("click", () => {
  if (srCurrentIndex > 0) {
    srCurrentIndex--;
    srShowVideo(srCurrentIndex);
    if (srIsPlaying) srPlayCurrentVideo();
  }
});

// Right tap
srTapRight.addEventListener("click", () => {
  if (srCurrentIndex < srVideos.length - 1) {
    srCurrentIndex++;
    srShowVideo(srCurrentIndex);
    if (srIsPlaying) srPlayCurrentVideo();
  }
});

// Play/Pause Button
srPlayPauseBtn.addEventListener("click", srTogglePlayPause);

// Google Reviews Integration JS ===================================

const reviewsTrack = document.querySelector(".reviews-track");
const reviewCards = document.querySelectorAll(".review-card");

let currentReviewIndex = 0;

function showNextReview() {
  currentReviewIndex = (currentReviewIndex + 1) % reviewCards.length;
  reviewsTrack.style.transform = `translateX(-${currentReviewIndex * 100}%)`;
}

// Auto slide every 5s
setInterval(showNextReview, 2000);
// ===================================

// ---------- make course visible count dynamic ----------
function getVisibleCourseCards() {
  if (window.innerWidth <= 970) return 1; // force 1 card on mobile
  return 4; // desktop default
}

function getMaxScrollIndex() {
  const totalCards = document.querySelectorAll(".courses-card").length;
  const visibleCards = getVisibleCourseCards();
  return Math.max(0, totalCards - visibleCards);
}

window.addEventListener("resize", () => {
  const maxIndex = getMaxScrollIndex();
  if (currentCourseScrollIndex > maxIndex) currentCourseScrollIndex = maxIndex;
  courseSliderContainer.scrollLeft =
    currentCourseScrollIndex * getCardScrollAmount();
});

// ---------- add swipe helper ----------
function addSwipe(elem, onLeftSwipe, onRightSwipe) {
  if (!elem) return;
  let startX = 0,
    startY = 0;
  elem.addEventListener(
    "touchstart",
    (e) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    },
    { passive: true }
  );

  elem.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) onLeftSwipe();
        else onRightSwipe();
      }
    },
    { passive: true }
  );
}

// wire home carousel swipe
const carouselContainerEl = document.querySelector(".carousel_image_section");
addSwipe(
  carouselContainerEl,
  () => {
    nextSlide();
    resetCarouselInterval();
  },
  () => {
    prevSlide();
    resetCarouselInterval();
  }
);

// wire course carousel swipe
addSwipe(
  courseSliderContainer,
  () => {
    const maxIndex = getMaxScrollIndex();
    if (currentCourseScrollIndex >= maxIndex) currentCourseScrollIndex = 0;
    else currentCourseScrollIndex++;
    courseSliderContainer.scrollLeft =
      currentCourseScrollIndex * getCardScrollAmount();
  },
  () => {
    const maxIndex = getMaxScrollIndex();
    if (currentCourseScrollIndex <= 0) currentCourseScrollIndex = maxIndex;
    else currentCourseScrollIndex--;
    courseSliderContainer.scrollLeft =
      currentCourseScrollIndex * getCardScrollAmount();
  }
);

// Footer JS ===================================
document.getElementById("year").textContent = new Date().getFullYear();

// Contact Us Button JS ===================================

// Elements
const contactModal = document.getElementById("contactModal");
const contactButton = document.querySelector(".contact-btn"); // Button in navbar
const closeBtn = document.querySelector(".close-btn");

// Open modal
contactButton.addEventListener("click", () => {
  contactModal.style.display = "flex";
});

// Close modal
closeBtn.addEventListener("click", () => {
  contactModal.style.display = "none";
});

// Close when clicking outside the box
window.addEventListener("click", (e) => {
  if (e.target === contactModal) {
    contactModal.style.display = "none";
  }
});