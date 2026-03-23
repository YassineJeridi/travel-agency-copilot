// ================================
// Global Variables
// ================================
let currentSlide = 0;
const heroSlides = [
    {
        image: 'https://images.unsplash.com/photo-1591825729269-caeb344f6df2?w=1920',
        title: 'Discover the Magic of Tunisia',
        subtitle: 'From Sahara Deserts to Mediterranean Coastlines'
    },
    {
        image: 'https://images.unsplash.com/photo-1583036691658-125d7d9537bc?w=1920',
        title: 'Explore Ancient Carthage',
        subtitle: 'Walk Through 3000 Years of History'
    },
    {
        image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1920',
        title: 'Sahara Desert Adventures',
        subtitle: 'Experience the Golden Dunes of Tunisia'
    }
];

// ================================
// Page Load
// ================================
window.addEventListener('load', () => {
    // Hide loader
    setTimeout(() => {
        document.getElementById('loader').classList.add('hidden');
    }, 1500);
    
    // Load data
    loadDestinations();
    loadPackages();
    
    // Initialize animations
    initAnimations();
});

// ================================
// Navigation
// ================================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Show/hide scroll to top button
    const scrollTop = document.getElementById('scrollTop');
    if (window.scrollY > 500) {
        scrollTop.classList.add('visible');
    } else {
        scrollTop.classList.remove('visible');
    }
});

// Hamburger menu
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// Smooth scroll for nav links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
            navMenu.classList.remove('active');
        }
    });
});

// ================================
// Search Modal
// ================================
const searchBtn = document.getElementById('searchBtn');
const searchModal = document.getElementById('searchModal');
const closeSearch = document.getElementById('closeSearch');

searchBtn.addEventListener('click', () => {
    searchModal.classList.add('active');
});

closeSearch.addEventListener('click', () => {
    searchModal.classList.remove('active');
});

searchModal.addEventListener('click', (e) => {
    if (e.target === searchModal) {
        searchModal.classList.remove('active');
    }
});

// ================================
// Hero Slider
// ================================
function updateHeroSlide() {
    const slide = document.querySelector('.hero-slide');
    const slideData = heroSlides[currentSlide];
    
    slide.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('${slideData.image}')`;
    slide.querySelector('.hero-title').textContent = slideData.title;
    slide.querySelector('.hero-subtitle').textContent = slideData.subtitle;
}

document.querySelector('.hero-next').addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % heroSlides.length;
    updateHeroSlide();
});

document.querySelector('.hero-prev').addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + heroSlides.length) % heroSlides.length;
    updateHeroSlide();
});

// Auto-advance slides
setInterval(() => {
    currentSlide = (currentSlide + 1) % heroSlides.length;
    updateHeroSlide();
}, 8000);

// ================================
// Load Destinations
// ================================
async function loadDestinations() {
    try {
        const response = await fetch('destinations.json');
        const destinations = await response.json();
        
        const grid = document.getElementById('destinationsGrid');
        grid.innerHTML = '';
        
        destinations.forEach(dest => {
            const card = createDestinationCard(dest);
            grid.appendChild(card);
        });
        
        // Add animation on scroll
        observeElements('.destination-card');
    } catch (error) {
        console.error('Error loading destinations:', error);
    }
}

function createDestinationCard(dest) {
    const card = document.createElement('div');
    card.className = 'destination-card';
    card.innerHTML = `
        <div class="destination-image">
            <img src="${dest.image}" alt="${dest.name}">
            <div class="destination-badge">${dest.badge}</div>
        </div>
        <div class="destination-content">
            <div class="destination-header">
                <div>
                    <h3 class="destination-title">${dest.name}</h3>
                    <div class="destination-location">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${dest.location}</span>
                    </div>
                </div>
                <div class="destination-rating">
                    <i class="fas fa-star"></i>
                    <span>${dest.rating}</span>
                </div>
            </div>
            <p class="destination-description">${dest.description}</p>
            <div class="destination-footer">
                <div class="destination-price">
                    From <span>$${dest.price}</span>
                </div>
                <button class="btn-view">View Details</button>
            </div>
        </div>
    `;
    return card;
}

// ================================
// Load Packages
// ================================
async function loadPackages() {
    try {
        const response = await fetch('packages.json');
        const packages = await response.json();
        
        const grid = document.getElementById('packagesGrid');
        displayPackages(packages, grid);
        
        // Filter functionality
        setupPackageFilters(packages, grid);
        
        // Add animation on scroll
        observeElements('.package-card');
    } catch (error) {
        console.error('Error loading packages:', error);
    }
}

function displayPackages(packages, grid) {
    grid.innerHTML = '';
    packages.forEach(pkg => {
        const card = createPackageCard(pkg);
        grid.appendChild(card);
    });
}

function createPackageCard(pkg) {
    const card = document.createElement('div');
    card.className = 'package-card';
    card.dataset.category = pkg.category;
    card.innerHTML = `
        <div class="package-image">
            <img src="${pkg.image}" alt="${pkg.title}">
            <div class="package-tag">${pkg.tag}</div>
        </div>
        <div class="package-content">
            <h3 class="package-title">${pkg.title}</h3>
            <div class="package-features">
                <div class="package-feature">
                    <i class="fas fa-clock"></i>
                    <span>${pkg.duration}</span>
                </div>
                <div class="package-feature">
                    <i class="fas fa-users"></i>
                    <span>${pkg.groupSize}</span>
                </div>
                <div class="package-feature">
                    <i class="fas fa-map-marked-alt"></i>
                    <span>${pkg.destinations} Destinations</span>
                </div>
            </div>
            <p class="package-description">${pkg.description}</p>
            <div class="package-footer">
                <div class="package-price">
                    <span>$${pkg.price}</span> / person
                </div>
                <button class="btn-primary">Book Now</button>
            </div>
        </div>
    `;
    return card;
}

function setupPackageFilters(packages, grid) {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Filter packages
            const filter = btn.dataset.filter;
            const filteredPackages = filter === 'all' 
                ? packages 
                : packages.filter(pkg => pkg.category === filter);
            
            displayPackages(filteredPackages, grid);
            observeElements('.package-card');
        });
    });
}

// ================================
// Scroll to Top
// ================================
document.getElementById('scrollTop').addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ================================
// Form Submissions
// ================================
// Newsletter form
const newsletterForm = document.querySelector('.newsletter-form');
newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = newsletterForm.querySelector('input').value;
    
    // Simulate subscription
    alert(`Thank you for subscribing! We'll send updates to ${email}`);
    newsletterForm.reset();
});

