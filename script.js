// ====================== 
// Theme Toggle (Dark Mode)
// ====================== 
function initThemeToggle() {
    const themeBtn = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
    }
    
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        themeBtn.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    });
}

// ====================== 
// Three.js Setup & Hero Canvas
// ====================== 
let sceneHero, cameraHero, rendererHero, particlesHero;

function initHeroCanvas() {
    const canvas = document.getElementById('canvas-hero');
    sceneHero = new THREE.Scene();
    cameraHero = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    cameraHero.position.z = 5;

    rendererHero = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    rendererHero.setSize(window.innerWidth, window.innerHeight);
    rendererHero.setClearColor(0x000000, 0);
    rendererHero.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Create particles
    const particleCount = 100;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 20;
        positions[i + 1] = (Math.random() - 0.5) * 20;
        positions[i + 2] = (Math.random() - 0.5) * 20;

        velocities[i] = (Math.random() - 0.5) * 0.05;
        velocities[i + 1] = (Math.random() - 0.5) * 0.05;
        velocities[i + 2] = (Math.random() - 0.5) * 0.05;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
        color: 0x0088aa,
        size: 0.1,
        sizeAttenuation: true,
    });

    particlesHero = new THREE.Points(geometry, material);
    sceneHero.add(particlesHero);

    // Create geometric shapes
    const torusGeometry = new THREE.TorusGeometry(3, 0.5, 32, 32);
    const torusMaterial = new THREE.MeshPhongMaterial({
        color: 0x0088aa,
        emissive: 0x005566,
        wireframe: true,
    });
    const torus = new THREE.Mesh(torusGeometry, torusMaterial);
    torus.position.z = -5;
    sceneHero.add(torus);

    // Create light
    const light = new THREE.PointLight(0x0088aa, 1, 100);
    light.position.set(5, 5, 10);
    sceneHero.add(light);

    const light2 = new THREE.PointLight(0x005566, 1, 100);
    light2.position.set(-5, -5, 10);
    sceneHero.add(light2);

    // Animation loop
    function animateHero() {
        requestAnimationFrame(animateHero);

        particlesHero.geometry.attributes.position.array.forEach((_, i) => {
            if (i % 3 === 0) {
                particlesHero.geometry.attributes.position.array[i] += velocities[i];
                if (Math.abs(particlesHero.geometry.attributes.position.array[i]) > 10) {
                    particlesHero.geometry.attributes.position.array[i] *= -1;
                }
            } else if (i % 3 === 1) {
                particlesHero.geometry.attributes.position.array[i] += velocities[i];
                if (Math.abs(particlesHero.geometry.attributes.position.array[i]) > 10) {
                    particlesHero.geometry.attributes.position.array[i] *= -1;
                }
            } else {
                particlesHero.geometry.attributes.position.array[i] += velocities[i];
                if (Math.abs(particlesHero.geometry.attributes.position.array[i]) > 10) {
                    particlesHero.geometry.attributes.position.array[i] *= -1;
                }
            }
        });

        particlesHero.geometry.attributes.position.needsUpdate = true;
        torus.rotation.x += 0.002;
        torus.rotation.y += 0.003;
        torus.scale.z = 1 + Math.sin(Date.now() * 0.001) * 0.2;

        rendererHero.render(sceneHero, cameraHero);
    }

    animateHero();

    // Handle window resize
    window.addEventListener('resize', () => {
        cameraHero.aspect = window.innerWidth / window.innerHeight;
        cameraHero.updateProjectionMatrix();
        rendererHero.setSize(window.innerWidth, window.innerHeight);
    });
}

// ====================== 
// About Canvas - Gradient Background Animation
// ====================== 
let sceneAbout, cameraAbout, rendererAbout;

