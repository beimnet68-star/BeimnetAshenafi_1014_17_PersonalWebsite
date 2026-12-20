document.addEventListener('DOMContentLoaded', () => {
    const html = document.documentElement;
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const themeText = document.getElementById('themeText');

    function setTheme(theme) {
        html.setAttribute('data-theme', theme);
        localStorage.setItem('beimnet-theme', theme);
        if (themeIcon) themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        if (themeText) themeText.textContent = theme === 'dark' ? 'Light Mode' : 'Dark Mode';
    }

    setTheme(localStorage.getItem('beimnet-theme') || 'light');

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const cur = html.getAttribute('data-theme');
            setTheme(cur === 'dark' ? 'light' : 'dark');
        });
    }

    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', (e) => {
            e.preventDefault();
            navLinks.classList.toggle('active');
        });
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    const bars = document.querySelectorAll('.skill-progress');
    bars.forEach(b => b.style.width = b.getAttribute('data-width'));

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const f = btn.getAttribute('data-filter');
            document.querySelectorAll('.project-card').forEach(p => {
                p.style.display = (f === 'all' || p.getAttribute('data-category') === f) ? 'flex' : 'none';
            });
        });
    });

    const details = {
        '1': {
            title: 'Hospital Management System (Database Course)',
            description: 'Designed a complete relational database for a hospital using ER diagrams and SQL. It manages patients, doctors, appointments, rooms, billing, and medical history.',
            tech: ['MySQL', 'SQL', 'ER Diagram', 'Database Course']
        },
        '2': {
            title: 'Graphic Design Collection',
            description: 'Posters, logos, social media banners and university event flyers created with Photoshop and Illustrator.',
            tech: ['Photoshop', 'Illustrator', 'Branding']
        },
        '3': {
            title: 'Student Database System',
            description: 'Relational database for student records, courses, grades and attendance.',
            tech: ['MySQL', 'Database']
        },
        '4': {
            title: 'Personal Portfolio Website',
            description: 'Responsive portfolio website with dark/light mode, filtering and modal popups.',
            tech: ['HTML', 'CSS', 'JavaScript']
        }
    };

    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');
    if (modalOverlay) {
        document.querySelectorAll('.project-card').forEach(c => {
            c.addEventListener('click', () => {
                const d = details[c.getAttribute('data-project')];
                if (!d) return;
                document.getElementById('modalTitle').textContent = d.title;
                document.getElementById('modalDescription').textContent = d.description;
                document.getElementById('modalTech').innerHTML = d.tech.map(t => `<span class="tag">${t}</span>`).join('');
                modalOverlay.classList.add('active');
            });
        });
        modalClose.addEventListener('click', () => modalOverlay.classList.remove('active'));
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) modalOverlay.classList.remove('active');
        });
    }

    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let ok = true;
            ['name', 'email', 'message'].forEach(id => {
                const el = document.getElementById(id);
                const err = document.getElementById(id + 'Error');
                if (!el.value.trim()) {
                    err.textContent = 'Required';
                    ok = false;
                } else {
                    err.textContent = '';
                }
            });
            if (ok) {
                document.getElementById('successMessage').style.display = 'block';
                form.reset();
            }
        });
    }
});
