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

    themeToggle.addEventListener('click', () => {
        const current = html.getAttribute('data-theme');
        setTheme(current === 'dark' ? 'light' : 'dark');
    });

    // 2. PHOTO UPLOAD / LOCAL STORAGE
    const profilePhoto = document.getElementById('profilePhoto');
    const photoInput = document.getElementById('photoInput');

    const savedPhoto = localStorage.getItem('beimnet-photo');
    if (savedPhoto) {
        profilePhoto.src = savedPhoto;
    }

    photoInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function(event) {
            profilePhoto.src = event.target.result;
            localStorage.setItem('beimnet-photo', event.target.result);
        };
        reader.readAsDataURL(file);
    });

    // 3. MOBILE NAV MENU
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

    // 4. SKILL BARS ANIMATION
    const skillBars = document.querySelectorAll('.skill-progress');
    function animateSkills() {
        skillBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            if (width && bar.style.width === '0%') {
                bar.style.width = width;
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

    if (skillsSection) observer.observe(skillsSection);

    // 5. PROJECT FILTERING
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

    // 6. PROJECT DETAILS MODAL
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
