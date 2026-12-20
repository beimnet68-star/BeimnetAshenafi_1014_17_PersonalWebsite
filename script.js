(function() {
    // ---------- THEME TOGGLE (dark/light) + local storage ----------
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;
    const themeIcon = themeToggle.querySelector('i');
    const themeText = themeToggle.querySelector('span');

    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        html.setAttribute('data-theme', 'dark');
        themeIcon.className = 'fas fa-moon';
        themeText.textContent = 'Dark';
    } else {
        html.setAttribute('data-theme', 'light');
        themeIcon.className = 'fas fa-sun';
        themeText.textContent = 'Light';
    }

    themeToggle.addEventListener('click', () => {
        const current = html.getAttribute('data-theme');
        const next = current === 'light' ? 'dark' : 'light';
        html.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        if (next === 'dark') {
            themeIcon.className = 'fas fa-moon';
            themeText.textContent = 'Dark';
        } else {
            themeIcon.className = 'fas fa-sun';
            themeText.textContent = 'Light';
        }
    });

    document.getElementById('storageText').textContent = `Theme "${localStorage.getItem('theme') || 'light'}" saved locally.`;

    // ---------- MOBILE NAV ----------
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

    // ---------- ANIMATED SKILL BARS ----------
    const skillBars = document.querySelectorAll('.skill-progress');
    const animateSkills = () => {
        skillBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            if (width && (bar.style.width === '0%' || bar.style.width === '')) {
                bar.style.width = width;
            }
        });
    };
    const skillsSection = document.getElementById('skills');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkills();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    observer.observe(skillsSection);

    // ---------- PROJECT FILTERING ----------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projects = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;
            projects.forEach(project => {
                const category = project.dataset.category;
                if (filter === 'all' || category === filter) {
                    project.style.display = 'flex';
                } else {
                    project.style.display = 'none';
                }
            });
        });
    });

    // ---------- PROJECT MODAL ----------
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalTech = document.getElementById('modalTech');

    const projectDetails = {
        1: {
            title: 'TaskFlow',
            description: 'A collaborative task manager featuring real‑time updates via WebSockets, drag‑and‑drop task organization, and team workspaces. Built with React, Node.js, Express, and MongoDB. Includes user authentication and role‑based permissions.',
            tech: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'JWT']
        },
        2: {
            title: 'Portfolio Builder',
            description: 'A dynamic portfolio generator that lets users pick themes, add projects, and export their portfolio as static HTML or JSON. Built with Next.js and Tailwind CSS, deployed on Vercel.',
            tech: ['Next.js', 'Tailwind', 'Vercel', 'LocalStorage']
        },
        3: {
            title: 'PlantPal',
            description: 'Mobile app for plant care reminders with push notifications, plant identification via camera, and a watering schedule. Developed with React Native and Firebase.',
            tech: ['React Native', 'Firebase', 'Push Notifications']
        },
        4: {
            title: 'Weather CLI',
            description: 'A command‑line weather tool written in Python that fetches current conditions
