document.addEventListener('DOMContentLoaded', () => {
    const langBtn = document.getElementById('lang-btn');
    const htmlTag = document.documentElement;
    const allTextElements = document.querySelectorAll('[data-ar][data-en]');
    const introScreen = document.getElementById('intro-screen');
    const mainHeroContent = document.querySelector('.main-hero-content');

    // Handle Language State
    let currentLang = localStorage.getItem('siteLang') || 'ar';
    applyLanguage(currentLang);

    function applyLanguage(lang) {
        if (lang === 'en') {
            htmlTag.setAttribute('lang', 'en');
            htmlTag.setAttribute('dir', 'ltr');
            if (langBtn) langBtn.textContent = 'العربية';
            allTextElements.forEach(el => el.textContent = el.getAttribute('data-en'));
        } else {
            htmlTag.setAttribute('lang', 'ar');
            htmlTag.setAttribute('dir', 'rtl');
            if (langBtn) langBtn.textContent = 'English';
            allTextElements.forEach(el => el.textContent = el.getAttribute('data-ar'));
        }
    }

    if (langBtn) {
        langBtn.addEventListener('click', () => {
            currentLang = currentLang === 'ar' ? 'en' : 'ar';
            localStorage.setItem('siteLang', currentLang);
            applyLanguage(currentLang);
        });
    }

    // Epic Intro Sequence (Only on index.html if intro-screen exists)
    if (introScreen) {
        // Prevent scrolling while intro is playing
        document.body.style.overflow = 'hidden';
        
        setTimeout(() => {
            introScreen.classList.add('intro-hidden');
            
            // Allow scrolling again
            setTimeout(() => {
                document.body.style.overflow = '';
                introScreen.style.display = 'none';
                if(mainHeroContent) {
                    mainHeroContent.classList.add('visible');
                }
            }, 1000); // Wait for fade out
        }, 3800); // 3.8s is the total time of the animations
    } else {
        // If no intro screen (e.g. on games.html), just show content if it has the class
        if(mainHeroContent) {
            mainHeroContent.classList.add('visible');
        }
    }

    // Header scroll effect
    const header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.style.background = 'rgba(5, 5, 5, 0.9)';
                header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.5)';
            } else {
                header.style.background = 'rgba(5, 5, 5, 0.3)';
                header.style.boxShadow = 'none';
            }
        });
    }

    // Mobile menu toggle
    const mobileMenu = document.getElementById('mobile-menu');
    const navbar = document.getElementById('navbar');
    
    if (mobileMenu && navbar) {
        mobileMenu.addEventListener('click', () => {
            navbar.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        });

        document.addEventListener('click', (e) => {
            if (!navbar.contains(e.target) && !mobileMenu.contains(e.target) && navbar.classList.contains('active')) {
                navbar.classList.remove('active');
                mobileMenu.classList.remove('active');
            }
        });
        
        const navLinks = navbar.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navbar.classList.remove('active');
                mobileMenu.classList.remove('active');
            });
        });
    }
});
