
let currentLanguage = 'en';


const internships = {
    en: [
        {
            title: "Data Analyst - Ministry of Education",
            eligibility: "B.Tech/M.Tech in CS/IT",
            duration: "6 months",
            stipend: "₹15,000/month",
            description: "Analyze educational data and create insights"
        },
        {
            title: "Policy Research - NITI Aayog",
            eligibility: "MBA/MA in Economics",
            duration: "8 months", 
            stipend: "₹20,000/month",
            description: "Research and draft policy recommendations"
        },
        {
            title: "Digital Marketing - Ministry of Tourism",
            eligibility: "BBA/MBA Marketing",
            duration: "4 months",
            stipend: "₹12,000/month",
            description: "Promote tourism through digital channels"
        },
        {
            title: "Software Developer - Ministry of Electronics & IT",
            eligibility: "B.Tech/M.Tech CS/IT",
            duration: "12 months",
            stipend: "₹25,000/month",
            description: "Develop government digital solutions"
        },
        {
            title: "Financial Analyst - Ministry of Finance",
            eligibility: "B.Com/M.Com/MBA Finance",
            duration: "6 months",
            stipend: "₹18,000/month",
            description: "Analyze budget and financial policies"
        },
        {
            title: "Content Writer - Ministry of Information",
            eligibility: "BA/MA English/Journalism",
            duration: "3 months",
            stipend: "₹10,000/month",
            description: "Create content for government communications"
        }
    ],
    hi: [
        {
            title: "डेटा विश्लेषक - शिक्षा मंत्रालय",
            eligibility: "बी.टेक/एम.टेक सीएस/आईटी",
            duration: "6 महीने",
            stipend: "₹15,000/माह",
            description: "शैक्षिक डेटा का विश्लेषण और अंतर्दृष्टि बनाना"
        },
        {
            title: "नीति अनुसंधान - नीति आयोग",
            eligibility: "एमबीए/एमए अर्थशास्त्र",
            duration: "8 महीने",
            stipend: "₹20,000/माह",
            description: "नीति सिफारिशों का अनुसंधान और मसौदा तैयार करना"
        },
        {
            title: "डिजिटल मार्केटिंग - पर्यटन मंत्रालय",
            eligibility: "बीबीए/एमबीए मार्केटिंग",
            duration: "4 महीने",
            stipend: "₹12,000/माह",
            description: "डिजिटल चैनलों के माध्यम से पर्यटन को बढ़ावा देना"
        }
    ]
};



// Counter Animation Function
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current).toLocaleString();
    }, 20);
}

// Intersection Observer for Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Trigger counter animations
                const counters = entry.target.querySelectorAll('.counter');
                counters.forEach(counter => {
                    const target = parseInt(counter.getAttribute('data-target'));
                    animateCounter(counter, target);
                });
                
                // Add visible class for CSS animations
                entry.target.classList.add('animate-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe the about PM internship section
    const aboutSection = document.getElementById('about-pm-internship');
    if (aboutSection) {
        observer.observe(aboutSection);
    }
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    loadInternships();
    setupEventListeners();
    initScrollAnimations();
});

