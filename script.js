// Wait for DOM and all resources to load
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 1000); // Small delay to show the loading animation
});

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-links a');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
navLinksItems.forEach(item => {
    item.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Active Navbar Links on Scroll
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navLinksItems.forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href').includes(current)) {
            a.classList.add('active');
        }
    });
});

// Scroll Reveal Animations
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const revealPoint = 150;

    revealElements.forEach(element => {
        const revealTop = element.getBoundingClientRect().top;
        if (revealTop < windowHeight - revealPoint) {
            element.classList.add('active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
// Trigger once on load
revealOnScroll();

// Contact Form Validation
const contactForm = document.getElementById('contactForm');
const fullName = document.getElementById('fullName');
const email = document.getElementById('email');
const message = document.getElementById('message');
const successMessage = document.getElementById('successMessage');

const showError = (input, message) => {
    const formGroup = input.parentElement;
    formGroup.classList.add('error');
};

const showSuccess = (input) => {
    const formGroup = input.parentElement;
    formGroup.classList.remove('error');
};

const checkEmail = (email) => {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(email.value.trim());
};

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    // Validate Name
    if (fullName.value.trim() === '') {
        showError(fullName);
        isValid = false;
    } else {
        showSuccess(fullName);
    }

    // Validate Email
    if (email.value.trim() === '') {
        showError(email);
        isValid = false;
    } else if (!checkEmail(email)) {
        showError(email);
        isValid = false;
    } else {
        showSuccess(email);
    }

    // Validate Message
    if (message.value.trim() === '') {
        showError(message);
        isValid = false;
    } else {
        showSuccess(message);
    }

    // If valid, show success message and send to WhatsApp
    if (isValid) {
        // --- WhatsApp Integration ---
        // سيتم وضع رقم هاتفك هنا (يجب أن يبدأ برمز الدولة، مثلاً 201xxxxxxxxx لمصر)
        const phoneNumber = '201026712842'; 
        
        // تجهيز الرسالة وتنسيقها
        const textMessage = `مرحباً يحيى،
أنا: ${fullName.value}
بريدي الإلكتروني: ${email.value}

رسالتي:
${message.value}`;
        
        // تحويل النص لصيغة يقبلها الرابط
        const encodedText = encodeURIComponent(textMessage);
        
        // فتح رابط واتساب في نافذة جديدة
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;
        window.open(whatsappUrl, '_blank');
        
        // إظهار رسالة النجاح في الموقع وإفراغ الحقول
        successMessage.style.display = 'flex';
        contactForm.reset();
        
        // إخفاء رسالة النجاح بعد 5 ثواني
        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 5000);
    }
});

// Portfolio Filtering
const filterBtns = document.querySelectorAll('.filter-btn');
const videoCards = document.querySelectorAll('.video-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        videoCards.forEach(card => {
            if (filterValue === 'all') {
                card.classList.remove('hide');
            } else {
                const categories = card.getAttribute('data-category').split(' ');
                if (categories.includes(filterValue)) {
                    card.classList.remove('hide');
                } else {
                    card.classList.add('hide');
                }
            }
        });
    });
});

// Dropdown toggle for mobile
const filterDropdownBtns = document.querySelectorAll('.filter-dropdown > .filter-btn');
const dropdownContents = document.querySelectorAll('.dropdown-content');

filterDropdownBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const dropdownContent = btn.nextElementSibling;
        
        // Close other dropdowns
        dropdownContents.forEach(content => {
            if (content !== dropdownContent) {
                content.classList.remove('show');
            }
        });

        dropdownContent.classList.toggle('show');
        e.stopPropagation();
    });
});

// Close dropdown when clicking outside
window.addEventListener('click', (e) => {
    dropdownContents.forEach(content => {
        if (content.classList.contains('show')) {
            content.classList.remove('show');
        }
    });
});
