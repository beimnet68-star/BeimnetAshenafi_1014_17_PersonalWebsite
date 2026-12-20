document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. DARK / LIGHT MODE TOGGLE (100% WORKING)
    // ==========================================
    const html = document.documentElement;
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const themeText = document.getElementById('themeText');

    function applyTheme(theme) {
        html.setAttribute('data-theme', theme);
        localStorage.setItem('portfolio-theme', theme);

        if (theme === 'dark') {
            themeIcon.className = 'fas fa-sun';
            themeText.textContent = 'Light Mode';
        } else {
            themeIcon.className = 'fas fa-moon';
            themeText.textContent = 'Dark Mode';
        }
    }

    // Load saved theme or default to light
    const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
    applyTheme(savedTheme);

    // Toggle on button click
    themeToggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
    });

    // ==========================================
    // 2. MOBILE NAVIGATION MENU
    // ==========================================
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // ==========================================
    // 3. ANIMATED SKILL BARS
    // ==========================================
    const skillBars = document.querySelectorAll('.skill-progress');

    function animateSkills() {
        skillBars.forEach(bar => {
            const targetWidth = bar.getAttribute('data-width');
            if (targetWidth && bar.style.width === '0%') {
                bar.style.width = targetWidth;
            }
        });
    }

    const skillsSection = document.getElementById('skills');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkills();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    if (skillsSection) {
        observer.observe(skillsSection);
    }

    // ==========================================
    // 4. PROJECT FILTERING
    // ==========================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projects = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            projects.forEach(project => {
                const category = project.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    project.style.display = 'flex';
                } else {
                    project.style.display = 'none';
                }
            });
        });
    });

    // ==========================================
    // 5. PROJECT DETAILS MODAL
    // ==========================================
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalTech = document.getElementById('modalTech');

    const projectDetails = {
        '1': {
            title: 'Hospital Management System (Database Course)',
            description: 'Designed a complete relational database for a hospital using ER diagrams and SQL. It manages patients, doctors, appointments, rooms, billing, and medical history with normalized tables and secure queries.',
            tech: ['MySQL', 'SQL Queries', 'ER Diagram', 'Normalization', 'Database Design']
        },
        '2': {
            title: 'Graphic Design Collection',
            description: 'A creative collection of posters, logos, social media designs, and university event flyers created using Adobe Photoshop and Illustrator.',
            tech: ['Photoshop', 'Illustrator', 'Canva', 'Branding', 'Typography']
        },
        '3': {
            title: 'Student Database System',
            description: 'A university database project for managing student enrollment, course registration, GPA calculation, and attendance tracking using relational tables.',
            tech: ['SQL', 'MySQL', 'Database Course']
        },
        '4': {
            title: 'Personal Portfolio Website',
            description: 'My personal responsive portfolio built with HTML, CSS, and JavaScript featuring dark/light mode, project filtering, and modal popups.',
            tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design']
        }
    };

    projects.forEach(card => {
        card.addEventListener('click', () => {
            const id = card.getAttribute('data-project');
            const detail = projectDetails[id];
            if (!detail) return;

            modalTitle.textContent = detail.title;
            modalDescription.textContent = detail.description;
            modalTech.innerHTML = detail.tech
                .map(item => `<span class="tag">${item}</span>`)
                .join('');

            modalOverlay.classList.add('active');
        });
    });

    modalClose.addEventListener('click', () => {
        modalOverlay.classList.remove('active');
   