// Event listeners
function setupEventListeners() {
    // Dark mode toggle
    document.getElementById('darkModeToggle').addEventListener('click', toggleDarkMode);
    
    // Language toggle
    document.getElementById('languageToggle').addEventListener('change', changeLanguage);
    

    
    // Mobile menu
    // document.getElementById('mobileMenu').addEventListener('click', toggleMobileMenu);
    
    // Sign-in button is handled by final-auth.js
    
    // Smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// Dark mode functionality
function toggleDarkMode() {
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('darkMode', document.documentElement.classList.contains('dark'));
}

// Load dark mode preference
if (localStorage.getItem('darkMode') === 'true') {
    document.documentElement.classList.add('dark');
}

// Language functionality
function changeLanguage() {
    currentLanguage = document.getElementById('languageToggle').value;
    updateLanguage();
    loadInternships();
    localStorage.setItem('language', currentLanguage);
}

function updateLanguage() {
    document.querySelectorAll('[data-en]').forEach(element => {
        const text = element.getAttribute(`data-${currentLanguage}`);
        if (text) {
            element.textContent = text;
        }
    });
}

// Load language preference
const savedLanguage = localStorage.getItem('language');
if (savedLanguage) {
    currentLanguage = savedLanguage;
    document.getElementById('languageToggle').value = currentLanguage;
    updateLanguage();
}

// Mobile menu toggle
// function toggleMobileMenu() {
//     // Simple mobile menu implementation
//     const nav = document.querySelector('nav');
//     nav.classList.toggle('mobile-open');
// }

// Load internships
function loadInternships() {
    const grid = document.getElementById('internshipGrid');
    const internshipList = internships[currentLanguage];
    
    grid.innerHTML = internshipList.map(internship => `
        <div class="bg-white dark:bg-secondary p-6 rounded-lg border border-gray-200 dark:border-gray-700 internship-card">
            <h3 class="text-lg font-semibold mb-3">${internship.title}</h3>
            <div class="space-y-2 text-sm text-gray-600 dark:text-gray-300 mb-4">
                <div class="flex items-center">
                    <i class="fas fa-graduation-cap w-4 mr-2 text-primary"></i>
                    <span>${internship.eligibility}</span>
                </div>
                <div class="flex items-center">
                    <i class="fas fa-clock w-4 mr-2 text-primary"></i>
                    <span>${internship.duration}</span>
                </div>
                <div class="flex items-center">
                    <i class="fas fa-rupee-sign w-4 mr-2 text-primary"></i>
                    <span class="font-medium">${internship.stipend}</span>
                </div>
            </div>
            <p class="text-sm text-gray-600 dark:text-gray-300 mb-4">${internship.description}</p>
            <button onclick="openApplicationModal('${internship.title}')" class="w-full bg-primary text-white py-2 px-4 rounded hover:bg-primary/90 transition-colors text-sm font-medium" 
                    data-en="Apply Now" data-hi="अभी आवेदन करें">
                ${currentLanguage === 'en' ? 'Apply Now' : 'अभी आवेदन करें'}
            </button>
        </div>
    `).join('');
}



// Scroll to internships section
function scrollToInternships() {
    document.getElementById('internships').scrollIntoView({ behavior: 'smooth' });
}

// Application Modal Functions
function openApplicationModal(internshipTitle) {
    // Check if user is authenticated
    if (!window.clerkAuth?.isSignedIn()) {
        alert('Please sign in to apply for internships.');
        if (window.clerkAuth) {
            document.getElementById('sign-in-btn').click();
        }
        return;
    }
    
    document.getElementById('applicationModal').classList.remove('hidden');
    document.getElementById('applicationTitle').textContent = `Apply for: ${internshipTitle}`;
    document.body.style.overflow = 'hidden';
}

function closeApplicationModal() {
    document.getElementById('applicationModal').classList.add('hidden');
    document.getElementById('applicationForm').reset();
    document.body.style.overflow = 'auto';
}

function showSuccessNotification() {
    const notification = document.getElementById('successNotification');
    notification.classList.remove('hidden');
    setTimeout(() => {
        notification.classList.add('hidden');
    }, 5000);
}

// Form submission handler
document.addEventListener('DOMContentLoaded', function() {
    const applicationForm = document.getElementById('applicationForm');
    if (applicationForm) {
        applicationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simulate form submission
            setTimeout(() => {
                closeApplicationModal();
                showSuccessNotification();
            }, 1000);
        });
    }
});

// Help Section Functions
function toggleHelpSection(sectionId) {
    const section = document.getElementById(sectionId);
    const arrow = document.getElementById(`arrow-${sectionId}`);
    
    // Hide all other sections
    document.querySelectorAll('.help-content').forEach(content => {
        if (content.id !== sectionId) {
            content.classList.add('hidden');
        }
    });
    
    // Reset all arrows
    document.querySelectorAll('[id^="arrow-"]').forEach(arr => {
        arr.style.transform = 'rotate(0deg)';
    });
    
    // Toggle current section
    if (section.classList.contains('hidden')) {
        section.classList.remove('hidden');
        arrow.style.transform = 'rotate(180deg)';
        
        // Smooth scroll to section
        setTimeout(() => {
            section.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
    } else {
        section.classList.add('hidden');
        arrow.style.transform = 'rotate(0deg)';
    }
}

function toggleFAQ(faqId) {
    const faq = document.getElementById(faqId);
    const arrow = document.getElementById(`faq-arrow-${faqId.slice(-1)}`);
    
    if (faq.classList.contains('hidden')) {
        faq.classList.remove('hidden');
        arrow.style.transform = 'rotate(180deg)';
    } else {
        faq.classList.add('hidden');
        arrow.style.transform = 'rotate(0deg)';
    }
}

// Minimal CSS for clean design
const style = document.createElement('style');
style.textContent = `
    .streamlit-container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 1rem;
    }
    
    .help-icon {
        transition: all 0.3s ease;
    }
    
    .help-card:hover .help-icon {
        transform: scale(1.1) rotate(5deg);
    }
    
    .help-content {
        animation: slideDown 0.3s ease-out;
    }
    
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .faq-answer {
        animation: fadeIn 0.3s ease-out;
    }
    
    @keyframes fadeIn {
        from {
            opacity: 0;
            max-height: 0;
        }
        to {
            opacity: 1;
            max-height: 200px;
        }
    }
`;
document.head.appendChild(style);