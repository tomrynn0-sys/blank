// Main JavaScript file for Tom Rynn's personal website
// Handles all interactive components, animations, and user interactions

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeSkillsChart();
    initializeParticleBackground();
    initializeMobileMenu();
    initializeScrollAnimations();
    initializeSmoothScrolling();
});

// Hero section animations
function initializeAnimations() {
    // Animate hero elements on load
    anime.timeline({
        easing: 'easeOutExpo',
        duration: 1000
    })
    .add({
        targets: '#hero-title',
        opacity: [0, 1],
        translateY: [50, 0],
        delay: 300
    })
    .add({
        targets: '#hero-subtitle',
        opacity: [0, 1],
        translateY: [30, 0],
        delay: 200
    }, '-=800')
    .add({
        targets: '#hero-description',
        opacity: [0, 1],
        translateY: [20, 0],
        delay: 100
    }, '-=600')
    .add({
        targets: '#hero-buttons',
        opacity: [0, 1],
        translateY: [20, 0],
        delay: 0
    }, '-=400');

    // Initialize typewriter effect
    setTimeout(() => {
        new Typed('#typed-text', {
            strings: [
                'Analytical Mind',
                'Creative Solutions',
                'Technical Excellence',
                'Problem Solver',
                'Innovation Enthusiast'
            ],
            typeSpeed: 80,
            backSpeed: 60,
            backDelay: 2000,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }, 1000);
}

// Skills radar chart using ECharts
function initializeSkillsChart() {
    const chartDom = document.getElementById('skills-chart');
    if (!chartDom) return;
    
    const myChart = echarts.init(chartDom);
    
    const option = {
        title: {
            text: 'Skills Proficiency',
            left: 'center',
            textStyle: {
                fontFamily: 'Playfair Display',
                fontSize: 24,
                fontWeight: 'bold',
                color: '#2C2C2C'
            }
        },
        radar: {
            indicator: [
                { name: 'Technology', max: 100, color: '#7A8471' },
                { name: 'Media', max: 100, color: '#6B7AA0' },
                { name: 'Science', max: 100, color: '#B87333' },
                { name: 'Languages', max: 100, color: '#4A6741' },
                { name: 'Problem Solving', max: 100, color: '#8B8680' },
                { name: 'Creativity', max: 100, color: '#7A8471' }
            ],
            shape: 'polygon',
            splitNumber: 4,
            axisName: {
                color: '#2C2C2C',
                fontSize: 14,
                fontFamily: 'Inter',
                fontWeight: 500
            },
            splitLine: {
                lineStyle: {
                    color: '#8B8680',
                    opacity: 0.3
                }
            },
            splitArea: {
                show: false
            },
            axisLine: {
                lineStyle: {
                    color: '#8B8680',
                    opacity: 0.5
                }
            }
        },
        series: [{
            name: 'Skills',
            type: 'radar',
            data: [{
                value: [85, 75, 80, 60, 90, 70],
                name: 'Current Level',
                areaStyle: {
                    color: 'rgba(122, 132, 113, 0.3)'
                },
                lineStyle: {
                    color: '#7A8471',
                    width: 3
                },
                itemStyle: {
                    color: '#7A8471',
                    borderColor: '#2C2C2C',
                    borderWidth: 2
                },
                emphasis: {
                    areaStyle: {
                        color: 'rgba(122, 132, 113, 0.5)'
                    }
                }
            }],
            animationDuration: 2000,
            animationEasing: 'cubicOut'
        }],
        tooltip: {
            trigger: 'item',
            backgroundColor: '#2C2C2C',
            borderColor: '#7A8471',
            textStyle: {
                color: '#FAFAFA',
                fontFamily: 'Inter'
            },
            formatter: function(params) {
                const skills = {
                    'Technology': 'Strong computer-based skills, IT problem solving, applied ICT projects',
                    'Media': 'Content creation, digital media production, portfolio development',
                    'Science': 'Biology and chemistry background, practical lab skills, research methodology',
                    'Languages': 'German (GCSE level), communication skills, technical documentation',
                    'Problem Solving': 'Analytical mindset, systematic approach, creative solutions',
                    'Creativity': 'Innovative thinking, design principles, cross-disciplinary integration'
                };
                return `<strong>${params.name}</strong><br/>${skills[params.name]}`;
            }
        }
    };
    
    myChart.setOption(option);
    
    // Make chart responsive
    window.addEventListener('resize', function() {
        myChart.resize();
    });
}

// Particle background using p5.js
function initializeParticleBackground() {
    new p5(function(p) {
        let particles = [];
        let numParticles = 50;
        
        p.setup = function() {
            const canvas = p.createCanvas(p.windowWidth, p.windowHeight);
            canvas.parent('particle-bg');
            
            // Create particles
            for (let i = 0; i < numParticles; i++) {
                particles.push({
                    x: p.random(p.width),
                    y: p.random(p.height),
                    vx: p.random(-0.5, 0.5),
                    vy: p.random(-0.5, 0.5),
                    size: p.random(2, 6),
                    color: p.random(['#7A8471', '#6B7AA0', '#B87333', '#4A6741'])
                });
            }
        };
        
        p.draw = function() {
            p.clear();
            
            // Update and draw particles
            for (let particle of particles) {
                // Update position
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                // Wrap around edges
                if (particle.x < 0) particle.x = p.width;
                if (particle.x > p.width) particle.x = 0;
                if (particle.y < 0) particle.y = p.height;
                if (particle.y > p.height) particle.y = 0;
                
                // Draw particle
                p.fill(particle.color + '40');
                p.noStroke();
                p.ellipse(particle.x, particle.y, particle.size);
                
                // Draw connections
                for (let other of particles) {
                    let distance = p.dist(particle.x, particle.y, other.x, other.y);
                    if (distance < 100) {
                        p.stroke(particle.color + '20');
                        p.strokeWeight(1);
                        p.line(particle.x, particle.y, other.x, other.y);
                    }
                }
            }
        };
        
        p.windowResized = function() {
            p.resizeCanvas(p.windowWidth, p.windowHeight);
        };
    });
}

// Mobile menu functionality
function initializeMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
        
        // Close mobile menu when clicking on a link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
            });
        });
    }
}

