document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Navbar Effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('bg-off-white/90', 'backdrop-blur-md', 'shadow-sm');
            navbar.classList.remove('py-6');
            navbar.classList.add('py-4');
        } else {
            navbar.classList.remove('bg-off-white/90', 'backdrop-blur-md', 'shadow-sm');
            navbar.classList.remove('py-4');
            navbar.classList.add('py-6');
        }
    });

    // 2. Intersection Observer for Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: unobserve after animating once
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => observer.observe(el));

    // 3. Hero Particles Generation
    const particlesContainer = document.getElementById('particles');
    const numParticles = 15;

    for (let i = 0; i < numParticles; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Randomize size, position and duration
        const size = Math.random() * 3 + 2; // 2px to 5px
        const xPos = Math.random() * 100; // 0% to 100%
        const yPos = Math.random() * 100; // 0% to 100%
        const duration = Math.random() * 5 + 5; // 5s to 10s
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${xPos}%`;
        particle.style.top = `${yPos}%`;
        
        // Animate using Web Animations API
        particle.animate([
            { transform: 'translateY(0)', opacity: 0.2 },
            { transform: `translateY(-${Math.random() * 100 + 50}px)`, opacity: 0 }
        ], {
            duration: duration * 1000,
            iterations: Infinity,
            easing: 'linear'
        });

        particlesContainer.appendChild(particle);
    }

    // 4. Testimonial Carousel Logic
    const reviews = [
        {
            text: "Absolutely stunning craftsmanship. The frame elevated my wedding photo to a piece of art that commands the room.",
            author: "Eleanor V.",
            role: "Interior Designer"
        },
        {
            text: "The attention to detail and the quality of the materials are unmatched. A truly premium experience from start to finish.",
            author: "James M.",
            role: "Art Collector"
        },
        {
            text: "I ordered a custom walnut frame for a vintage poster. The result is breathtaking. Worth every penny.",
            author: "Sophia L.",
            role: "Verified Client"
        }
    ];

    let currentReview = 0;
    const reviewText = document.getElementById('review-text');
    const reviewAuthor = document.getElementById('review-author');
    const reviewRole = document.getElementById('review-role');
    const reviewContainer = document.getElementById('review-container');
    const dotsContainer = document.getElementById('review-dots');

    // Create dots
    reviews.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.classList.add('w-2', 'h-2', 'rounded-full', 'transition-all', 'duration-300', 'mx-1');
        if (index === 0) {
            dot.classList.add('bg-matte-gold', 'w-8');
        } else {
            dot.classList.add('bg-off-white/30');
        }
        
        dot.addEventListener('click', () => {
            currentReview = index;
            updateReview();
        });
        
        dotsContainer.appendChild(dot);
    });

    function updateReview() {
        // Fade out
        reviewContainer.style.opacity = 0;
        
        setTimeout(() => {
            // Update content
            reviewText.textContent = `"${reviews[currentReview].text}"`;
            reviewAuthor.textContent = reviews[currentReview].author;
            reviewRole.textContent = reviews[currentReview].role;
            
            // Update dots
            const dots = dotsContainer.children;
            Array.from(dots).forEach((dot, index) => {
                if (index === currentReview) {
                    dot.classList.replace('bg-off-white/30', 'bg-matte-gold');
                    dot.classList.replace('w-2', 'w-8');
                } else {
                    dot.classList.replace('bg-matte-gold', 'bg-off-white/30');
                    dot.classList.replace('w-8', 'w-2');
                }
            });

            // Fade in
            reviewContainer.style.opacity = 1;
        }, 500); // Wait for fade out
    }

    // Auto rotate
    setInterval(() => {
        currentReview = (currentReview + 1) % reviews.length;
        updateReview();
    }, 5000);
});