function initAboutCanvas() {
    const canvas = document.getElementById('canvas-about');
    sceneAbout = new THREE.Scene();
    cameraAbout = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    cameraAbout.position.z = 3;

    rendererAbout = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    rendererAbout.setSize(canvas.clientWidth, canvas.clientHeight);
    rendererAbout.setClearColor(0x000000, 0);
    rendererAbout.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Create multiple gradient planes
    const geometries = [];
    for (let i = 0; i < 3; i++) {
        const geometry = new THREE.PlaneGeometry(4, 4);
        geometries.push(geometry);
    }

    const canvas2d = document.createElement('canvas');
    canvas2d.width = 256;
    canvas2d.height = 256;
    const ctx = canvas2d.getContext('2d');

    // Create gradient texture
    function createGradient() {
        const gradient = ctx.createLinearGradient(0, 0, 256, 256);
        // Beautiful random gradients with accent colors
        gradient.addColorStop(0, `hsl(${Math.random() * 30 + 170}, 70%, 50%)`);
        gradient.addColorStop(0.5, `hsl(${Math.random() * 40 + 160}, 80%, 45%)`);
        gradient.addColorStop(1, `hsl(${Math.random() * 35 + 190}, 60%, 55%)`);
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 256, 256);
        return new THREE.CanvasTexture(canvas2d);
    }

    const materials = [
        new THREE.MeshBasicMaterial({ map: createGradient(), transparent: true, opacity: 0.8 }),
        new THREE.MeshBasicMaterial({ map: createGradient(), transparent: true, opacity: 0.8 }),
        new THREE.MeshBasicMaterial({ map: createGradient(), transparent: true, opacity: 0.8 }),
    ];

    const planes = geometries.map((geom, i) => {
        const mesh = new THREE.Mesh(geom, materials[i]);
        mesh.position.z = i * 0.1;
        mesh.rotation.z = (i * Math.PI) / 3;
        sceneAbout.add(mesh);
        return mesh;
    });

    function animateAbout() {
        requestAnimationFrame(animateAbout);

        planes.forEach((plane, i) => {
            plane.rotation.z += 0.0015;
            plane.position.x = Math.sin(Date.now() * 0.0008 + i) * 0.8;
            plane.position.y = Math.cos(Date.now() * 0.0008 + i) * 0.8;
            plane.material.opacity = 0.5 + Math.sin(Date.now() * 0.003 + i) * 0.4;
        });

        rendererAbout.render(sceneAbout, cameraAbout);
    }

    animateAbout();

    // Resize observer
    const resizeObserver = new ResizeObserver(() => {
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;
        cameraAbout.aspect = width / height;
        cameraAbout.updateProjectionMatrix();
        rendererAbout.setSize(width, height);
    });

    resizeObserver.observe(canvas);
}

// ====================== 
// Projects Canvas - Particle Network
// ====================== 
let sceneProjects, cameraProjects, rendererProjects, particlesNetwork;

function initProjectsCanvas() {
    const canvas = document.getElementById('canvas-projects');
    sceneProjects = new THREE.Scene();
    cameraProjects = new THREE.PerspectiveCamera(75, window.innerWidth / 400, 0.1, 1000);
    cameraProjects.position.z = 3;

    rendererProjects = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    rendererProjects.setSize(window.innerWidth, 400);
    rendererProjects.setClearColor(0x000000, 0);
    rendererProjects.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Create particle network
    const particleCount = 50;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 6;
        positions[i + 1] = (Math.random() - 0.5) * 6;
        positions[i + 2] = (Math.random() - 0.5) * 6;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
        color: 0x0088aa,
        size: 0.15,
        sizeAttenuation: true,
    });

    particlesNetwork = new THREE.Points(geometry, material);
    sceneProjects.add(particlesNetwork);

    // Create lines connecting particles
    const lineGeometry = new THREE.BufferGeometry();
    const linePositions = [];
    const positions_array = positions;

    for (let i = 0; i < particleCount; i++) {
        for (let j = i + 1; j < particleCount; j++) {
            const dx = positions_array[i * 3] - positions_array[j * 3];
            const dy = positions_array[i * 3 + 1] - positions_array[j * 3 + 1];
            const dz = positions_array[i * 3 + 2] - positions_array[j * 3 + 2];
            const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

            if (distance < 2.5) {
                linePositions.push(positions_array[i * 3], positions_array[i * 3 + 1], positions_array[i * 3 + 2]);
                linePositions.push(positions_array[j * 3], positions_array[j * 3 + 1], positions_array[j * 3 + 2]);
            }
        }
    }

    lineGeometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(linePositions), 3));
    const linesMaterial = new THREE.LineBasicMaterial({ color: 0x0088aa, transparent: true, opacity: 0.3 });
    const lines = new THREE.LineSegments(lineGeometry, linesMaterial);
    sceneProjects.add(lines);

    // Animation
    function animateProjects() {
        requestAnimationFrame(animateProjects);

        particlesNetwork.rotation.x += 0.0005;
        particlesNetwork.rotation.y += 0.0008;
        lines.rotation.x += 0.0005;
        lines.rotation.y += 0.0008;

        rendererProjects.render(sceneProjects, cameraProjects);
    }

    animateProjects();

    // Resize
    window.addEventListener('resize', () => {
        rendererProjects.setSize(window.innerWidth, 400);
    });
}