// Scroll animations for skill items
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);
    
    // Observe skill items
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach((item, index) => {
        item.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(item);
    });
    
    // Animate cards on scroll
    const cards = document.querySelectorAll('.card-hover');
    cards.forEach(card => {
        observer.observe(card);
    });
}

// Smooth scrolling for navigation links
function initializeSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed nav
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Utility functions for other pages
window.TomRynnWebsite = {
    // Animate elements when they come into view
    animateOnScroll: function(selector, animationClass) {
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add(animationClass);
                }
            });
        }, { threshold: 0.1 });
        
        document.querySelectorAll(selector).forEach(el => {
            observer.observe(el);
        });
    },
    
    // Form validation utility
    validateEmail: function(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    },
    
    // Show notification
    showNotification: function(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 p-4 rounded-lg text-white z-50 ${
            type === 'success' ? 'bg-deep-teal' : 'bg-red-500'
        }`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Animate in
        anime({
            targets: notification,
            translateX: [300, 0],
            opacity: [0, 1],
            duration: 300,
            easing: 'easeOutCubic'
        });
        
        // Remove after 3 seconds
        setTimeout(() => {
            anime({
                targets: notification,
                translateX: [0, 300],
                opacity: [1, 0],
                duration: 300,
                easing: 'easeInCubic',
                complete: () => {
                    document.body.removeChild(notification);
                }
            });
        }, 3000);
    },
    
    // Loading state for buttons
    setButtonLoading: function(button, loading = true) {
        if (loading) {
            button.disabled = true;
            button.classList.add('opacity-50', 'cursor-not-allowed');
            button.dataset.originalText = button.textContent;
            button.textContent = 'Loading...';
        } else {
            button.disabled = false;
            button.classList.remove('opacity-50', 'cursor-not-allowed');
            button.textContent = button.dataset.originalText || button.textContent;
        }
    }
};

// Add some interactive hover effects
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to cards
    const cards = document.querySelectorAll('.card-hover');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            anime({
                targets: this,
                scale: 1.02,
                duration: 300,
                easing: 'easeOutCubic'
            });
        });
        
        card.addEventListener('mouseleave', function() {
            anime({
                targets: this,
                scale: 1,
                duration: 300,
                easing: 'easeOutCubic'
            });
        });
    });
    
    // Add hover effects to buttons
    const buttons = document.querySelectorAll('a[class*="bg-"], button[class*="bg-"]');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            anime({
                targets: this,
                scale: 1.05,
                duration: 200,
                easing: 'easeOutCubic'
            });
        });
        
        button.addEventListener('mouseleave', function() {
            anime({
                targets: this,
                scale: 1,
                duration: 200,
                easing: 'easeOutCubic'
            });
        });
    });
});

// Parallax effect for hero background
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('.hero-bg');
    
    if (heroSection) {
        const rate = scrolled * -0.5;
        heroSection.style.transform = `translateY(${rate}px)`;
    }
});

// Add loading animation for page transitions
window.addEventListener('beforeunload', function() {
    document.body.style.opacity = '0';
});

// Initialize page load animation
window.addEventListener('load', function() {
    anime({
        targets: 'body',
        opacity: [0, 1],
        duration: 500,
        easing: 'easeOutCubic'
    });
});