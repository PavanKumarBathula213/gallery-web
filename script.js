// State management
let currentPage = 0;
const totalPages = 4;

// DOM Elements
const pages = document.querySelectorAll('.page');
const navBtns = document.querySelectorAll('.nav-btn');
const parallaxLayers = document.querySelectorAll('.parallax-bg');

// Event Listeners
navBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const pageIndex = parseInt(e.target.dataset.page);
        navigateToPage(pageIndex);
    });
});

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' && currentPage > 0) {
        navigateToPage(currentPage - 1);
    } else if (e.key === 'ArrowRight' && currentPage < totalPages - 1) {
        navigateToPage(currentPage + 1);
    }
});

// Parallax Effect on Mouse Move
document.addEventListener('mousemove', (e) => {
    const xPercent = (e.clientX / window.innerWidth) * 2 - 1;
    const yPercent = (e.clientY / window.innerHeight) * 2 - 1;

    const currentPageElement = document.querySelector('.page-active');
    const layers = currentPageElement?.querySelectorAll('.parallax-bg');

    if (layers) {
        layers.forEach((layer, index) => {
            const depth = (index + 1) * 0.03;
            const xMove = xPercent * depth * 50;
            const yMove = yPercent * depth * 50;
            
            layer.style.transform = `translate(${xMove}px, ${yMove}px)`;
        });
    }
});

// Parallax Effect on Scroll
document.addEventListener('scroll', () => {
    const currentPageElement = document.querySelector('.page-active');
    if (!currentPageElement) return;

    const scrollPercent = window.scrollY / window.innerHeight;
    const layers = currentPageElement.querySelectorAll('.parallax-bg');

    layers.forEach((layer, index) => {
        const speed = (index + 1) * 0.2;
        layer.style.transform = `translateY(${scrollPercent * 50 * speed}px)`;
    });
}, { passive: true });

// Navigate to Page Function
function navigateToPage(pageIndex) {
    if (pageIndex === currentPage) return;

    // Remove active class from current page
    pages[currentPage].classList.remove('page-active');
    navBtns[currentPage].classList.remove('active');

    // Set new current page
    currentPage = pageIndex;

    // Add active class to new page
    pages[currentPage].classList.add('page-active');
    navBtns[currentPage].classList.add('active');

    // Trigger animation for new page content
    const content = pages[currentPage].querySelector('.content');
    if (content) {
        content.style.animation = 'none';
        setTimeout(() => {
            content.style.animation = '';
        }, 10);
    }
}

// Smooth Scroll Behavior
document.addEventListener('wheel', (e) => {
    // Optional: Add custom scroll behavior or prevent default for pages
}, { passive: true });

// Touch Navigation for Mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, false);

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, false);

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0 && currentPage < totalPages - 1) {
            // Swiped left, go to next page
            navigateToPage(currentPage + 1);
        } else if (diff < 0 && currentPage > 0) {
            // Swiped right, go to previous page
            navigateToPage(currentPage - 1);
        }
    }
}

// Animation on Photo Hover
const photoItems = document.querySelectorAll('.photo-item');
photoItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.animation = 'none';
        setTimeout(() => {
            this.style.animation = '';
        }, 10);
    });
});

// Initialize
console.log('Photo Gallery Loaded!');
console.log('Use arrow keys to navigate pages or click the navigation buttons');
console.log('Move your mouse for parallax effect');
console.log('Swipe on mobile to change pages');