// ====================== 
// Enhanced Parallax & Micro-interactions
// ====================== 
function initEnhancedInteractions() {
    // Tilt effect on cards
    const cards = document.querySelectorAll('.project-card, .stat-card, .contact-item');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        });
    });
}
function initParallax() {
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;

        if (particlesHero) {
            particlesHero.position.x = x * 0.5;
            particlesHero.position.y = y * 0.5;
        }
    });

    // Scroll parallax
    let scrollY = 0;
    window.addEventListener('scroll', () => {
        scrollY = window.scrollY;
        
        const elements = document.querySelectorAll('[data-parallax]');
        elements.forEach((element) => {
            const speed = element.getAttribute('data-parallax') || 0.5;
            element.style.transform = `translateY(${scrollY * speed}px)`;
        });
    });
}

// ====================== 
// Copy to Clipboard
// ====================== 
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        const notification = document.getElementById('notification');
        notification.textContent = '✓ کپی شد!';
        notification.style.display = 'block';
        setTimeout(() => {
            notification.style.display = 'none';
        }, 2000);
    });
}

// ====================== 
// Mobile Menu Toggle
// ====================== 
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
        });
    }
}

// ====================== 
// CTA Button Click
// ====================== 
function initCTAButton() {
    const ctaButton = document.querySelector('.cta-button');
    ctaButton.addEventListener('click', () => {
        document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
    });
}

// ====================== 
// Form Submission
// ====================== 
function initForm() {
    const form = document.querySelector('.contact-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;
        const inputs = form.querySelectorAll('input, textarea');
        
        inputs.forEach(input => {
            if (input.type === 'email' && !validateEmail(input.value)) {
                isValid = false;
                addInputFeedback(input, false);
            } else if ((input.type === 'text' || input.tagName === 'TEXTAREA') && input.value.length < 3) {
                isValid = false;
                addInputFeedback(input, false);
            }
        });

        if (!isValid) return;
        
        const notification = document.getElementById('notification');
        notification.textContent = '✓ پیام شما دریافت شد!';
        notification.style.display = 'block';
        notification.style.animation = 'slideIn 0.3s ease-out';
        
        form.reset();
        inputs.forEach(input => input.classList.remove('error', 'success'));
        
        setTimeout(() => {
            notification.style.display = 'none';
        }, 3000);
    });
}

// ====================== 
// Initialization
// ====================== 
document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initHeroCanvas();
    initAdvancedFormValidation();
    
    // Initialize other canvases when they're in viewport
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.id === 'canvas-about' && !sceneAbout) {
                    initAboutCanvas();
                }
                if (entry.target.id === 'canvas-projects' && !sceneProjects) {
                    initProjectsCanvas();
                }
            }
        });
    });

    const aboutCanvas = document.getElementById('canvas-about');
    const projectsCanvas = document.getElementById('canvas-projects');
    
    if (aboutCanvas) observer.observe(aboutCanvas);
    if (projectsCanvas) observer.observe(projectsCanvas);

    initParallax();
    initEnhancedInteractions();
    initMobileMenu();
    initCTAButton();
    initForm();
});

// ====================== 
// Smooth Scroll for Navigation
// ====================== 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ====================== 
// Animation on Scroll (AOS-like)
// ====================== 
const animateOnScroll = () => {
    const elements = document.querySelectorAll('[data-aos]');
    elements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        const elementMiddle = elementTop + (elementBottom - elementTop) / 2;

        if (elementTop < window.innerHeight && elementBottom > 0) {
            // Calculate how far through the viewport the element is
            const progress = Math.min(1, Math.max(0, (window.innerHeight - elementTop) / window.innerHeight));
            
            element.style.opacity = progress;
            element.style.transform = `translateY(${Math.max(0, 30 * (1 - progress))}px)`;
            
            if (progress > 0.5) {
                element.classList.add('aos-animate');
            }
        }
    });
};

window.addEventListener('scroll', animateOnScroll, { passive: true });
window.addEventListener('load', animateOnScroll);