// Contact form
const contactForm = document.querySelector('.contact-form');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simulate form submission
    alert('Thank you for your message! We will get back to you soon.');
    contactForm.reset();
});

// Quick search form
const searchCard = document.querySelector('.search-card');
const searchSubmit = searchCard.querySelector('.btn-search-submit');
searchSubmit.addEventListener('click', (e) => {
    e.preventDefault();
    
    const destination = searchCard.querySelector('select').value;
    const checkIn = searchCard.querySelectorAll('input[type="date"]')[0].value;
    const checkOut = searchCard.querySelectorAll('input[type="date"]')[1].value;
    const travelers = searchCard.querySelectorAll('select')[1].value;
    
    if (!destination || !checkIn || !checkOut) {
        alert('Please fill in all required fields');
        return;
    }
    
    alert(`Searching for: ${destination}\nCheck-in: ${checkIn}\nCheck-out: ${checkOut}\nTravelers: ${travelers}`);
});

// ================================
// Animations
// ================================
function initAnimations() {
    // Fade in elements on scroll
    observeElements('.feature-card');
    observeElements('.testimonial-card');
}

function observeElements(selector) {
    const elements = document.querySelectorAll(selector);
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ================================
// Counter Animation for Stats
// ================================
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        // Format number
        let displayValue = Math.floor(current).toLocaleString();
        if (element.textContent.includes('%')) {
            displayValue += '%';
        } else if (element.textContent.includes('+')) {
            displayValue += '+';
        }
        element.textContent = displayValue;
    }, 16);
}

// Animate stats when they come into view
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statElements = entry.target.querySelectorAll('.stat h3');
            statElements.forEach(stat => {
                const target = parseInt(stat.textContent.replace(/[^0-9]/g, ''));
                animateCounter(stat, target);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const aboutStats = document.querySelector('.about-stats');
if (aboutStats) {
    statsObserver.observe(aboutStats);
}

// ================================
// Set minimum date for date inputs
// ================================
const dateInputs = document.querySelectorAll('input[type="date"]');
const today = new Date().toISOString().split('T')[0];
dateInputs.forEach(input => {
    input.setAttribute('min', today);
});

// ================================
// Testimonial Slider (Auto rotate)
// ================================
let testimonialIndex = 0;
const testimonialCards = document.querySelectorAll('.testimonial-card');

function rotateTestimonials() {
    if (testimonialCards.length > 0) {
        testimonialCards.forEach((card, index) => {
            card.style.order = ((index - testimonialIndex + testimonialCards.length) % testimonialCards.length).toString();
        });
        testimonialIndex = (testimonialIndex + 1) % testimonialCards.length;
    }
}

// Rotate testimonials every 5 seconds
setInterval(rotateTestimonials, 5000);

// ================================
// Add parallax effect to hero
// ================================
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const scrolled = window.pageYOffset;
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ================================
// Easter egg - Console message
// ================================
console.log('%c🌍 Welcome to Tunisia Travels! 🌍', 'color: #d4af37; font-size: 20px; font-weight: bold;');
console.log('%cLooking for a developer? Check out our team!', 'color: #1a5490; font-size: 14px;');