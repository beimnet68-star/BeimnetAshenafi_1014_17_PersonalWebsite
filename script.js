document.addEventListener('DOMContentLoaded', () => {

    // 1. DARK / LIGHT MODE TOGGLE
    const html = document.documentElement;
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const themeText = document.getElementById('themeText');

    function setTheme(theme) {
        html.setAttribute('data-theme', theme);
        localStorage.setItem('beimnet-theme', theme);
        if (theme === 'dark') {
            themeIcon.className = 'fas fa-sun';
            themeText.textContent = 'Light Mode';
        } else {
            themeIcon.className = 'fas fa-moon';
            themeText.textContent = 'Dark Mode';
        }
    }

    const savedTheme = localStorage.getItem('beimnet-theme') || 'light';
    setTheme(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const current = html.getAttribute('data-theme');
            setTheme(current === 'dark' ? 'light' : 'dark');
        });
    }

    // 2. MOBILE NAV MENU (Works on phone touch + desktop click)
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        const toggleMenu = (e) => {
            e.preventDefault();
            e.stopPropagation();
            navLinks.classList.toggle('active');
        };

        menuToggle.addEventListener('click', toggleMenu);
        menuToggle.addEventListener('touchstart', toggleMenu, { passive: false });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    // 3. SKILL BARS ANIMATION
    const skillBars = document.querySelectorAll('.skill-progress');
    function animateSkills() {
        skillBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            if (width) {
                bar.style.width = width;
            }
        });
    }

    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateSkills();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        observer.observe(skillsSection);
    }

    // 4. PROJECT FILTERING
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projects = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            projects.forEach(project => {
                const category = project.getAttribute('data-category');
                project.style.display = (filter === 'all' || category === filter) ? 'flex' : 'none';
            });
        });
    });

    // 5. PROJECT DETAILS MODAL
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalTech = document.getElementById('modalTech');

    const projectDetails = {
        '1': {
            title: 'Hospital Management System (Database Course)',
            description: 'Designed a complete relational database for a hospital using ER diagrams and SQL. It manages patients, doctors, appointments, rooms, billing, and medical history with normalized tables.',
            tech: ['MySQL', 'SQL Queries', 'ER Diagram', 'Normalization', 'Database Course']
        },
        '2': {
            title: 'Graphic Design Collection',
            description: 'Creative posters, logos, social media designs, and university event flyers created using Adobe Photoshop and Illustrator.',
            tech: ['Photoshop', 'Illustrator', 'Canva', 'Branding']
        },
        '3': {
            title: 'Student Database System',
            description: 'A relational database project for managing student enrollment, courses, grades, and attendance.',
            tech: ['MySQL', 'SQL', 'Database Design']
        },
        '4': {
            title: 'Personal Portfolio Website',
            description: 'A responsive portfolio website built with HTML, CSS, and JavaScript with dark/light mode and interactive features.',
            tech: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage']
        }
    };

    projects.forEach(card => {
        card.addEventListener('click', () => {
            const id = card.getAttribute('data-project');
            const detail = projectDetails[id];
            if (!detail) return;

            modalTitle.textContent = detail.title;
            modalDescription.textContent = detail.description;
            modalTech.innerHTML = detail.tech.map(t => `<span class="tag">${t}</span>`).join('');
            modalOverlay.classList.add('active');
        });
    });

    if (modalClose) {
        modalClose.addEventListener('click', () => {
            modalOverlay.classList.remove('active');
        });
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                modalOverlay.classList.remove('active');
            }
        });
    }

    // 6. CONTACT FORM VALIDATION
    const contactForm = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError
