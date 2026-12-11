/*


DESKTOP CODE

mousemove listener: 

mouseleave listener

touchmove listener





*/










/*


MOBILE CODE


*/

// Project data with detailed information
const projects = [
    {
        id: 0,
        title: "Local Flower Shop",
        category: "Small Business",
        description: "Modern florist website with online ordering and delivery",
        fullDescription: "A beautiful, user-friendly website for a local flower shop featuring an elegant gallery of floral arrangements, easy online ordering with customization options, and delivery scheduling. The site includes information about special occasion packages for weddings, funerals, and events. The design captures elegance and warmth while making it simple for customers to browse and order flowers for any occasion.",
        image: "floral_shop.jpg",
        technologies: ["HTML5", "CSS3", "JavaScript", "Online Ordering", "Local SEO"],
        liveLink: "https://tlz124.github.io/Watsons-Flowers/",
        tiers: [
            {
                label: "Essential",
                price: "$1,000",
                description: "A clean, professional online presence for your flower shop — everything you need to get discovered and make a great first impression.",
                features: [
                    "Mobile Responsive Design",
                    "Photo Gallery",
                    "Contact Form",
                    "Business Hours, Location & Google Maps",
                    "Social Media Links"
                ],
                link: "https://tlz124.github.io/floral-shop-essential/"
            },
            {
                label: "Essential Plus",
                price: "$3,000",
                description: "Everything in Essential, plus expanded features to showcase your products and build customer trust.",
                features: [
                    "Everything in Essential",
                    "Product Catalog with Pricing",
                    "Delivery Area Section",
                    "Testimonials Section",
                    "Expanded Navigation"
                ],
                link: "https://tlz124.github.io/floral-shop-essential-plus/"
            },
            {
                label: "Custom",
                price: "$5,000+",
                description: "A fully custom build tailored to your exact vision — complex functionality, unique design, and priority support.",
                features: [
                    "Everything in Essential Plus",
                    "Complex Custom Functionality",
                    "Custom Quote Based on Scope",
                    "Priority Support",
                    "Extended Launch Support"
                ],
                link: "https://tlz124.github.io/floral-shop-custom/"
            }
        ]
    },
    {
        id: 1,
        title: "Mexican Restaurant",
        category: "Small Business",
        description: "Authentic Mexican restaurant with menu and reservation system",
        fullDescription: "A vibrant website for a Mexican restaurant featuring an interactive menu with high-quality food photography, online reservation system, and information about catering services. The design reflects the restaurant's authentic atmosphere with warm colors and engaging visuals. Includes hours of operation, location details, and special events calendar.",
        image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&h=400&fit=crop",
        technologies: ["HTML5", "CSS3", "JavaScript", "Reservation System", "Menu Display"],
        liveLink: "https://tlz124.github.io/restaurant/",
        tiers: [
            {
                label: "Essential",
                price: "$1,000",
                description: "A clean, professional online presence for your restaurant — everything you need to showcase your menu and get more diners through the door.",
                features: [
                    "Mobile Responsive Design",
                    "Menu Display with Photos",
                    "Contact Form & Reservations",
                    "Business Hours, Location & Google Maps",
                    "Social Media Links"
                ],
                link: "https://tlz124.github.io/restaurant-essential/"
            },
            {
                label: "Essential Plus",
                price: "$3,000",
                description: "Everything in Essential, plus expanded features to highlight your food and build a loyal customer base.",
                features: [
                    "Everything in Essential",
                    "Full Menu Catalog with Pricing",
                    "Online Reservation System",
                    "Customer Testimonials Section",
                    "Expanded Navigation & About Page"
                ],
                link: "https://tlz124.github.io/restaurant-essential-plus/"
            },
            {
                label: "Custom",
                price: "$5,000+",
                description: "A fully custom build tailored to your restaurant's unique identity — advanced features, custom design, and priority support.",
                features: [
                    "Everything in Essential Plus",
                    "Online Ordering Integration",
                    "Custom Quote Based on Scope",
                    "Priority Support",
                    "Extended Launch Support"
                ],
                link: "https://tlz124.github.io/restaurant-custom/"
            }
        ]
    },
    {
        id: 2,
        title: "Pet Grooming Salon",
        category: "Small Business",
        description: "Professional pet grooming services with appointment booking",
        fullDescription: "A comprehensive website for a pet grooming business featuring service descriptions, pricing information, and an easy-to-use appointment booking system. The site showcases grooming services for various pet types, includes customer testimonials, and provides care tips for pet owners. The friendly, approachable design appeals to pet lovers while maintaining professionalism.",
        image: "https://images.unsplash.com/photo-1548681528-6a5c45b66b42?w=600&h=400&fit=crop",
        technologies: ["HTML5", "CSS3", "JavaScript", "Appointment Booking", "Service Catalog"],
        liveLink: "https://tlz124.github.io/pet-grooming/"
    },
    {
        id: 3,
        title: "Modern Dental Office",
        category: "Healthcare",
        description: "Contemporary dental practice with patient portal and services",
        fullDescription: "A professional website for a modern dental office featuring comprehensive service descriptions, dentist profiles, patient portal access, and online appointment scheduling. The site includes educational resources about dental health, insurance information, and virtual office tours. The clean, trustworthy design helps patients feel comfortable while emphasizing the practice's expertise and modern technology.",
        image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=400&fit=crop",
        technologies: ["HTML5", "CSS3", "JavaScript", "Patient Portal", "Appointment System"],
        liveLink: "https://tlz124.github.io/dental-office-website/"
    },
    {
        id: 4,
        title: "Fitness Center",
        category: "Small Business",
        description: "Modern fitness business with class schedules and membership options",
        fullDescription: "A dynamic website for a fitness business featuring class schedules, trainer profiles, membership pricing, and online sign-up capabilities. The site showcases fitness programs, includes success stories and testimonials, and provides information about facilities and equipment. The energetic design motivates visitors while making it easy to explore services and join.",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop",
        technologies: ["HTML5", "CSS3", "JavaScript", "Class Scheduling", "Membership Portal"],
        liveLink: "https://tlz124.github.io/fitness/"
    },
    {
        id: 5,
        title: "Architecture Firm",
        category: "Small Business",
        description: "Professional architecture business showcasing portfolio and services",
        fullDescription: "A sophisticated website for an architecture firm featuring a stunning portfolio gallery, detailed service descriptions, and project case studies. The site highlights the firm's design philosophy, team expertise, and past projects with high-quality imagery. The clean, modern design reflects architectural precision while making it easy for potential clients to explore work and request consultations.",
        image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&h=400&fit=crop",
        technologies: ["HTML5", "CSS3", "JavaScript", "Portfolio Gallery", "Project Showcase"],
        liveLink: "https://tlz124.github.io/architecture-essential/"
    },
    {
        id: 6,
        title: "K-12 School Website",
        category: "Education",
        description: "Comprehensive school website for middle and high school students",
        fullDescription: "A modern, full-featured website designed for K-12 schools with a focus on middle and high school students. Features include student portals, parent access to grades and attendance, event calendars, staff directories, club and sports information, and news announcements. The responsive design works seamlessly on mobile devices for students and parents on the go.",
        image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&h=400&fit=crop",
        technologies: ["HTML5", "CSS3", "JavaScript", "Student Portal", "Event Calendar", "CMS"],
        liveLink: "https://tlz124.github.io/school/"
    },
    {
        id: 7,
        title: "Nonprofit Organization",
        category: "Education",
        description: "Versatile nonprofit website template for community organizations",
        fullDescription: "A flexible, professional website designed for nonprofit organizations. Features include mission statement display, program information, volunteer sign-up forms, donation integration, event calendars, and impact stories. The adaptable design can be customized for various causes and community organizations while maintaining a clean, trustworthy appearance that encourages engagement and support.",
        image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&h=400&fit=crop",
        technologies: ["HTML5", "CSS3", "JavaScript", "Donation Forms", "Volunteer Management"],
        liveLink: "https://tlz124.github.io/nonprofit/"
    },
    {
        id: 8,
        title: "Orthodontist Practice",
        category: "Healthcare",
        description: "Modern orthodontist website with treatment information and appointment scheduling",
        fullDescription: "A clean, professional website designed for an orthodontist practice. Features include detailed treatment information, before-and-after galleries, appointment scheduling, patient resources, and an FAQ section. The modern design builds trust and makes it easy for patients to learn about orthodontic services and book consultations online.",
        image: "https://tlz124.github.io/orthodontist/istockphoto-1274268165-612x612.webp",
        technologies: ["HTML5", "CSS3", "JavaScript", "Appointment Scheduling", "Patient Portal"],
        liveLink: "https://tlz124.github.io/orthodontist/"
    },
    {
        id: 9,
        title: "Beauty Supply Store",
        category: "Small Business",
        description: "Modern beauty supply website with curated products and elegant design",
        fullDescription: "A sophisticated website for Lumière Beauty Supply featuring curated beauty essentials from top brands. Includes product showcases, shopping categories, bestseller highlights, and a clean, elegant design that emphasizes luxury and quality.",
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&h=400&fit=crop",
        technologies: ["HTML5", "CSS3", "JavaScript", "Product Catalog", "E-commerce Ready"],
        liveLink: "https://tlz124.github.io/Beauty",
        tiers: [
            {
                label: "Essential",
                price: "$1,000",
                description: "A clean, elegant online presence for your beauty supply store — everything you need to showcase your brand and attract customers.",
                features: [
                    "Mobile Responsive Design",
                    "Featured Product Showcase",
                    "Contact Form",
                    "Business Hours, Location & Google Maps",
                    "Social Media Links"
                ],
                link: "https://tlz124.github.io/beauty-supply-essential/"
            },
            {
                label: "Essential Plus",
                price: "$3,000",
                description: "Everything in Essential, plus a full product catalog to display your inventory and drive more sales.",
                features: [
                    "Everything in Essential",
                    "Full Product Catalog with Pricing",
                    "Product Categories & Filtering",
                    "Customer Testimonials Section",
                    "Expanded Navigation & About Page"
                ],
                link: "https://tlz124.github.io/beauty-supply-essential-plus/"
            },
            {
                label: "Custom",
                price: "$5,000+",
                description: "A fully custom e-commerce build tailored to your store — advanced shopping features, custom design, and priority support.",
                features: [
                    "Everything in Essential Plus",
                    "Full E-commerce Shopping Cart",
                    "Custom Quote Based on Scope",
                    "Priority Support",
                    "Extended Launch Support"
                ],
                link: "https://tlz124.github.io/beauty-supply-custom/"
            }
        ]
    },
    {
        id: 10,
        title: "Contemporary Hair Salon",
        category: "Small Business",
        description: "Elegant hair salon website showcasing services and portfolio",
        fullDescription: "A luxurious website for Atelier Noir, a contemporary hair salon. Features include service listings with pricing, visual portfolio gallery, stylist information, appointment booking system, and sophisticated dark theme design that reflects the salon's modern aesthetic.",
        image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&h=400&fit=crop",
        technologies: ["HTML5", "CSS3", "JavaScript", "Appointment Booking", "Portfolio Gallery"],
        liveLink: "https://tlz124.github.io/salon"
    },
    {
        id: 11,
        title: "Corporate Law Firm",
        category: "Professional Services",
        description: "Professional law firm website showcasing expertise and legal services",
        fullDescription: "A sophisticated website for Sterling & Associates, a corporate law firm specializing in mergers & acquisitions, securities law, and business litigation. Features include practice area details, attorney profiles, case results, consultation booking, and a professional design that conveys trust and expertise.",
        image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&h=400&fit=crop",
        technologies: ["HTML5", "CSS3", "JavaScript", "Consultation Booking", "Attorney Profiles"],
        liveLink: "https://tlz124.github.io/legal"
    }
];

// ===== Dot Matrix Shimmer (shared by the home page Contact Us section and the About Us page) =====
// A grid of purple dots, brightest near the content and fading outward, with a
// soft diagonal light sweep (shimmer) that passes across every few seconds.
// Desktop only (769px and wider): phones never run it, and the canvas is
// hidden there by CSS. Dots near the mouse also light up; that hover glow is
// added on top and never changes the shimmer's timing.
// Nothing is drawn in the "holes" (around text, boxes and the form).
// It pauses when off screen or when the tab is hidden, and shows a still
// frame for visitors who ask their computer for less motion.
//   layout(rel, W, H, mobile) must return { holes: [...rects], glow: (x, y) => 0..1 }
//   rel(el, pad) turns an element into a rect relative to the section.
function flechaDotSweep(section, canvas, layout) {
    if (!section || !canvas) return;
    const ctx = canvas.getContext('2d');
    const desktop = window.matchMedia('(min-width: 769px)');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const canHover = window.matchMedia('(min-width: 769px) and (hover: hover) and (pointer: fine)');
    const GAP = 22;          // space between dots (px)
    const BASE = 0.22;       // brightness of the outer dots
    const CENTER = 0.78;     // extra brightness near the content
    const SWEEP = 0.7;       // brightness added by the shimmer
    const PERIOD = 7;        // seconds per shimmer pass
    const HOVER_R = 110;     // how far (px) from the mouse dots light up (desktop)
    const HOVER = 0.85;      // brightness added by the hover glow (desktop)
    let W = 0, H = 0, holes = [], glow = () => 0;
    let t = 0, last = 0, running = false, onScreen = false;
    const mouse = { x: 0, y: 0, on: false };
    let hov = 0;             // hover glow strength, eases in and out

    function measure() {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const s = section.getBoundingClientRect();
        W = s.width; H = s.height;
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const rel = (el, pad) => {
            const r = el.getBoundingClientRect();
            return { x: r.left - s.left - pad, y: r.top - s.top - pad, w: r.width + pad * 2, h: r.height + pad * 2 };
        };
        const l = layout(rel, W, H, window.innerWidth <= 768);
        holes = l.holes;
        glow = l.glow;
    }

    function draw() {
        ctx.clearRect(0, 0, W, H);
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, W, H);
        holes.forEach(h => ctx.rect(h.x, h.y, h.w, h.h));
        ctx.clip('evenodd');
        const pos = ((t % PERIOD) / PERIOD) * (W + H + 600) - 300;
        for (let y = GAP / 2; y < H; y += GAP) {
            for (let x = GAP / 2; x < W; x += GAP) {
                const k = glow(x, y);
                const sw = Math.max(0, 1 - Math.abs(x + y - pos) / 160);
                let a = BASE + CENTER * k * k + SWEEP * sw * sw * (0.35 + 0.65 * k);
                let r = 1.8 + 1.4 * k + 0.9 * sw;
                if (hov > 0.01) {
                    const h = Math.max(0, 1 - Math.hypot(x - mouse.x, y - mouse.y) / HOVER_R);
                    a += HOVER * hov * h * h;
                    r += 1.6 * hov * h;
                }
                ctx.fillStyle = 'rgba(212, 165, 255, ' + Math.min(1, a).toFixed(3) + ')';
                ctx.fillRect(x - r / 2, y - r / 2, r, r);
            }
        }
        ctx.restore();
    }

    function loop(now) {
        if (!running) return;
        const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
        last = now;
        t += dt;
        hov += ((mouse.on ? 1 : 0) - hov) * Math.min(1, dt * 8);
        draw();
        requestAnimationFrame(loop);
    }

    function update() {
        if (!desktop.matches) { running = false; return; }
        const go = onScreen && !document.hidden && !reduceMotion.matches;
        if (go && !running) {
            running = true;
            last = performance.now();
            requestAnimationFrame(loop);
        } else if (!go) {
            running = false;
            draw(); // still frame
        }
    }

    function refresh() {
        if (!desktop.matches) {
            // phones: stop and free the canvas memory
            running = false;
            canvas.width = 0;
            canvas.height = 0;
            return;
        }
        measure();
        draw();
        update();
    }

    // Desktop hover glow (a mouse only; phones and tablets skip this)
    section.addEventListener('mousemove', (e) => {
        if (!canHover.matches) return;
        const s = section.getBoundingClientRect();
        mouse.x = e.clientX - s.left;
        mouse.y = e.clientY - s.top;
        mouse.on = true;
        if (!running) { hov = 1; draw(); }
    });
    section.addEventListener('mouseleave', () => {
        mouse.on = false;
        if (!running) { hov = 0; draw(); }
    });

    if ('IntersectionObserver' in window) {
        new IntersectionObserver((entries) => {
            onScreen = entries[0].isIntersecting;
            update();
        }).observe(section);
    } else {
        onScreen = true;
    }
    document.addEventListener('visibilitychange', update);
    let timer;
    window.addEventListener('resize', () => {
        clearTimeout(timer);
        timer = setTimeout(refresh, 200);
    });
    window.addEventListener('load', refresh);
    desktop.addEventListener('change', refresh);
    refresh();
}

// ===== Cookie Consent Functionality =====
const cookieConsent = document.getElementById('cookieConsent');
const acceptAllBtn = document.getElementById('acceptAll');
const rejectAllBtn = document.getElementById('rejectAll');
const managePreferencesBtn = document.getElementById('managePreferences');

function checkCookieConsent() {
    const cookieChoice = localStorage.getItem('cookieConsent');
    if (!cookieChoice) {
        setTimeout(() => {
            cookieConsent.classList.remove('hidden');
        }, 1000);
    }
}

if (acceptAllBtn) if (acceptAllBtn) acceptAllBtn.addEventListener('click', () => {
    localStorage.setItem('cookieConsent', 'accepted');
    cookieConsent.classList.add('hidden');
});

if (rejectAllBtn) rejectAllBtn.addEventListener('click', () => {
    localStorage.setItem('cookieConsent', 'rejected');
    cookieConsent.classList.add('hidden');
});

if (managePreferencesBtn) managePreferencesBtn.addEventListener('click', () => {
    alert('Cookie preferences: You can customize your cookie settings here. For this demo, we only use essential cookies for site functionality.');
    localStorage.setItem('cookieConsent', 'managed');
    cookieConsent.classList.add('hidden');
});

checkCookieConsent();

// ===== Hamburger Menu Functionality =====
const hamburgerBtn = document.getElementById('hamburgerBtn');
const menuOverlay = document.getElementById('menuOverlay');
const closeMenuBtn = document.getElementById('closeMenu');
const menuLinks = document.querySelectorAll('.menu-link');

hamburgerBtn.addEventListener('click', () => {
    menuOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (navigator.vibrate) navigator.vibrate(30);
});

closeMenuBtn.addEventListener('click', () => {
    menuOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
});

menuLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

const menuSublinks = document.querySelectorAll('.menu-sublink');
menuSublinks.forEach(link => {
    link.addEventListener('click', () => {
        menuOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

menuOverlay.addEventListener('click', (e) => {
    if (e.target === menuOverlay) {
        menuOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// ===== Home Submenu Toggle =====



const homeSubmenuToggle = document.getElementById('homeSubmenuToggle');
const homeSubmenu = document.querySelector('.menu-submenu');

if (homeSubmenuToggle && homeSubmenu) {
    homeSubmenuToggle.addEventListener('click', () => {
        const isCollapsed = homeSubmenu.classList.contains('menu-submenu--collapsed');
        homeSubmenu.classList.toggle('menu-submenu--collapsed', !isCollapsed);
        homeSubmenuToggle.classList.toggle('open', isCollapsed);
        if (navigator.vibrate) navigator.vibrate(30);
    });
}

// ===== Project Modal Functionality =====
const projectModal = document.getElementById('projectModal');
const viewDetailsButtons = document.querySelectorAll('.view-details');

viewDetailsButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        const projectId = parseInt(button.getAttribute('data-project'));
        const project = projects[projectId];

        document.getElementById('modalImage').src = project.image;
        document.getElementById('modalCategory').textContent = project.category;
        document.getElementById('modalTitle').textContent = project.title;
        document.getElementById('modalDescription').textContent = project.description;
        document.getElementById('modalFullDescription').textContent = project.fullDescription;

        const techContainer = document.getElementById('modalTechnologies');
        techContainer.innerHTML = '';
        project.technologies.forEach(tech => {
            const techTag = document.createElement('span');
            techTag.className = 'tech-tag';
            techTag.textContent = tech;
            techContainer.appendChild(techTag);
        });

        const liveLink = document.getElementById('modalLiveLink');
        if (liveLink) {
            liveLink.href = project.liveLink;
            liveLink.onclick = function(e) {
                e.preventDefault();
                e.stopPropagation();
                window.open(project.liveLink, '_blank', 'noopener,noreferrer');
                return false;
            };
        }

        projectModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });
});

// ===== Tier Card Click Handlers =====
const tierModal = document.getElementById('tierModal');

document.querySelectorAll('.tier-card').forEach(card => {
    card.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();

        const projectId = parseInt(card.getAttribute('data-project'));
        const tierIndex = parseInt(card.getAttribute('data-tier'));
        const project = projects[projectId];
        const tier = project.tiers[tierIndex];
        if (!tier) return;

        // Apply tier-specific styling
        const tierContent = document.getElementById('tierModalContent');
        tierContent.className = 'tier-modal-content tier-modal-content--' + (tierIndex + 1);

        // Populate modal   
        document.getElementById('tierModalName').textContent = tier.label;
        document.getElementById('tierModalDiamonds').textContent = '◆'.repeat(tierIndex + 1);
        document.getElementById('tierModalPrice').textContent = tier.price;
        document.getElementById('tierModalDescription').textContent = tier.description;

        const featuresList = document.getElementById('tierModalFeatures');
        featuresList.innerHTML = '';
        tier.features.forEach(feature => {
            const li = document.createElement('li');
            li.textContent = feature;
            featuresList.appendChild(li);
        });

        // Wire up demo button — it's a <button> so no anchor/scroll conflicts
        const demoBtn = document.getElementById('tierModalDemoLink');
        const newDemoBtn = demoBtn.cloneNode(true);
        demoBtn.parentNode.replaceChild(newDemoBtn, demoBtn);
        newDemoBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            window.open(tier.link, '_blank', 'noopener,noreferrer');
        });

        tierModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });
});

// Close tier modal
document.getElementById('closeTierModal').addEventListener('click', () => {
    tierModal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// ===== Legal Modals =====
const privacyModal = document.getElementById('privacyModal');
const accessibilityModal = document.getElementById('accessibilityModal');
const privacyLink = document.getElementById('privacyLink');
const accessibilityLink = document.getElementById('accessibilityLink');

privacyLink.addEventListener('click', (e) => {
    e.preventDefault();
    privacyModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
});

accessibilityLink.addEventListener('click', (e) => {
    e.preventDefault();
    accessibilityModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
});

// Close modal buttons (X)
const closeModalButtons = document.querySelectorAll('.close-modal');
closeModalButtons.forEach(button => {
    button.addEventListener('click', () => {
        const modalId = button.getAttribute('data-modal');
        if (modalId) {
            document.getElementById(modalId).style.display = 'none';
        } else {
            projectModal.style.display = 'none';
            tierModal.style.display = 'none';
        }
        document.body.style.overflow = 'auto';
    });
});

// Close modals by clicking outside
window.addEventListener('click', (e) => {
    if (e.target === projectModal) {
        projectModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    if (e.target === tierModal) {
        tierModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    if (e.target === privacyModal) {
        privacyModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    if (e.target === accessibilityModal) {
        accessibilityModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Close modals with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        [projectModal, tierModal, privacyModal, accessibilityModal].forEach(modal => {
            if (modal && modal.style.display === 'block') {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
        if (menuOverlay.classList.contains('active')) {
            menuOverlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }
});

// ===== Smooth Scroll (navigation links only) =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');

        // Skip tier card buttons — they have their own handler
        if (this.classList.contains('tier-card')) return;

        // Allow footer modal links to work normally
        if (href === '#privacyModal' || href === '#accessibilityModal') return;

        // Prevent bare # from scrolling to top
        if (href === '#') {
            e.preventDefault();
            return;
        }

        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            const headerOffset = 80;
            const offsetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
            window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
    });
});

// ===== Navbar Scroll Effect =====
let lastScroll = 0;
const navbar = document.querySelector('header');
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    navbar.style.boxShadow = currentScroll <= 0
        ? '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
        : '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
    lastScroll = currentScroll;
});

// ===== Intersection Observer for Fade-in Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.project-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

document.querySelectorAll('.testimonial-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// ===== Portfolio Filter =====
const filterButtons = document.querySelectorAll('.filter-btn');
const allProjectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');
        allProjectCards.forEach(card => {
            const category = card.querySelector('.project-category').textContent;
            if (filterValue === 'all' || category === filterValue) {
                card.classList.remove('hidden');
                card.style.animation = 'none';
                setTimeout(() => {
                    card.style.animation = 'fadeInUp 0.6s ease forwards';
                }, 10);
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

// ===== Hero background effects: shared helpers =====
// The hero has three background effects (the node network, the flowing
// lines and the warp stars) and a Nodes / Lines / Warp switch. Each effect
// registers itself here so the switch can turn it on and off.
const flechaHeroFx = {};

// Mouse or finger position inside the hero, shared by both effects.
// Desktop: follows the mouse. Phones: follows a finger while it touches the
// hero (scrolling still works normally; the page is never held in place).
// onMove(x, y) gets canvas-relative coordinates, or (null, null) when released.
function flechaHeroPointer(hero, canvas, onMove) {
    let lastTouch = 0;
    function at(clientX, clientY) {
        const r = canvas.getBoundingClientRect();
        onMove(clientX - r.left, clientY - r.top);
    }
    hero.addEventListener('mousemove', (e) => {
        if (Date.now() - lastTouch < 800) return;   // ignore the fake mouse events phones send after a tap
        at(e.clientX, e.clientY);
    });
    hero.addEventListener('mouseleave', () => onMove(null, null));
    function touch(e) {
        lastTouch = Date.now();
        const t = e.touches[0];
        if (t) at(t.clientX, t.clientY);
    }
    function release(e) {
        lastTouch = Date.now();
        if (!e.touches.length) onMove(null, null);
    }
    hero.addEventListener('touchstart', touch, { passive: true });
    hero.addEventListener('touchmove', touch, { passive: true });
    hero.addEventListener('touchend', release, { passive: true });
    hero.addEventListener('touchcancel', release, { passive: true });
}

// ===== Hero Canvas Node Network Effect (desktop and mobile, when "Nodes" is selected) =====
// Floating nodes joined by lines. Nodes move away from the mouse (desktop) or
// from a finger on the screen (phones). Only runs while "Nodes" is selected
// and the hero is on screen.
(function() {
    const heroCanvas = document.getElementById('heroCanvas');
    const hero = heroCanvas ? heroCanvas.closest('.hero') : null;   // home page hero only
    if (!heroCanvas || !hero) return;

    const ctx = heroCanvas.getContext('2d');
    let particles = [];
    let mouse = { x: null, y: null, radius: 150 };
    let rafId = null;
    let hasInteracted = false; // tracks whether the user has already touched the nodes
    let active = false, running = false, onScreen = true;
    let sizeW = 0, sizeH = 0;

    function resizeCanvas(force) {
        const w = heroCanvas.offsetWidth, h = heroCanvas.offsetHeight;
        if (!w || !h) return;
        if (!force && w === sizeW && h === sizeH) return;   // phones fire "resize" when the address bar slides; skip those
        sizeW = w; sizeH = h;
        heroCanvas.width = w;
        heroCanvas.height = h;
        ctx.clearRect(0, 0, w, h);
        initParticles();
    }

    function initParticles() {
        const isMobile = heroCanvas.width <= 768;
        const isPortrait = heroCanvas.width < heroCanvas.height;
        let particleCount = isMobile ? (isPortrait ? 30 : 40) : 80;
        const connectionDistance = isMobile ? 100 : 150;
        particles = Array.from({ length: particleCount }, () => new Particle(connectionDistance));

        // Pick the particle nearest the canvas center to be the subtle
        // "breathing" node — a passive visual cue that nodes are interactive.
        const cx = heroCanvas.width / 2;
        const cy = heroCanvas.height / 2;
        let closest = null;
        let closestDist = Infinity;
        particles.forEach(p => {
            const d = Math.hypot(p.x - cx, p.y - cy);
            if (d < closestDist) { closestDist = d; closest = p; }
        });
        if (closest) closest.isHighlighted = true;
    }

    class Particle {
        constructor(connectionDistance) {
            this.connectionDistance = connectionDistance;
            this.x = Math.random() * heroCanvas.width;
            this.y = Math.random() * heroCanvas.height;
            const speedMultiplier = window.innerWidth <= 768 ? 0.3 : 0.5;
            this.vx = (Math.random() - 0.5) * speedMultiplier;
            this.vy = (Math.random() - 0.5) * speedMultiplier;
            this.radius = window.innerWidth <= 768 ? 2.5 : 2;
            this.baseRadius = this.radius;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0 || this.x > heroCanvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > heroCanvas.height) this.vy *= -1;
            this.x = Math.max(0, Math.min(heroCanvas.width, this.x));
            this.y = Math.max(0, Math.min(heroCanvas.height, this.y));

            if (mouse.x !== null) {
                const dx = mouse.x - this.x;
                const dy = mouse.y - this.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < mouse.radius) {
                    const angle = Math.atan2(dy, dx);
                    const force = (mouse.radius - distance) / mouse.radius;
                    this.x -= Math.cos(angle) * force * 2;
                    this.y -= Math.sin(angle) * force * 2;
                    this.radius = this.baseRadius * (1 + force * 0.5);
                } else {
                    this.radius = this.baseRadius;
                }
            } else {
                this.radius = this.baseRadius;
            }
        }

        draw() {
            let drawRadius = this.radius;
            if (this.isHighlighted) {
                // Slow breathing pulse — subtle, continuous invitation to interact.
                const pulse = Math.sin(Date.now() / 900) * 0.4 + 1; // ranges ~0.6x–1.4x
                drawRadius = this.radius * pulse;
                ctx.shadowBlur = 16;
                ctx.shadowColor = 'rgba(180, 140, 255, 0.9)';
                ctx.fillStyle = 'rgba(180, 140, 255, 0.95)';
            } else {
                ctx.shadowBlur = 10;
                ctx.shadowColor = 'rgba(102, 126, 234, 0.8)';
                ctx.fillStyle = 'rgba(102, 126, 234, 0.9)';
            }
            ctx.beginPath();
            ctx.arc(this.x, this.y, drawRadius, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
        }

        connect(otherParticle) {
            const dx = otherParticle.x - this.x;
            const dy = otherParticle.y - this.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < this.connectionDistance) {
                const opacity = (1 - distance / this.connectionDistance) * 0.5;
                const gradient = ctx.createLinearGradient(this.x, this.y, otherParticle.x, otherParticle.y);
                gradient.addColorStop(0, `rgba(102, 126, 234, ${opacity})`);
                gradient.addColorStop(0.5, `rgba(118, 75, 162, ${opacity})`);
                gradient.addColorStop(1, `rgba(102, 126, 234, ${opacity})`);
                ctx.strokeStyle = gradient;
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.moveTo(this.x, this.y);
                ctx.lineTo(otherParticle.x, otherParticle.y);
                ctx.stroke();
            }
        }
    }

    // Mouse (desktop) or finger (phones): nodes move away from it
    flechaHeroPointer(hero, heroCanvas, (x, y) => {
        if (x !== null) hasInteracted = true;
        mouse.x = x;
        mouse.y = y;
    });

    // ===== Idle auto-demo scatter =====
    // If the user hasn't touched a node within a few seconds of load, gently
    // scatter the cluster near the center on its own — a one-time passive
    // demo, no text or instructions needed. Runs once per browser session,
    // only on phones, and only while "Nodes" is selected.
    const DEMO_DELAY = 3500;    // ms after load before the demo fires
    const DEMO_DURATION = 500;  // ms the scatter holds before settling back
    if (window.innerWidth <= 768 && !sessionStorage.getItem('flechaHeroDemoPlayed')) {
        setTimeout(() => {
            if (hasInteracted || !active) return;
            sessionStorage.setItem('flechaHeroDemoPlayed', '1');
            mouse.x = heroCanvas.width / 2;
            mouse.y = heroCanvas.height / 2;
            setTimeout(() => {
                if (hasInteracted) return;
                mouse.x = null;
                mouse.y = null;
            }, DEMO_DURATION);
        }, DEMO_DELAY);
    }

    let lastFrameTime = 0;
    const targetFPS = window.innerWidth <= 768 ? 30 : 60;
    const frameInterval = 1000 / targetFPS;

    function animateParticles(currentTime) {
        if (!running) return;
        rafId = requestAnimationFrame(animateParticles);
        const deltaTime = currentTime - lastFrameTime;
        if (deltaTime < frameInterval) return;
        lastFrameTime = currentTime - (deltaTime % frameInterval);

        ctx.fillStyle = 'rgba(26, 35, 62, 0.05)';
        ctx.fillRect(0, 0, heroCanvas.width, heroCanvas.height);

        particles.forEach((particle, i) => {
            particle.update();
            particle.draw();
            for (let j = i + 1; j < particles.length; j++) {
                particle.connect(particles[j]);
            }
        });
    }

    // runs only while "Nodes" is selected, the hero is on screen and the tab is showing
    function update() {
        const go = active && onScreen && !document.hidden;
        if (go && !running) {
            running = true;
            lastFrameTime = 0;
            rafId = requestAnimationFrame(animateParticles);
        } else if (!go && running) {
            running = false;
            cancelAnimationFrame(rafId);
        }
    }

    flechaHeroFx.nodes = {
        setActive(on) {
            active = on;
            if (on) resizeCanvas(true);
            else { mouse.x = null; mouse.y = null; }
            update();
        }
    };

    if ('IntersectionObserver' in window) {
        new IntersectionObserver((entries) => {
            onScreen = entries[0].isIntersecting;
            update();
        }).observe(hero);
    }
    document.addEventListener('visibilitychange', update);

    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => { if (active) resizeCanvas(false); }, 250);
    });
})();



// ===== Process Step Collapsible Toggle =====
document.querySelectorAll('.process-step:not(.process-step--questionnaire) .step-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
        const step = btn.closest('.process-step');
        const body = step.querySelector('.step-body');
        const isOpen = body.classList.contains('open');
        body.classList.toggle('open', !isOpen);
        btn.classList.toggle('open', !isOpen);
    });
});

// ===== Date Input =====
const dateInput = document.getElementById('preferred_date');
dateInput.addEventListener('focus', function() { this.type = 'date'; });
dateInput.addEventListener('blur', function() { if (!this.value) this.type = 'text'; });

// ===== Back to Top Button =====
(function() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    }, { passive: true });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (navigator.vibrate) navigator.vibrate(30);
    });
})();

// ===== E-Commerce / Non E-Commerce Pricing Toggle =====
const ecomBtn = document.getElementById('ecomBtn');
const nonEcomBtn = document.getElementById('nonEcomBtn');
const ecomPricing = document.getElementById('ecomPricing');
const nonEcomPricing = document.getElementById('nonEcomPricing');

if (ecomBtn && nonEcomBtn) {
    ecomBtn.addEventListener('click', () => {
        ecomBtn.classList.add('active');
        nonEcomBtn.classList.remove('active');
        ecomPricing.style.display = '';
        nonEcomPricing.style.display = 'none';
    });

    nonEcomBtn.addEventListener('click', () => {
        nonEcomBtn.classList.add('active');
        ecomBtn.classList.remove('active');
        nonEcomPricing.style.display = '';
        ecomPricing.style.display = 'none';
    });
}

// ===== Pricing: Pay Once / Monthly switch (desktop and mobile) =====
// "Monthly" shows the Website-as-a-Service cards instead of the one-time
// cards, under both Non E-Commerce and E-Commerce. The choice stays when the
// visitor switches between the two. Both have three monthly cards
// (Essential, Plus and Custom).
(function() {
    const wrap = document.getElementById('billingWrap');
    const onceBtn = document.getElementById('payOnceBtn');
    const monthlyBtn = document.getElementById('monthlyBtn');
    const monthlyGrid = document.getElementById('nonEcomMonthly');
    if (!wrap || !onceBtn || !monthlyBtn || !monthlyGrid) return;
    const ecomMonthlyGrid = document.getElementById('ecomMonthly');
    const onceNote = document.getElementById('payOnceNote');
    const monthlyNote = document.getElementById('monthlyNote');
    let monthly = false;
    let ecom = false;

    const show = (el, on) => { if (el) el.style.display = on ? '' : 'none'; };

    function apply() {
        show(nonEcomPricing, !ecom && !monthly);
        show(monthlyGrid, !ecom && monthly);
        show(ecomPricing, ecom && !monthly);
        show(ecomMonthlyGrid, ecom && monthly);
        show(onceNote, !monthly);
        show(monthlyNote, monthly);
        onceBtn.classList.toggle('active', !monthly);
        monthlyBtn.classList.toggle('active', monthly);
        onceBtn.setAttribute('aria-pressed', String(!monthly));
        monthlyBtn.setAttribute('aria-pressed', String(monthly));
    }

    onceBtn.addEventListener('click', () => { monthly = false; apply(); });
    monthlyBtn.addEventListener('click', () => { monthly = true; apply(); });
    if (ecomBtn) ecomBtn.addEventListener('click', () => { ecom = true; apply(); });
    if (nonEcomBtn) nonEcomBtn.addEventListener('click', () => { ecom = false; apply(); });
    apply();
})();

// ===== Nested Pricing Feature Toggles =====
document.querySelectorAll('.pricing-feature-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
        const sub = btn.closest('.pricing-feature-expandable').querySelector('.pricing-feature-sub');
        const isOpen = sub.classList.contains('open');
        sub.classList.toggle('open', !isOpen);
        btn.classList.toggle('open', !isOpen);
    });
});

// ===== Hero "Flowing Lines" Background (desktop and mobile, when "Lines" is selected) =====
// Thin purple and blue lines ripple across the hero and bend around the mouse
// (desktop) or a finger on the screen (phones). Only runs while "Lines" is
// selected and the hero is on screen; shows a still frame for visitors who
// ask their computer for less motion.
(function() {
    const canvas = document.getElementById('heroWaves');
    const hero = document.getElementById('home');
    if (!canvas || !hero) return;

    const ctx = canvas.getContext('2d');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const LINES = 22;          // how many lines
    const mouse = { x: null, y: null };
    let w = 0;
    let h = 0;
    let bend = 170;            // how far (px) around the mouse/finger the lines bend
    let active = false;
    let running = false;
    let onScreen = true;

    function resize(force) {
        const nw = hero.offsetWidth, nh = hero.offsetHeight;
        if (!force && nw === w && nh === h) return;   // phones fire "resize" when the address bar slides; skip those
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        w = nw;
        h = nh;
        bend = Math.min(170, w * 0.35);
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(time) {
        const t = time / 1000;
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, w, h);

        for (let i = 0; i < LINES; i++) {
            const k = i / (LINES - 1);
            const baseY = h * (0.18 + 0.64 * k);
            const strength = Math.sin(k * Math.PI); // middle lines are brightest

            const g = ctx.createLinearGradient(0, 0, w, 0);
            g.addColorStop(0, 'rgba(102, 126, 234, 0)');
            g.addColorStop(0.3, 'rgba(102, 126, 234, ' + (0.35 + 0.4 * strength) + ')');
            g.addColorStop(0.7, 'rgba(212, 165, 255, ' + (0.4 + 0.45 * strength) + ')');
            g.addColorStop(1, 'rgba(212, 165, 255, 0)');
            ctx.strokeStyle = g;
            ctx.lineWidth = 1.2;

            ctx.beginPath();
            for (let x = 0; x <= w; x += 8) {
                const nx = x / w;
                let y = baseY
                    + Math.sin(nx * 5 + t * 0.8 + k * 2.2) * h * 0.06
                    + Math.sin(nx * 11 - t * 0.5 + k * 5) * h * 0.018;
                if (mouse.x !== null) {
                    const dx = x - mouse.x;
                    const dy = y - mouse.y;
                    const d = Math.hypot(dx, dy);
                    if (d < bend) y += (dy / (d || 1)) * (bend - d) * 0.35;
                }
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();
        }
    }

    function loop(time) {
        if (!running) return;
        draw(time);
        requestAnimationFrame(loop);
    }

    function update() {
        if (!active) { running = false; return; }
        if (onScreen && !document.hidden && !reduceMotion.matches) {
            if (!running) {
                running = true;
                requestAnimationFrame(loop);
            }
        } else {
            running = false;
            if (reduceMotion.matches) draw(0); // still frame
        }
    }

    // Mouse (desktop) or finger (phones): the lines bend around it
    flechaHeroPointer(hero, canvas, (x, y) => {
        mouse.x = x;
        mouse.y = y;
        if (active && !running && reduceMotion.matches) draw(0);
    });

    flechaHeroFx.lines = {
        setActive(on) {
            active = on;
            if (on) { resize(true); draw(performance.now()); }
            else { mouse.x = null; mouse.y = null; }
            update();
        }
    };

    if ('IntersectionObserver' in window) {
        new IntersectionObserver((entries) => {
            onScreen = entries[0].isIntersecting;
            update();
        }).observe(hero);
    }
    document.addEventListener('visibilitychange', update);

    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            if (active) {
                resize(false);
                draw(performance.now());
            }
        }, 200);
    });
})();

// ===== Hero "Warp" Background (desktop and mobile, when "Warp" is selected) =====
// Purple and blue stars stream toward the viewer, like a jump to light speed.
// The mouse (desktop) or a finger on the screen (phones) steers the direction.
// Phones draw about half as many stars. Only runs while "Warp" is selected
// and the hero is on screen; shows a still frame for visitors who ask their
// computer for less motion. Clears fully every frame, so it never leaves trails.
(function() {
    const canvas = document.getElementById('heroWarp');
    const hero = document.getElementById('home');
    if (!canvas || !hero) return;

    const ctx = canvas.getContext('2d');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const SPEED = 0.006;       // how fast the stars fly toward you
    const BLUE = [102, 126, 234], PURPLE = [212, 165, 255];
    let w = 0, h = 0, stars = [];
    let cx = 0, cy = 0;        // where the stars stream out from (eases toward the pointer)
    const pointer = { x: null, y: null };
    let active = false, running = false, onScreen = true, last = 0;

    function newStar(anyDepth) {
        return { x: (Math.random() - 0.5) * 2, y: (Math.random() - 0.5) * 2, z: anyDepth ? Math.random() : 1, k: Math.random() };
    }

    function resize(force) {
        const nw = hero.offsetWidth, nh = hero.offsetHeight;
        if (!nw || !nh) return;
        if (!force && nw === w && nh === h) return;   // phones fire "resize" when the address bar slides; skip those
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        w = nw; h = nh;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const count = w <= 768 ? 350 : 700;
        stars = Array.from({ length: count }, () => newStar(true));
        cx = w / 2; cy = h / 2;
    }

    function draw(step) {
        const tx = pointer.x !== null ? pointer.x : w / 2;
        const ty = pointer.y !== null ? pointer.y : h / 2;
        cx += (tx - cx) * Math.min(1, 0.05 * step);
        cy += (ty - cy) * Math.min(1, 0.05 * step);
        ctx.clearRect(0, 0, w, h);
        const scale = Math.max(w, h) * 0.15;
        for (let i = 0; i < stars.length; i++) {
            const s = stars[i];
            const pz = s.z;
            s.z -= SPEED * step;
            if (s.z <= 0.02) { stars[i] = newStar(false); continue; }
            const x1 = cx + s.x / pz * scale, y1 = cy + s.y / pz * scale;
            const x2 = cx + s.x / s.z * scale, y2 = cy + s.y / s.z * scale;
            if (x2 < -50 || x2 > w + 50 || y2 < -50 || y2 > h + 50) { stars[i] = newStar(false); continue; }
            const c = BLUE.map((v, j) => Math.round(v + (PURPLE[j] - v) * s.k));
            ctx.strokeStyle = 'rgba(' + c[0] + ', ' + c[1] + ', ' + c[2] + ', ' + Math.min(1, (1 - s.z) * 1.2).toFixed(3) + ')';
            ctx.lineWidth = 0.6 + (1 - s.z) * 1.8;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
        }
    }

    // a still picture: let the stars spread out first so it isn't empty
    function stillFrame() {
        for (let i = 0; i < 40; i++) draw(1);
    }

    function loop(now) {
        if (!running) return;
        const step = Math.min(3, Math.max(0, (now - last) / (1000 / 60)));   // 1 = one frame at 60fps
        last = now;
        draw(step);
        requestAnimationFrame(loop);
    }

    function update() {
        if (!active) { running = false; return; }
        if (onScreen && !document.hidden && !reduceMotion.matches) {
            if (!running) {
                running = true;
                last = performance.now();
                requestAnimationFrame(loop);
            }
        } else {
            running = false;
        }
    }

    // Mouse (desktop) or finger (phones): steers where the stars come from
    flechaHeroPointer(hero, canvas, (x, y) => {
        pointer.x = x;
        pointer.y = y;
        if (active && !running && reduceMotion.matches) { cx = x !== null ? x : w / 2; cy = y !== null ? y : h / 2; draw(0); }
    });

    flechaHeroFx.warp = {
        setActive(on) {
            active = on;
            if (on) { resize(true); stillFrame(); }
            else { pointer.x = null; pointer.y = null; }
            update();
        }
    };

    if ('IntersectionObserver' in window) {
        new IntersectionObserver((entries) => {
            onScreen = entries[0].isIntersecting;
            update();
        }).observe(hero);
    }
    document.addEventListener('visibilitychange', update);

    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            if (active) {
                const before = w;
                resize(false);
                if (w !== before && !running) stillFrame();
            }
        }, 200);
    });
})();

// ===== Hero "Nodes | Lines | Warp" Switch (desktop and mobile) =====
// Lets visitors pick the hero background. Desktop starts on Lines and phones
// start on Nodes; once a visitor picks one, it is remembered on that browser.
(function() {
    const hero = document.getElementById('home');
    const sw = hero ? hero.querySelector('.hero-fx-switch') : null;
    if (!hero || !sw) return;
    const desktop = window.matchMedia('(min-width: 769px)');
    const buttons = sw.querySelectorAll('.hero-fx-btn');
    let saved = null;
    try { saved = localStorage.getItem('flechaHeroFx'); } catch (e) { /* storage blocked: use the default */ }

    function current() {
        if (saved === 'nodes' || saved === 'lines' || saved === 'warp') return saved;
        return desktop.matches ? 'lines' : 'nodes';
    }

    function apply() {
        const fx = current();
        hero.dataset.fx = fx;   // CSS shows the matching canvas
        buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.fx === fx)));
        if (flechaHeroFx.nodes) flechaHeroFx.nodes.setActive(fx === 'nodes');
        if (flechaHeroFx.lines) flechaHeroFx.lines.setActive(fx === 'lines');
        if (flechaHeroFx.warp) flechaHeroFx.warp.setActive(fx === 'warp');
    }

    buttons.forEach(b => b.addEventListener('click', () => {
        saved = b.dataset.fx;
        try { localStorage.setItem('flechaHeroFx', saved); } catch (e) { /* storage blocked: choice lasts this visit only */ }
        apply();
    }));
    desktop.addEventListener('change', apply);   // the default follows the screen size until the visitor picks one
    apply();
})();

// ===== Plus-Sign Grid (desktop only, 769px and wider) =====
// Shared by the "Welcome to Flecha Web Design" intro and "Before Your
// Consultation". A neat grid of tiny + markers fills the space around the
// content (never behind it). About 1 in 8 gently twinkle, and the ones near the
// mouse brighten and turn. Both sections line their markers up to the same
// page-wide grid, so they read as one continuous pattern.
// Phones never run this (the canvas is also hidden there by CSS). Pauses when
// off screen or when the tab is hidden; visitors who ask for less motion get a
// still grid that still reacts to the mouse.
//   getHoles(s) returns the areas to keep clear, as rects relative to the section.
function flechaPlusGrid(section, canvas, getHoles) {
    if (!section || !canvas) return;
    const ctx = canvas.getContext('2d');
    const desktop = window.matchMedia('(min-width: 769px)');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const COLOR = '212, 165, 255';
    const GRID = 34;       // space between markers (px)
    const CLEAR = 20;      // empty space kept around the content (px)
    const NEAR = 120;      // how close (px) the mouse must be to light a marker
    let W = 0, H = 0, marks = [], t = 0, last = 0, running = false, onScreen = false;
    const mouse = { x: -9999, y: -9999 };

    function build() {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const s = section.getBoundingClientRect();
        W = s.width; H = s.height;
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const holes = getHoles(s).map(r => ({ l: r.x - CLEAR, t: r.y - CLEAR, r: r.x + r.w + CLEAR, b: r.y + r.h + CLEAR }));
        // start the rows on the page-wide grid so neighbouring sections line up
        const pageTop = s.top + window.scrollY;
        const y0 = ((GRID / 2 - pageTop) % GRID + GRID) % GRID;
        marks = [];
        for (let y = y0; y < H; y += GRID) {
            for (let x = GRID / 2; x < W; x += GRID) {
                if (holes.some(h => x > h.l && x < h.r && y > h.t && y < h.b)) continue;   // keep content clear
                marks.push({ x: x, y: y, twinkle: Math.random() < 0.12, phase: Math.random() * 10 });
            }
        }
    }

    function draw() {
        ctx.clearRect(0, 0, W, H);
        ctx.lineWidth = 1.2;
        marks.forEach(m => {
            const near = Math.max(0, 1 - Math.hypot(m.x - mouse.x, m.y - mouse.y) / NEAR);
            const tw = m.twinkle ? 0.5 + 0.5 * Math.sin(t * 2 + m.phase) : 0;
            const a = Math.min(1, 0.16 + 0.5 * tw + 0.75 * near);
            const size = 3.5 + 2.5 * near;
            ctx.save();
            ctx.translate(m.x, m.y);
            ctx.rotate(near * Math.PI / 4);
            ctx.strokeStyle = 'rgba(' + COLOR + ', ' + a.toFixed(3) + ')';
            ctx.beginPath();
            ctx.moveTo(-size, 0); ctx.lineTo(size, 0);
            ctx.moveTo(0, -size); ctx.lineTo(0, size);
            ctx.stroke();
            ctx.restore();
        });
    }

    function loop(now) {
        if (!running) return;
        t += Math.max(0, Math.min(0.05, (now - last) / 1000));
        last = now;
        draw();
        requestAnimationFrame(loop);
    }

    function update() {
        if (!desktop.matches) { running = false; return; }
        const go = onScreen && !document.hidden && !reduceMotion.matches;
        if (go && !running) {
            running = true;
            last = performance.now();
            requestAnimationFrame(loop);
        } else if (!go) {
            running = false;
            draw();   // still picture
        }
    }

    function refresh() {
        if (!desktop.matches) {
            running = false;
            canvas.width = 0;
            canvas.height = 0;
            return;
        }
        build();
        draw();
        update();
    }

    section.addEventListener('mousemove', (e) => {
        if (!desktop.matches) return;
        const s = section.getBoundingClientRect();
        mouse.x = e.clientX - s.left;
        mouse.y = e.clientY - s.top;
        if (!running) draw();
    });
    section.addEventListener('mouseleave', () => {
        mouse.x = mouse.y = -9999;
        if (!running && desktop.matches) draw();
    });

    if ('IntersectionObserver' in window) {
        new IntersectionObserver((entries) => {
            onScreen = entries[0].isIntersecting;
            update();
        }).observe(section);
    } else {
        onScreen = true;
    }
    document.addEventListener('visibilitychange', update);
    let timer;
    window.addEventListener('resize', () => {
        clearTimeout(timer);
        timer = setTimeout(refresh, 200);
    });
    window.addEventListener('load', refresh);
    desktop.addEventListener('change', refresh);
    refresh();
    return { refresh: refresh };
}

// rect of an element relative to the section
function flechaRel(r, s) {
    return { x: r.left - s.left, y: r.top - s.top, w: r.width, h: r.height };
}

// ===== Portal Rooms: a 3D gallery behind the Welcome doors (desktop only) =====
// Opened by the Enter button in "Welcome to Flecha Web Design". Full-screen
// dark purple rooms built with three.js (loaded at the bottom of index.html),
// one thing at a time, in the same order as the website:
//   Welcome (the first room, and the hub): "Welcome to Flecha Web Design" and the
//     mission on the far wall, the 3D Flecha logo (FlechaWebDesign_Logo.glb, next
//     to index.html) floating in front of it, the plus grid on the walls, and a
//     doorway to each room in website order: "Before Your Consultation" and
//     "Our Work" on the left wall, then "Pricing" and "Contact Us" on the right.
//     A "Portfolio" doorway sits in the far-left corner, next to Our Work.
//     The wall behind the visitor is the computer screen they stepped through:
//     the Welcome section shows on it backward (seen from inside the glass), and
//     through it is the real world: a dim bedroom and the person at their desk,
//     lit by the screen. Clicking the screen goes back to the website.
//   Before Your Consultation: "Start Here" and the intro on the far wall, real
//     questions from the client questionnaire on panels along the walls (one per
//     section), and a consultation table with a laptop (opens the online
//     questionnaire) and a printed copy (downloads the PDF), the same links as the
//     website's buttons. Doorways on to How It Works and back to Welcome.
//   How It Works: a narrow hallway with the four steps in order (Free
//     Consultation, Custom Proposal, Design & Build, Launch & Support). Each step
//     has its card on the left wall and its purple drawing on the right wall,
//     which draws itself in as you walk up, a glowing number on the floor, and a
//     progress line down the middle of the floor that fills as you walk. The far
//     end opens into Our Work.
//   Our Work: the portfolio sites hang on the side walls (click one to open the
//     live site), doorways to Pricing and Contact Us on the far wall, and a
//     "Welcome" doorway back.
//   Pricing Tower: the pricing is a building with levels, one per tier.
//     Lobby (the old Pricing room): three elevator doors on the far wall (Level 1
//       Essential, Level 2 Essential Plus, Level 3 Custom), a building directory
//       with each level's starting prices, the Contact Us and Our Work doorways,
//       and a "Welcome" doorway back.
//     Level 1 (Essential): the Pay Once card (click to flip it over to "Where
//       your $1,000 goes") and the Monthly card (click for the details), a switch
//       for Non-E-Commerce / E-Commerce, the tier's gem, a Contact Us door, and
//       the elevator back to the Lobby.
//     Levels 2 and 3: labeled for now (name and starting prices), with the elevator.
//     Floor buttons (L3 / L2 / L1 / Lobby) sit at the lower left of the screen
//     while you're in the tower; changing levels plays a short elevator fade.
//   Social Media (far wall of Welcome, right side, across from Portfolio): one
//     tile per platform on the far wall. X is live (its link comes from the
//     "Follow us on X" link in the website footer); the others say "Coming soon"
//     until a link is added in SOCIALS below. A small floating chat bubble in the
//     middle, and a "Welcome" doorway back.
//   Portfolio: under construction for now. A big "Under Construction" sign on
//     the far wall, caution tape across the room, traffic cones, barricades with
//     blinking lights, stacked crates and empty "Coming Soon" frames. The sign
//     offers a shortcut to Our Work. A "Welcome" doorway leads back.
//   Privacy Policy (off the Contact room, like the footer link after the Contact
//     section): the policy's title and intro on the far wall and one panel per
//     section on the side walls, using the exact text from the website's Privacy
//     Policy window (so they always match), and a floating shield with a lock.
//     Click a panel to read it, or email us from User Rights.
//   Accessibility Statement (off the Contact room, across from Privacy Policy,
//     like the second footer link): built the same way, from the website's
//     Accessibility Statement window, with a floating universal-access symbol.
//     Click a panel to read it, or email / call us from Feedback and Contact.
//   Contact: the Contact Us section in 3D. Email and phone cards (click
//     to email or call), a kiosk that opens the consultation form right in the
//     room (it sends through the website's own form, so requests arrive the
//     same way), the dot shimmer on the walls, smaller "Privacy Policy" (left wall)
//     and "Accessibility" (right wall) doorways, and a "Welcome" doorway back.
// Click a doorway or walk into it to change rooms (a quick fade between them).
// Drag to look, click the floor or use W A S D / arrow keys to walk (hold Shift
// to go faster), and the Exit button or Esc returns to the page right where the
// visitor was.
// Nothing is built until the first click, and it only draws while open.
function flechaPortalRoom() {
    if (flechaPortalRoom.api) return flechaPortalRoom.api;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    // ---- the overlay ----
    const room = document.createElement('div');
    room.className = 'portal-room';
    room.setAttribute('role', 'dialog');
    room.setAttribute('aria-modal', 'true');
    room.setAttribute('aria-label', 'Flecha portal room');
    room.innerHTML =
        '<div class="portal-room-brand">FLECHA <span>WEB DESIGN</span></div>' +
        '<button type="button" class="portal-room-exit">Exit ✕</button>' +
        '<button type="button" class="portal-room-mapbtn" aria-label="Open the map (M)" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/></svg>Map</button>' +
        '<div class="portal-room-hint"><kbd>Drag</kbd> look &nbsp;·&nbsp; <kbd>W A S D</kbd> or click the floor to walk &nbsp;·&nbsp; <kbd>Shift</kbd> faster &nbsp;·&nbsp; click things to explore &nbsp;·&nbsp; doorways change rooms &nbsp;·&nbsp; <kbd>M</kbd> map &nbsp;·&nbsp; <kbd>Esc</kbd> exit</div>' +
        '<div class="portal-room-where" style="position:absolute;top:44px;left:20px;color:#d4a5ff;font-size:0.72rem;font-weight:700;letter-spacing:3px;text-transform:uppercase;pointer-events:none;"></div>' +
        '<div class="portal-room-tip" hidden></div>' +
        '<div class="portal-room-panel"><button type="button" class="prp-close" aria-label="Close">×</button><div class="prp-body"></div></div>' +
        // the Pricing Tower's floor buttons (shown only inside the tower)
        '<div class="portal-room-floors" hidden role="group" aria-label="Pricing Tower floors">' +
            '<button type="button" data-floor="price3" aria-label="Level 3, Custom">L3</button>' +
            '<button type="button" data-floor="price2" aria-label="Level 2, Essential Plus">L2</button>' +
            '<button type="button" data-floor="price1" aria-label="Level 1, Essential">L1</button>' +
            '<button type="button" data-floor="pricing" aria-label="Lobby">LOBBY</button>' +
        '</div>' +
        // the map of all the rooms (top view), opened with the Map button or the M key
        '<div class="prm" hidden role="dialog" aria-modal="true" aria-label="Portal map"><div class="prm-box">' +
            '<button type="button" class="prm-close" aria-label="Close the map">×</button>' +
            '<div class="prm-title">Portal Map</div>' +
            '<div class="prm-sub">Click a room to go there</div>' +
            '<svg class="prm-svg" viewBox="0 0 640 370"></svg>' +
            '<div class="prm-desc" aria-live="polite"></div>' +
            '<div class="prm-keys"><kbd>M</kbd> or <kbd>Esc</kbd> to close</div>' +
        '</div></div>' +
        // the consultation form, opened from the kiosk in the Contact room
        '<div class="prf" hidden><div class="prf-box" role="dialog" aria-modal="true" aria-label="Request a consultation">' +
            '<button type="button" class="prf-close" aria-label="Close">×</button>' +
            '<h3>Request a Consultation</h3>' +
            '<p class="prf-sub">Tell us how to reach you and pick a time that works for you.</p>' +
            '<form class="prf-form">' +
                '<div class="form-group"><input type="text" name="name" placeholder="Your Name" required pattern="[A-Za-z\\s\\-\']{2,50}" title="Please enter a valid name (letters only, 2-50 characters)"></div>' +
                '<div class="form-group"><input type="email" name="email" placeholder="Your Email" required maxlength="100" title="Please enter a valid email address"></div>' +
                '<div class="form-group"><input type="tel" name="phone" placeholder="Your Phone Number" required pattern="[\\d\\s\\-\\+\\(\\)]{7,15}" title="Please enter a valid phone number"></div>' +
                '<div class="form-group"><input type="date" name="preferred_date" required aria-label="Preferred Date"></div>' +
                '<div class="form-group"><select name="preferred_time" required aria-label="Preferred Time"></select></div>' +
                '<button type="submit" class="submit-btn">Request Consultation <span class="arrow-icon">→</span></button>' +
                '<p class="prf-status" hidden></p>' +
            '</form>' +
        '</div></div>';
    document.body.appendChild(room);
    const exitBtn = room.querySelector('.portal-room-exit');
    const tip = room.querySelector('.portal-room-tip');
    const panel = room.querySelector('.portal-room-panel');
    const panelBody = room.querySelector('.prp-body');
    let returnFocus = null;

    const esc = (t) => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    function showPanel(html) { panelBody.innerHTML = html; panel.classList.add('is-on'); }
    function hidePanel() { panel.classList.remove('is-on'); }

    function scrollToId(id) {
        const el = document.getElementById(id);
        if (!el) return;
        window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' });
    }

    let scene3d = null;   // built on first open

    // ---- the consultation form inside the room ----
    // It doesn't send anything itself: it fills in the website's own Contact form
    // (#consultationForm) and submits that, so requests go through exactly the same
    // system, and it shows that form's status message ("Thanks!...", "Booked", errors).
    const prf = room.querySelector('.prf');
    const prfForm = room.querySelector('.prf-form');
    const prfStatus = room.querySelector('.prf-status');
    const prfBtn = prfForm.querySelector('.submit-btn');
    const pageForm = document.getElementById('consultationForm');
    const pageStatus = document.getElementById('consultationFormStatus');
    const pageTime = document.getElementById('preferred_time');
    const pageDate = document.getElementById('preferred_date');
    let formOn = false;
    let mapOn = false, closeMap = () => {};   // the room map (set up in build)

    function copyTimes() {   // the time choices, including any marked "Booked" for the chosen day
        if (!pageTime) return;
        const sel = prfForm.elements.preferred_time, keep = sel.value;
        sel.innerHTML = '';
        Array.from(pageTime.options).forEach(o => {
            const c = document.createElement('option');
            c.value = o.value; c.textContent = o.textContent; c.disabled = o.disabled;
            if (!o.value) { c.disabled = true; c.textContent = o.textContent || 'Select a Preferred Time'; }
            sel.appendChild(c);
        });
        sel.value = keep && !(sel.querySelector('option[value="' + keep + '"]') || {}).disabled ? keep : '';
    }
    function copyStatus() {
        if (!pageStatus) return;
        const text = pageStatus.textContent.trim();
        prfStatus.hidden = !text || pageStatus.style.display === 'none';
        prfStatus.textContent = text;
        prfStatus.style.color = pageStatus.style.color || '';
        if (/^Thanks/i.test(text)) prfForm.reset();
    }
    if (pageTime) new MutationObserver(copyTimes).observe(pageTime, { subtree: true, childList: true, attributes: true, characterData: true });
    if (pageStatus) new MutationObserver(copyStatus).observe(pageStatus, { childList: true, characterData: true, subtree: true, attributes: true });
    const pageBtn = pageForm ? pageForm.querySelector('.submit-btn') : null;
    if (pageBtn) new MutationObserver(() => {
        prfBtn.disabled = pageBtn.disabled;
        if (pageBtn.disabled) prfBtn.textContent = 'Sending...';
        else prfBtn.innerHTML = 'Request Consultation <span class="arrow-icon">→</span>';
    }).observe(pageBtn, { attributes: true, childList: true, subtree: true, characterData: true });

    function openForm() {
        if (!pageForm) { close('contact'); return; }   // no form on this page: go to the website's Contact section
        hidePanel();
        const d = prfForm.elements.preferred_date;
        if (pageDate) { d.min = pageDate.min; d.max = pageDate.max; }
        copyTimes();
        prf.hidden = false; formOn = true;
        setTimeout(() => prfForm.elements.name.focus({ preventScroll: true }), 50);
    }
    function closeForm() { prf.hidden = true; formOn = false; }
    room.querySelector('.prf-close').addEventListener('click', closeForm);
    prf.addEventListener('pointerdown', (e) => { if (e.target === prf) closeForm(); });   // click outside the box
    prfForm.elements.preferred_date.addEventListener('change', () => {
        if (!pageDate) return;
        pageDate.type = 'date';
        pageDate.value = prfForm.elements.preferred_date.value;
        pageDate.dispatchEvent(new Event('change'));   // the website checks which times are already booked
    });
    prfForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!prfForm.reportValidity()) return;
        ['name', 'email', 'phone', 'preferred_date', 'preferred_time'].forEach(n => {
            const el = pageForm.elements[n];
            if (!el) return;
            if (n === 'preferred_date') el.type = 'date';
            el.value = prfForm.elements[n].value;
        });
        prfStatus.hidden = true;
        if (pageForm.requestSubmit) pageForm.requestSubmit();
        else pageForm.dispatchEvent(new Event('submit', { cancelable: true }));
    });

    function open() {
        returnFocus = document.activeElement;
        room.classList.add('is-on');
        document.body.style.overflow = 'hidden';
        if (!scene3d) {
            try { scene3d = build(); }
            catch (e) {
                scene3d = { start() {}, stop() {} };
                room.insertAdjacentHTML('beforeend', '<p class="portal-room-note">The 3D room couldn\'t start on this browser. Press Exit to go back to the site.</p>');
            }
        }
        scene3d.start();
        exitBtn.focus({ preventScroll: true });
    }

    function close(thenScrollTo) {
        room.classList.remove('is-on');
        document.body.style.overflow = 'auto';
        hidePanel(); closeForm();
        if (scene3d) scene3d.stop();
        if (thenScrollTo) scrollToId(thenScrollTo);
        else {
            const back = returnFocus && returnFocus.offsetParent ? returnFocus : document.getElementById('introReenter');
            if (back && back.focus) back.focus({ preventScroll: true });
        }
    }

    exitBtn.addEventListener('click', () => close());
    room.querySelector('.prp-close').addEventListener('click', hidePanel);
    panelBody.addEventListener('click', (e) => {
        const go = e.target.closest('[data-go]');
        if (!go) return;
        // match the page's pricing switches to what the visitor was looking at
        const pick = (id) => { const b = document.getElementById(id); if (b) b.click(); };
        if (go.dataset.ecom) pick(go.dataset.ecom === '1' ? 'ecomBtn' : 'nonEcomBtn');
        if (go.dataset.monthly) pick(go.dataset.monthly === '1' ? 'monthlyBtn' : 'payOnceBtn');
        close(go.dataset.go);
    });
    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape' || !room.classList.contains('is-on')) return;
        if (formOn) closeForm(); else if (mapOn) closeMap(); else if (panel.classList.contains('is-on')) hidePanel(); else close();
    });

    // ---- the 3D scene ----
    function build() {
        if (typeof THREE === 'undefined') throw new Error('three.js not loaded');
        const COLORS = ['#e88fb4', '#f0a35e', '#7ed69a', '#6fc3e0', '#b48cf0', '#c9b37e', '#8fb0f0', '#e0c26f'];
        const SITES = (typeof projects !== 'undefined' ? projects : []).slice(0, 8).map((p, i) => ({
            name: p.title, cat: p.category, desc: p.description, link: p.liveLink, color: COLORS[i % COLORS.length]
        }));
        // Pricing shown on the stage (edit prices here; they match the Investment section).
        // Top row = Pay Once, front row = Monthly. The switch sign flips between the two types.
        const PRICING = {
            non: {
                title: 'Non-E-Commerce',
                once: [
                    { name: 'Essential', price: '$1,000', sub: 'Total project price', feats: ['Mobile responsive design', 'Photo gallery', 'Contact form', 'Hours, location & Google Maps', 'Social media links'] },
                    { name: 'Essential Plus', price: '$3,000', sub: 'Total project price', feats: ['Everything in Essential', 'Product catalog with pricing', 'Delivery area section', 'Testimonials section', 'Expanded navigation'] },
                    { name: 'Custom', price: '$5,000+', sub: 'Starting price', feats: ['Everything in Essential Plus', 'Complex functionality', 'Custom quote based on scope', 'Priority support', 'Extended launch support'] }
                ],
                monthly: [
                    { name: 'Essential', price: '$99/mo', sub: '+ $250 one-time setup', feats: ['Everything in the Essential site', 'Hosting, domain & SSL included', 'Up to 2 content updates / month', 'Security updates & backups', 'Uptime monitoring'] },
                    { name: 'Essential Plus', price: '$249/mo', sub: '+ $500 one-time setup', feats: ['Everything in the Essential Plus site', 'Hosting, domain & SSL included', 'Up to 4 content updates / month', 'Security updates & backups', 'Uptime monitoring', 'Monthly traffic report'] },
                    { name: 'Custom', price: 'From $449/mo', sub: '+ from $1,000 one-time setup', feats: ['Everything in the Custom site', 'Hosting, domain & SSL included', 'Up to 8 content updates / month', 'Security updates & backups', 'Uptime monitoring', 'Monthly traffic report', 'Priority support'] }
                ]
            },
            ecom: {
                title: 'E-Commerce',
                once: [
                    { name: 'E-Com Essential', price: '$2,500', sub: 'Total project price', feats: ['Mobile responsive design', 'Online store setup', 'Up to 25 products', 'Secure checkout', 'Payment gateway integration'] },
                    { name: 'E-Com Plus', price: '$4,500', sub: 'Total project price', feats: ['Everything in E-Com Essential', 'Up to 100 products', 'Inventory management', 'Discount & coupon system', 'Customer accounts'] },
                    { name: 'E-Com Custom', price: '$7,500+', sub: 'Starting price', feats: ['Everything in E-Com Plus', 'Unlimited products', 'Custom integrations', 'Priority support', 'Custom quote based on scope'] }
                ],
                monthly: [
                    { name: 'E-Com Essential', price: '$229/mo', sub: '+ $500 one-time setup', feats: ['Everything in the E-Com Essential store', 'Hosting, domain & SSL included', 'Up to 2 product or content updates / month', 'Security updates & backups', 'Uptime & checkout monitoring'] },
                    { name: 'E-Com Plus', price: '$379/mo', sub: '+ $750 one-time setup', feats: ['Everything in the E-Com Plus store', 'Hosting, domain & SSL included', 'Up to 4 product or content updates / month', 'Security updates & backups', 'Uptime & checkout monitoring', 'Monthly sales & traffic report'] },
                    { name: 'E-Com Custom', price: 'From $649/mo', sub: '+ from $1,500 one-time setup', feats: ['Everything in the E-Com Custom store', 'Hosting, domain & SSL included', 'Up to 8 product or content updates / month', 'Security updates & backups', 'Uptime & checkout monitoring', 'Monthly sales & traffic report', 'Priority support'] }
                ]
            }
        };

        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
        renderer.setSize(window.innerWidth, window.innerHeight);
        if ('outputColorSpace' in renderer) renderer.outputColorSpace = THREE.SRGBColorSpace;
        const cvs = renderer.domElement;
        room.insertBefore(cvs, room.firstChild);

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x050407);
        scene.fog = new THREE.Fog(0x050407, 13, 34);
        // depth range fitted to the room and the view out through the screen, so near and far surfaces never flicker
        const camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.2, 80);

        const W = 20, D = 20, H = 6;            // room size (width, depth, height)
        const PURPLE = 0xd4a5ff, BLUE = 0x667eea;

        const LIGHT = Math.PI;   // three.js r155+ light units (same look as the classic lighting)
        scene.add(new THREE.AmbientLight(0x6a5a8a, 0.3 * LIGHT));
        [[PURPLE, 1.3, 0, 5, 1], [BLUE, 1.0, 0, 4, -7], [PURPLE, 0.7, 0, 4, 8]].forEach(([c, i, x, y, z]) => {
            const l = new THREE.PointLight(c, i * 1.4, 26, 0); l.position.set(x, y, z); scene.add(l);
        });

        const shellMat = new THREE.MeshStandardMaterial({ color: 0x07060a, roughness: 0.9, metalness: 0.1, side: THREE.BackSide });
        // the entrance wall (the box's +z side) is left open: in Room 1 it's the screen you look out through,
        // and Room 2 gets its own plain wall there
        const shell = new THREE.Mesh(new THREE.BoxGeometry(W, H, D), [shellMat, shellMat, shellMat, shellMat, new THREE.MeshBasicMaterial({ visible: false }), shellMat]);
        // the box's bottom sits 20 cm under the floor: if it were level with the floor, the two would fight to be drawn (flickering stripes)
        shell.scale.y = (H + 0.2) / H; shell.position.y = H / 2 - 0.1; scene.add(shell);
        const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(W, H, D)), new THREE.LineBasicMaterial({ color: PURPLE, transparent: true, opacity: 0.75 }));
        edges.position.y = H / 2; scene.add(edges);

        // polygonOffset pushes the floor slightly back in depth, so the grid on top of it always wins (no flicker)
        const floor = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshStandardMaterial({ color: 0x050408, roughness: 0.6, metalness: 0.3, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 2 }));
        floor.rotation.x = -Math.PI / 2; floor.userData.floor = true; scene.add(floor);
        const grid = new THREE.GridHelper(D, D, PURPLE, 0x3a2f4d);
        grid.material.transparent = true; grid.material.opacity = 0.3; grid.material.depthWrite = false;
        grid.renderOrder = 1;   // drawn after the floor
        grid.position.y = 0.03; grid.scale.set(W / D, 1, 1); scene.add(grid);

        // plus signs on the ceiling, like the site's plus grid
        const plus = [];
        for (let x = -W / 2 + 1; x < W / 2; x += 2) for (let z = -D / 2 + 1; z < D / 2; z += 2) {
            plus.push(x - 0.15, H - 0.01, z, x + 0.15, H - 0.01, z, x, H - 0.01, z - 0.15, x, H - 0.01, z + 0.15);
        }
        const plusGeo = new THREE.BufferGeometry(); plusGeo.setAttribute('position', new THREE.Float32BufferAttribute(plus, 3));
        scene.add(new THREE.LineSegments(plusGeo, new THREE.LineBasicMaterial({ color: PURPLE, transparent: true, opacity: 0.4 })));

        // the rooms share the walls, floor and ceiling; only one room's contents show at a time
        const welcomeRoom = new THREE.Group(), consultRoom = new THREE.Group(), processRoom = new THREE.Group(), workRoom = new THREE.Group(), priceRoom = new THREE.Group(), contactRoom = new THREE.Group(), folioRoom = new THREE.Group(), privacyRoom = new THREE.Group(), accessRoom = new THREE.Group(), socialRoom = new THREE.Group(), price1Room = new THREE.Group(), price2Room = new THREE.Group(), price3Room = new THREE.Group();
        scene.add(welcomeRoom, consultRoom, processRoom, workRoom, priceRoom, contactRoom, folioRoom, privacyRoom, accessRoom, socialRoom, price1Room, price2Room, price3Room);
        const ROOMS = { welcome: welcomeRoom, consult: consultRoom, process: processRoom, work: workRoom, pricing: priceRoom, contact: contactRoom, portfolio: folioRoom, privacy: privacyRoom, access: accessRoom, social: socialRoom, price1: price1Room, price2: price2Room, price3: price3Room };
        const ROOM_NAMES = { welcome: 'Welcome', consult: 'Before Your Consultation', process: 'How It Works', work: 'Our Work', pricing: 'Pricing Lobby', contact: 'Contact', portfolio: 'Portfolio', privacy: 'Privacy Policy', access: 'Accessibility Statement', social: 'Social Media', price1: 'Pricing · Level 1', price2: 'Pricing · Level 2', price3: 'Pricing · Level 3' };
        const roomClick = { welcome: [], consult: [], process: [], work: [], pricing: [], contact: [], portfolio: [], privacy: [], access: [], social: [], price1: [], price2: [], price3: [] };   // what can be clicked in each room
        const exits = [];   // every doorway: which room it's in, where it is, and where it leads
        let current = 'welcome';
        const disposables = [];
        function tex(w, h, paint) {
            const c = document.createElement('canvas'); c.width = w; c.height = h;
            paint(c.getContext('2d'), w, h);
            const t = new THREE.CanvasTexture(c);
            if ('colorSpace' in t) t.colorSpace = THREE.SRGBColorSpace;
            t.anisotropy = 4; disposables.push(t); return t;
        }
        const font = (wt, px) => wt + ' ' + px + 'px "Segoe UI", -apple-system, Roboto, Arial, sans-serif';

        // portfolio frames: up to 4 per side wall
        SITES.forEach((s, i) => {
            const side = i % 2 === 0 ? -1 : 1, slot = Math.floor(i / 2);
            const z = 7.2 - slot * 4.4;
            const t = tex(640, 400, (g, w, h) => {
                g.fillStyle = '#14111b'; g.fillRect(0, 0, w, h);
                g.fillStyle = s.color; g.fillRect(0, 0, w, 46);
                g.fillStyle = 'rgba(255,255,255,.85)'; for (let k = 0; k < 4; k++) g.fillRect(w - 230 + k * 52, 18, 38, 10);
                const grd = g.createLinearGradient(0, 70, 0, 250); grd.addColorStop(0, s.color + '88'); grd.addColorStop(1, s.color + '22');
                g.fillStyle = grd; g.fillRect(30, 70, w - 60, 180);
                g.fillStyle = '#fff'; g.font = font('800', 38); g.textAlign = 'center'; g.fillText(s.name.toUpperCase(), w / 2, 172, w - 90);
                g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(30, 280, 360, 16); g.fillRect(30, 310, 260, 16);
                g.fillStyle = s.color; g.fillRect(30, 342, 150, 34);
            });
            const pic = new THREE.Mesh(new THREE.PlaneGeometry(4, 2.5), new THREE.MeshBasicMaterial({ map: t }));
            pic.position.set(side * (W / 2 - 0.06), 2.6, z);
            pic.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;
            workRoom.add(pic);
            const frame = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.08, 2.7, 4.2)), new THREE.LineBasicMaterial({ color: PURPLE }));
            frame.position.set(side * (W / 2 - 0.08), 2.6, z); workRoom.add(frame);
            const plaque = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.35), new THREE.MeshBasicMaterial({ map: tex(512, 80, (g, w) => {
                g.fillStyle = '#0d0b11'; g.fillRect(0, 0, w, 80); g.fillStyle = '#d4a5ff'; g.font = font('700', 30); g.textAlign = 'center'; g.fillText(String(s.cat).toUpperCase(), w / 2, 52, w - 20);
            }) }));
            plaque.position.set(side * (W / 2 - 0.06), 1.0, z); plaque.rotation.y = pic.rotation.y; workRoom.add(plaque);
            pic.userData = { kind: 'site', data: s, glow: frame, label: 'View ' + s.name };
            roomClick.work.push(pic);
        });

        // a canvas texture that can be repainted (pricing switch, flipping cards, dot shimmer)
        function liveTex(w, h) {
            const c = document.createElement('canvas'); c.width = w; c.height = h;
            const t = new THREE.CanvasTexture(c);
            if ('colorSpace' in t) t.colorSpace = THREE.SRGBColorSpace;
            t.anisotropy = 4; disposables.push(t);
            return { tex: t, paint(fn) { const g = c.getContext('2d'); g.clearRect(0, 0, w, h); fn(g, w, h); t.needsUpdate = true; } };
        }
        const gems = [];   // pricing gems that spin (Level 1's for now)

        // ---- doorways ----
        // A glowing doorway with a sign above it, set into a wall.
        // wallZ: the wall it sits in; rotY: Math.PI for the entrance wall (faces the back of the room)
        function doorway(group, x, wallZ, rotY, signText, arrowLeft, userData) {
            const g = new THREE.Group(); g.position.set(x, 0, wallZ); g.rotation.y = rotY; group.add(g);
            if (userData.small) g.scale.setScalar(0.8);   // a quieter door, like a footer link
            const door = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 3.9), new THREE.MeshBasicMaterial({ map: tex(512, 768, (c, w, h) => {
                const grd = c.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, h * 0.6);
                grd.addColorStop(0, '#f0dcff'); grd.addColorStop(0.25, '#b580e6'); grd.addColorStop(0.7, '#3b2a6a'); grd.addColorStop(1, '#0d0b11');
                c.fillStyle = grd; c.fillRect(0, 0, w, h);
                c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 16; c.lineCap = 'round'; c.lineJoin = 'round';
                const d = arrowLeft ? -1 : 1;
                c.beginPath(); c.moveTo(w / 2 - 50 * d, h / 2 - 80); c.lineTo(w / 2 + 40 * d, h / 2); c.lineTo(w / 2 - 50 * d, h / 2 + 80); c.stroke();
            }) }));
            door.position.set(0, 1.95, 0.05); g.add(door);
            const frameLines = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2.9, 4.2, 0.1)), new THREE.LineBasicMaterial({ color: PURPLE }));
            frameLines.position.set(0, 2.1, 0.06); g.add(frameLines);
            const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.6), new THREE.MeshBasicMaterial({ map: tex(680, 120, (c, w) => {
                c.fillStyle = '#0d0b11'; c.fillRect(0, 0, w, 120); c.fillStyle = '#fff'; c.font = font('900', 60); c.textAlign = 'center'; c.fillText(signText, w / 2, 82, w - 30);
            }) }));
            sign.position.set(0, 4.7, 0.05); g.add(sign);
            door.userData = Object.assign({ glow: frameLines }, userData);
            // remember it for walking through, and for arriving here from the room it leads to
            const roomName = Object.keys(ROOMS).find(k => ROOMS[k] === group);
            exits.push({ room: roomName, to: userData.to, x: x, z: wallZ, nx: Math.sin(rotY), nz: Math.cos(rotY) });
            roomClick[roomName].push(door);
            return door;
        }

        // Welcome (the hub), in website order around the room: Before Your Consultation, then
        // Our Work, on the left wall; Pricing, then Contact Us, on the right wall
        doorway(welcomeRoom, -W / 2, -1, Math.PI / 2, 'BEFORE YOUR CONSULTATION  ›', false, { kind: 'room', to: 'consult', label: 'Go to Before Your Consultation' });
        doorway(welcomeRoom, -W / 2, -7, Math.PI / 2, 'OUR WORK  ›', false, { kind: 'room', to: 'work', label: 'Go to Our Work' });
        doorway(welcomeRoom, W / 2, -7, -Math.PI / 2, 'PRICING  ›', false, { kind: 'room', to: 'pricing', label: 'Go to Pricing' });
        // ...and Portfolio (under construction) in the far-left corner, next to Our Work
        doorway(welcomeRoom, -8.3, -D / 2, 0, 'PORTFOLIO  ›', false, { kind: 'room', to: 'portfolio', label: 'Go to Portfolio (under construction)' });
        // Social Media: the far wall's right side, across from Portfolio
        doorway(welcomeRoom, 8.3, -D / 2, 0, 'SOCIAL MEDIA  ›', false, { kind: 'room', to: 'social', label: 'Go to Social Media' });
        doorway(welcomeRoom, W / 2, -1, -Math.PI / 2, 'CONTACT US  ›', false, { kind: 'room', to: 'contact', label: 'Go to Contact' });

        // Before Your Consultation: on to How It Works (right wall, far end) and back to Welcome
        doorway(consultRoom, W / 2, -6.5, -Math.PI / 2, 'HOW IT WORKS  ›', false, { kind: 'room', to: 'process', label: 'Go to How It Works' });
        doorway(consultRoom, 0, D / 2, Math.PI, '‹  WELCOME', true, { kind: 'room', to: 'welcome', label: 'Back to Welcome' });

        // How It Works (a hallway): on to Our Work at the far end, back to Before Your Consultation behind
        doorway(processRoom, 0, -D / 2, 0, 'OUR WORK  ›', false, { kind: 'room', to: 'work', label: 'Go to Our Work' });
        doorway(processRoom, 0, D / 2, Math.PI, '‹  BEFORE YOUR CONSULTATION', true, { kind: 'room', to: 'consult', label: 'Back to Before Your Consultation' });

        // Our Work: Pricing and Contact Us doorways on the far wall...
        doorway(workRoom, -4.5, -D / 2, 0, 'PRICING  ›', false, { kind: 'room', to: 'pricing', label: 'Go to Pricing' });
        doorway(workRoom, 4.5, -D / 2, 0, 'CONTACT US  ›', false, { kind: 'room', to: 'contact', label: 'Go to Contact' });
        // ...and one back to Welcome in the entrance wall (behind the visitor on arrival)
        doorway(workRoom, 0, D / 2, Math.PI, '‹  WELCOME', true, { kind: 'room', to: 'welcome', label: 'Back to Welcome' });

        // Pricing: Our Work and Contact Us in the far corners of the side walls (so the pricing labels never cover them)
        doorway(priceRoom, W / 2, -8.4, -Math.PI / 2, 'CONTACT US  ›', false, { kind: 'room', to: 'contact', label: 'Go to Contact' });
        doorway(priceRoom, -W / 2, -8.4, Math.PI / 2, 'OUR WORK  ›', false, { kind: 'room', to: 'work', label: 'Go to Our Work' });
        // ...and one back to Welcome in the entrance wall
        doorway(priceRoom, 0, D / 2, Math.PI, '‹  WELCOME', true, { kind: 'room', to: 'welcome', label: 'Back to Welcome' });

        // Portfolio: back to Welcome in the entrance wall
        doorway(folioRoom, 0, D / 2, Math.PI, '‹  WELCOME', true, { kind: 'room', to: 'welcome', label: 'Back to Welcome' });

        // plain entrance walls (Welcome has the screen there instead)
        doorway(privacyRoom, 0, D / 2, Math.PI, '‹  CONTACT US', true, { kind: 'room', to: 'contact', label: 'Back to Contact Us' });
        doorway(accessRoom, 0, D / 2, Math.PI, '‹  CONTACT US', true, { kind: 'room', to: 'contact', label: 'Back to Contact Us' });
        doorway(socialRoom, 0, D / 2, Math.PI, '‹  WELCOME', true, { kind: 'room', to: 'welcome', label: 'Back to Welcome' });
        [consultRoom, processRoom, workRoom, priceRoom, folioRoom, privacyRoom, accessRoom, socialRoom, price1Room, price2Room, price3Room].forEach(grp => {
            const wall = new THREE.Mesh(new THREE.PlaneGeometry(W, H + 0.2), shellMat);
            wall.position.set(0, H / 2 - 0.1, D / 2); grp.add(wall);
        });

        // ---- Room 3: Contact ----
        // The Contact Us section in 3D: title on the far wall, Email and Phone cards
        // (click to email or call), a kiosk that opens the consultation form, the
        // dot shimmer on the walls, and a doorway back to Welcome.
        const EMAIL = 'TZwahlen@Flecha-WebDesign.com', PHONE = '(480) 995-7487', PHONE_HREF = 'tel:+14809957487';
        const wall3 = new THREE.Mesh(new THREE.PlaneGeometry(W, H + 0.2), shellMat);
        wall3.position.set(0, H / 2 - 0.1, D / 2); contactRoom.add(wall3);
        doorway(contactRoom, 0, D / 2, Math.PI, '‹  WELCOME', true, { kind: 'room', to: 'welcome', label: 'Back to Welcome' });
        // the Privacy Policy, like the footer link that comes after the Contact section: a smaller door on the left wall
        doorway(contactRoom, -W / 2, -3, Math.PI / 2, 'PRIVACY POLICY  ›', false, { kind: 'room', to: 'privacy', label: 'Go to the Privacy Policy', small: true });
        // and the Accessibility Statement straight across, on the right wall (same quieter door)
        doorway(contactRoom, W / 2, -3, -Math.PI / 2, 'ACCESSIBILITY  ›', false, { kind: 'room', to: 'access', label: 'Go to the Accessibility Statement', small: true });

        // the dot shimmer (like the website's Contact section): purple dots on the walls,
        // brightest toward the middle, with a soft light sweeping across every few seconds
        const backDots = liveTex(1000, 300), sideDots = liveTex(1000, 300);
        function paintDots(lt, t, phase) {
            lt.paint((g, w, h) => {
                const GAP = 15, PERIOD = 7, pos = (((t + phase) % PERIOD) / PERIOD) * (w + h + 400) - 200;
                for (let y = GAP / 2; y < h; y += GAP) for (let x = GAP / 2; x < w; x += GAP) {
                    const k = Math.max(0, 1 - Math.hypot((x - w / 2) / (w * 0.6), (y - h * 0.55) / (h * 0.9)));
                    const swp = Math.max(0, 1 - Math.abs(x + y - pos) / 110);
                    const a = Math.min(1, 0.14 + 0.5 * k * k + 0.65 * swp * swp * (0.35 + 0.65 * k));
                    const r = 1.6 + 1.2 * k + 0.9 * swp;
                    g.fillStyle = 'rgba(212,165,255,' + a.toFixed(2) + ')';
                    g.fillRect(x - r / 2, y - r / 2, r, r);
                }
            });
        }
        paintDots(backDots, 0, 0); paintDots(sideDots, 0, 2);
        const dotMat = (lt) => new THREE.MeshBasicMaterial({ map: lt.tex, transparent: true, depthWrite: false });
        const backWallDots = new THREE.Mesh(new THREE.PlaneGeometry(W, H), dotMat(backDots));
        backWallDots.position.set(0, H / 2, -D / 2 + 0.03); contactRoom.add(backWallDots);
        [-1, 1].forEach(sd => {
            const m = new THREE.Mesh(new THREE.PlaneGeometry(D, H), dotMat(sideDots));
            m.position.set(sd * (W / 2 - 0.03), H / 2, 0); m.rotation.y = -sd * Math.PI / 2; contactRoom.add(m);
        });

        // title on the far wall
        const contactTitle = new THREE.Mesh(new THREE.PlaneGeometry(9, 1.35), new THREE.MeshBasicMaterial({ fog: false, transparent: true, map: tex(1200, 180, (g, w, h) => {
            g.fillStyle = 'rgba(8,7,12,.92)'; g.fillRect(0, 0, w, h);
            g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = font('900', 96);
            if ('letterSpacing' in g) g.letterSpacing = '10px';
            g.fillText('CONTACT US', w / 2, h * 0.44);
            const lg = g.createLinearGradient(w / 2 - 120, 0, w / 2 + 120, 0); lg.addColorStop(0, 'rgba(212,165,255,0)'); lg.addColorStop(0.5, '#d4a5ff'); lg.addColorStop(1, 'rgba(212,165,255,0)');
            g.fillStyle = lg; g.fillRect(w / 2 - 120, h * 0.84, 240, 5);
        }) }));
        contactTitle.position.set(0, 4.75, -D / 2 + 0.06); contactRoom.add(contactTitle);

        // "Get in touch": Email and Phone cards on the left of the far wall
        const touch = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 0.55), new THREE.MeshBasicMaterial({ fog: false, transparent: true, map: tex(700, 92, (g, w, h) => {
            g.fillStyle = 'rgba(8,7,12,.9)'; g.fillRect(0, 0, w, h);
            g.fillStyle = '#fff'; g.font = font('800', 50); g.textBaseline = 'middle'; if ('letterSpacing' in g) g.letterSpacing = '5px';
            g.fillText('GET IN TOUCH', 10, h / 2 + 2);
        }) }));
        touch.position.set(-5.6, 3.55, -D / 2 + 0.06); contactRoom.add(touch);
        function contactCard(y, label, value, href, tipText) {
            const card = new THREE.Mesh(new THREE.PlaneGeometry(7.4, 1.15), new THREE.MeshBasicMaterial({ fog: false, map: tex(1110, 172, (g, w, h) => {
                g.fillStyle = '#16131c'; g.fillRect(0, 0, w, h);
                g.fillStyle = '#e8ccff'; g.font = font('800', 34); g.textBaseline = 'middle'; if ('letterSpacing' in g) g.letterSpacing = '4px';
                g.fillText(label, 36, 50);
                if ('letterSpacing' in g) g.letterSpacing = '0px';
                g.fillStyle = '#fff'; g.font = font('600', 54); g.fillText(value, 36, 118, w - 72);
            }) }));
            card.position.set(-5.6, y, -D / 2 + 0.07); contactRoom.add(card);
            const edge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(7.4, 1.15, 0.02)), new THREE.LineBasicMaterial({ color: 0x3a3a3a }));
            edge.position.copy(card.position); contactRoom.add(edge);
            card.userData = { kind: 'link', href: href, glow: edge, label: tipText };
            roomClick.contact.push(card);
        }
        contactCard(2.6, 'EMAIL:', EMAIL, 'mailto:' + EMAIL, 'Email us');
        contactCard(1.2, 'PHONE:', PHONE, PHONE_HREF, 'Call us');

        // the consultation kiosk: a glowing screen on a stand; click it to open the form
        const KIOSK = { x: 4.6, z: -5.6 };
        const kiosk = new THREE.Group(); kiosk.position.set(KIOSK.x, 0, KIOSK.z); contactRoom.add(kiosk);
        const kStand = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.5, 12), new THREE.MeshStandardMaterial({ color: 0x2a2236, metalness: 0.5, roughness: 0.4 }));
        kStand.position.y = 0.75; kiosk.add(kStand);
        const kFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.8, 0.1, 32), new THREE.MeshStandardMaterial({ color: 0x17131f, metalness: 0.4, roughness: 0.5 }));
        kFoot.position.y = 0.05; kiosk.add(kFoot);
        const kRing = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.035, 8, 64), new THREE.MeshBasicMaterial({ color: PURPLE }));
        kRing.rotation.x = Math.PI / 2; kRing.position.y = 0.03; kiosk.add(kRing);
        const kScreen = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.6), new THREE.MeshBasicMaterial({ fog: false, map: tex(680, 520, (g, w, h) => {
            g.fillStyle = '#1a1622'; g.fillRect(0, 0, w, h);
            g.fillStyle = '#fff'; g.font = font('800', 34); g.textAlign = 'center'; if ('letterSpacing' in g) g.letterSpacing = '3px';
            g.fillText('REQUEST A CONSULTATION', w / 2, 62, w - 40);
            if ('letterSpacing' in g) g.letterSpacing = '0px';
            g.textAlign = 'left'; g.font = font('400', 24);
            ['Your Name', 'Your Email', 'Your Phone Number', 'Preferred Date', 'Preferred Time'].forEach((ph, i) => {
                const y = 96 + i * 62;
                g.fillStyle = '#0a0a0a'; g.fillRect(40, y, w - 80, 46);
                g.strokeStyle = '#3a3a3a'; g.lineWidth = 2; g.strokeRect(40, y, w - 80, 46);
                g.fillStyle = '#a0a0a0'; g.fillText(ph, 56, y + 31);
            });
            g.fillStyle = '#d4a5ff'; g.fillRect(40, 418, w - 80, 66);
            g.fillStyle = '#000'; g.font = font('800', 28); g.textAlign = 'center'; if ('letterSpacing' in g) g.letterSpacing = '3px';
            g.fillText('CLICK TO BOOK  →', w / 2, 461);
        }) }));
        kScreen.position.set(0, 2.55, 0); kScreen.rotation.x = -0.12; kiosk.add(kScreen);
        const kFrame = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(3.55, 2.75, 0.08)), new THREE.LineBasicMaterial({ color: PURPLE }));
        kFrame.position.copy(kScreen.position); kFrame.rotation.copy(kScreen.rotation); kiosk.add(kFrame);
        const kLight = new THREE.PointLight(PURPLE, 1.4, 8, 0); kLight.position.set(0, 2.6, 1.2); kiosk.add(kLight);
        kScreen.userData = { kind: 'form', glow: kFrame, label: 'Request a consultation' };
        roomClick.contact.push(kScreen);

        // ---- Welcome: the first room (and the hub) ----
        // Like the website's Welcome section: the title and the mission on the far
        // wall with the plus grid around them (on every wall here), and the 3D Flecha
        // logo floating in front, over a glowing ring.
        const MISSION = [
            'We create purposeful, user-friendly websites for businesses, schools, and nonprofits.',
            'Our name, "Flecha" (Spanish for "arrow"), represents our mission: to point your business',
            'or organization in the right direction and help you move forward in the digital world.'
        ];
        // a wall of tiny + marks; clear = [left, top, right, bottom] (0..1) kept empty around the words
        function plusWall(w, h, clear) {
            return new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: tex(w, h, (g) => {
                g.strokeStyle = 'rgba(212,165,255,.34)'; g.lineWidth = 2;
                for (let y = 20; y < h; y += 40) for (let x = 20; x < w; x += 40) {
                    if (clear && x > clear[0] * w && x < clear[2] * w && y > clear[1] * h && y < clear[3] * h) continue;
                    g.beginPath(); g.moveTo(x - 6, y); g.lineTo(x + 6, y); g.moveTo(x, y - 6); g.lineTo(x, y + 6); g.stroke();
                }
            }) });
        }
        const welcomeBack = new THREE.Mesh(new THREE.PlaneGeometry(W, H), plusWall(2000, 600, [0.18, 0.03, 0.82, 0.5]));
        welcomeBack.position.set(0, H / 2, -D / 2 + 0.03); welcomeRoom.add(welcomeBack);
        const welcomeSide = plusWall(1600, 480);
        [-1, 1].forEach(sd => {
            const m = new THREE.Mesh(new THREE.PlaneGeometry(D, H), welcomeSide);
            m.position.set(sd * (W / 2 - 0.03), H / 2, 0); m.rotation.y = -sd * Math.PI / 2; welcomeRoom.add(m);
        });

        const welcomeTitle = new THREE.Mesh(new THREE.PlaneGeometry(12.4, 1.15), new THREE.MeshBasicMaterial({ fog: false, transparent: true, map: tex(2100, 195, (g, w, h) => {
            g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = font('900', 100);
            if ('letterSpacing' in g) g.letterSpacing = '10px';
            g.fillText('WELCOME TO FLECHA WEB DESIGN', w / 2, h * 0.42, w - 40);
            const lg = g.createLinearGradient(w / 2 - 140, 0, w / 2 + 140, 0); lg.addColorStop(0, 'rgba(212,165,255,0)'); lg.addColorStop(0.5, '#d4a5ff'); lg.addColorStop(1, 'rgba(212,165,255,0)');
            g.fillStyle = lg; g.fillRect(w / 2 - 140, h * 0.86, 280, 6);
        }) }));
        welcomeTitle.position.set(0, 5.1, -D / 2 + 0.06); welcomeRoom.add(welcomeTitle);
        const mission = new THREE.Mesh(new THREE.PlaneGeometry(11.8, 1.27), new THREE.MeshBasicMaterial({ fog: false, transparent: true, map: tex(1950, 210, (g, w) => {
            g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = 'rgba(224,224,224,.88)'; g.font = font('400', 42);
            MISSION.forEach((line, i) => g.fillText(line, w / 2, 40 + i * 65, w - 30));
        }) }));
        mission.position.set(0, 3.85, -D / 2 + 0.06); welcomeRoom.add(mission);

        // the 3D logo
        const LOGO = { x: 0, y: 1.45, z: -6.6 };
        const logo = new THREE.Group(); logo.position.set(LOGO.x, LOGO.y, LOGO.z); welcomeRoom.add(logo);
        const logoRing = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.04, 8, 96), new THREE.MeshBasicMaterial({ color: PURPLE }));
        logoRing.rotation.x = Math.PI / 2; logoRing.position.set(LOGO.x, 0.04, LOGO.z); welcomeRoom.add(logoRing);
        const logoLight = new THREE.PointLight(PURPLE, 2.0, 12, 0); logoLight.position.set(LOGO.x, 3.6, LOGO.z + 3.5); welcomeRoom.add(logoLight);
        const logoFill = new THREE.PointLight(0xffffff, 0.8, 9, 0); logoFill.position.set(LOGO.x - 3, 1.5, LOGO.z + 4); welcomeRoom.add(logoFill);

        // reads the logo file (a .glb made in Blender: plain meshes and colors, no textures)
        function glbToGroup(buf) {
            const dv = new DataView(buf);
            if (dv.getUint32(0, true) !== 0x46546C67) throw new Error('not a .glb file');
            const jsonLen = dv.getUint32(12, true);
            const json = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, jsonLen)));
            const bin = 20 + jsonLen + 8;
            const SIZE = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };
            const TYPE = { 5121: Uint8Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array };
            const read = (i) => {
                const a = json.accessors[i], v = json.bufferViews[a.bufferView], T = TYPE[a.componentType];
                const start = bin + (v.byteOffset || 0) + (a.byteOffset || 0);
                return new T(buf.slice(start, start + SIZE[a.type] * a.count * T.BYTES_PER_ELEMENT));
            };
            const mats = (json.materials || []).map(m => {
                const pbr = m.pbrMetallicRoughness || {}, c = pbr.baseColorFactor || [1, 1, 1, 1];
                const mat = new THREE.MeshStandardMaterial({ metalness: pbr.metallicFactor != null ? pbr.metallicFactor : 1, roughness: pbr.roughnessFactor != null ? pbr.roughnessFactor : 1, side: m.doubleSided ? THREE.DoubleSide : THREE.FrontSide });
                mat.color.setRGB(c[0], c[1], c[2]);   // glTF colors are linear, like three.js
                return mat;
            });
            function node(i) {
                const n = json.nodes[i], o = new THREE.Group();
                if (n.translation) o.position.fromArray(n.translation);
                if (n.rotation) o.quaternion.fromArray(n.rotation);
                if (n.scale) o.scale.fromArray(n.scale);
                if (n.mesh != null) json.meshes[n.mesh].primitives.forEach(p => {
                    const geo = new THREE.BufferGeometry();
                    geo.setAttribute('position', new THREE.BufferAttribute(read(p.attributes.POSITION), 3));
                    if (p.attributes.NORMAL != null) geo.setAttribute('normal', new THREE.BufferAttribute(read(p.attributes.NORMAL), 3));
                    else geo.computeVertexNormals();
                    if (p.indices != null) geo.setIndex(new THREE.BufferAttribute(read(p.indices), 1));
                    o.add(new THREE.Mesh(geo, p.material != null ? mats[p.material] : new THREE.MeshStandardMaterial()));
                });
                (n.children || []).forEach(c => o.add(node(c)));
                return o;
            }
            const root = new THREE.Group();
            json.scenes[json.scene || 0].nodes.forEach(i => root.add(node(i)));
            return root;
        }
        // if the file can't be loaded (for example, opening index.html straight from the computer), three simple chevrons stand in
        function standInLogo() {
            const sh = new THREE.Shape();
            sh.moveTo(-0.35, 1); sh.lineTo(0.35, 0); sh.lineTo(-0.35, -1); sh.lineTo(-0.05, -1); sh.lineTo(0.65, 0); sh.lineTo(-0.05, 1); sh.closePath();
            const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.6, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2 }); geo.center();
            const g = new THREE.Group();
            [0x5a3d70, 0x9a6fd0, 0xd4a5ff].forEach((c, i) => {
                const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.25, metalness: 0.5, roughness: 0.25 }));
                m.position.x = (i - 1) * 1.1; g.add(m);
            });
            return g;
        }
        function placeLogo(model, fromFile) {
            const holder = new THREE.Group();
            if (fromFile) model.rotation.y = -Math.PI / 2;   // the file's arrow points along -z: turn it to point right, faces toward the visitor
            holder.add(model);
            const box = new THREE.Box3().setFromObject(holder), size = box.getSize(new THREE.Vector3()), mid = box.getCenter(new THREE.Vector3());
            const k = 4.2 / Math.max(size.x, 0.001);   // about 4.2 m wide
            model.position.sub(mid);
            holder.scale.setScalar(k);
            logo.add(holder);
        }
        fetch('FlechaWebDesign_Logo.glb')
            .then(r => { if (!r.ok) throw new Error('logo ' + r.status); return r.arrayBuffer(); })
            .then(buf => placeLogo(glbToGroup(buf), true))
            .catch(() => placeLogo(standInLogo(), false));

        // ---- Before Your Consultation ----
        // Like the website's "Start Here" section: the title and intro on the far
        // wall with the plus grid, a real question from each part of the client
        // questionnaire on panels along the walls, and a consultation table in the
        // middle: the laptop opens the online questionnaire and the printed copy
        // downloads the PDF (the same links as the website's two buttons).
        const qLink = (sel, fallback) => { const a = document.querySelector('#questionnaire ' + sel); return a ? a.getAttribute('href') : fallback; };
        const Q_ONLINE = qLink('.step-q-btn--online', 'questionnaire.html');
        const Q_PDF = qLink('.step-q-btn--download', 'flecha-client-questionnaire.pdf');

        const consultBack = new THREE.Mesh(new THREE.PlaneGeometry(W, H), plusWall(2000, 600, [0.08, 0.03, 0.92, 0.48]));
        consultBack.position.set(0, H / 2, -D / 2 + 0.03); consultRoom.add(consultBack);
        [-1, 1].forEach(sd => {
            const m = new THREE.Mesh(new THREE.PlaneGeometry(D, H), welcomeSide);
            m.position.set(sd * (W / 2 - 0.03), H / 2, 0); m.rotation.y = -sd * Math.PI / 2; consultRoom.add(m);
        });
        const consultTitle = new THREE.Mesh(new THREE.PlaneGeometry(15, 2.0), new THREE.MeshBasicMaterial({ fog: false, transparent: true, map: tex(2250, 300, (g, w, h) => {
            g.textAlign = 'center'; g.textBaseline = 'middle';
            if ('letterSpacing' in g) g.letterSpacing = '8px';
            g.fillStyle = '#d4a5ff'; g.font = font('800', 40); g.fillText('START HERE', w / 2, 40);
            if ('letterSpacing' in g) g.letterSpacing = '10px';
            g.fillStyle = '#fff'; g.font = font('900', 100); g.fillText('BEFORE YOUR CONSULTATION', w / 2, 140, w - 40);
            const lg = g.createLinearGradient(w / 2 - 140, 0, w / 2 + 140, 0); lg.addColorStop(0, 'rgba(212,165,255,0)'); lg.addColorStop(0.5, '#d4a5ff'); lg.addColorStop(1, 'rgba(212,165,255,0)');
            g.fillStyle = lg; g.fillRect(w / 2 - 140, 222, 280, 6);
        }) }));
        consultTitle.position.set(0, 4.95, -D / 2 + 0.06); consultRoom.add(consultTitle);
        const consultIntro = new THREE.Mesh(new THREE.PlaneGeometry(13, 1.0), new THREE.MeshBasicMaterial({ fog: false, transparent: true, map: tex(1950, 150, (g, w) => {
            g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = 'rgba(224,224,224,.88)'; g.font = font('400', 42);
            g.fillText('Before we meet, we ask you to complete a short questionnaire about your organization, goals, and vision.', w / 2, 40, w - 30);
            g.fillText('This helps us make the most of our time together and come prepared with the right questions and ideas.', w / 2, 105, w - 30);
        }) }));
        consultIntro.position.set(0, 3.6, -D / 2 + 0.06); consultRoom.add(consultIntro);

        // question panels: section number and name, one real question, and its first few answer choices
        const QUESTIONS = [
            { n: 1, sec: 'About Your Business', q: 'How would you describe your business in one or two sentences?', a: [] },
            { n: 2, sec: 'Your Current Web Presence', q: 'Do you currently have a website?', a: ['Yes', 'No', 'Outdated or incomplete'] },
            { n: 3, sec: 'Goals & Purpose', q: 'What is the primary goal of your new website?', a: ['More calls', 'Online booking', 'Sell online'] },
            { n: 4, sec: 'Your Target Audience', q: 'Who are your primary customers?', a: ['Local', 'Families', 'Businesses'] },
            { n: 5, sec: 'Content & Assets', q: 'Do you have a logo?', a: ['Yes', 'Want a new one', 'Need one'] },
            { n: 6, sec: 'Features & Functionality', q: 'Which features do you need on your website?', a: ['Contact form', 'Gallery', 'Booking'] },
            { n: 7, sec: 'Timeline', q: 'When do you need your website to be live?', a: ['No hard deadline', 'Soon'] }
        ];
        function wrap(g, text, maxW) {
            const words = text.split(' '), lines = [];
            let line = '';
            words.forEach(wd => { const t = line ? line + ' ' + wd : wd; if (g.measureText(t).width > maxW && line) { lines.push(line); line = wd; } else line = t; });
            if (line) lines.push(line);
            return lines;
        }
        QUESTIONS.forEach((Q, i) => {
            const side = i < 4 ? -1 : 1, z = 6.2 - (i < 4 ? i : i - 4) * 4.1;
            const card = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.2), new THREE.MeshBasicMaterial({ fog: false, map: tex(680, 440, (g, w, h) => {
                g.fillStyle = '#16131c'; g.fillRect(0, 0, w, h);
                g.fillStyle = '#d4a5ff'; g.beginPath(); g.arc(58, 58, 30, 0, Math.PI * 2); g.fill();
                g.fillStyle = '#0d0b11'; g.font = font('900', 34); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(Q.n), 58, 60);
                g.textAlign = 'left'; g.fillStyle = '#d4a5ff'; g.font = font('800', 26);
                if ('letterSpacing' in g) g.letterSpacing = '3px';
                g.fillText(Q.sec.toUpperCase(), 104, 60, w - 124);
                if ('letterSpacing' in g) g.letterSpacing = '0px';
                g.fillStyle = '#fff'; g.font = font('700', 40); g.textBaseline = 'alphabetic';
                wrap(g, Q.q, w - 72).slice(0, 3).forEach((l, k) => g.fillText(l, 36, 160 + k * 52));
                // a few answer choices, like the real form
                let x = 36; g.font = font('500', 24); g.textBaseline = 'middle';
                if (Q.a.length) Q.a.forEach(c => {
                    const cw = g.measureText(c).width + 36;
                    if (x + cw > w - 30) return;
                    g.strokeStyle = 'rgba(212,165,255,.55)'; g.lineWidth = 2; g.strokeRect(x, 352, cw, 46);
                    g.fillStyle = 'rgba(224,224,224,.85)'; g.fillText(c, x + 18, 376); x += cw + 14;
                });
                else { g.fillStyle = '#0a0a0a'; g.fillRect(36, 340, w - 72, 64); g.strokeStyle = '#3a3a3a'; g.lineWidth = 2; g.strokeRect(36, 340, w - 72, 64); g.fillStyle = '#7a7a7a'; g.fillText('Your answer…', 54, 372); }
            }) }));
            card.position.set(side * (W / 2 - 0.07), 2.5, z); card.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2; consultRoom.add(card);
            const edge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.04, 2.3, 3.5)), new THREE.LineBasicMaterial({ color: PURPLE }));
            edge.position.set(side * (W / 2 - 0.08), 2.5, z); consultRoom.add(edge);
            card.userData = { kind: 'question', data: Q, glow: edge, label: 'Section ' + Q.n + ': ' + Q.sec };
            roomClick.consult.push(card);
        });

        // the consultation table: a laptop with the online questionnaire, a printed copy, two chairs
        const TABLE = { z: -4.6, w: 4.6, d: 1.8, h: 0.95 };
        const woodMat = new THREE.MeshStandardMaterial({ color: 0x1c1626, roughness: 0.5, metalness: 0.3 });
        const top = new THREE.Mesh(new THREE.BoxGeometry(TABLE.w, 0.08, TABLE.d), woodMat);
        top.position.set(0, TABLE.h, TABLE.z); consultRoom.add(top);
        const topEdge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(TABLE.w, 0.08, TABLE.d)), new THREE.LineBasicMaterial({ color: PURPLE, transparent: true, opacity: 0.8 }));
        topEdge.position.copy(top.position); consultRoom.add(topEdge);
        [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([sx, sz]) => {
            const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, TABLE.h, 0.08), woodMat);
            leg.position.set(sx * (TABLE.w / 2 - 0.15), TABLE.h / 2, TABLE.z + sz * (TABLE.d / 2 - 0.15)); consultRoom.add(leg);
        });
        // two chairs at the ends, facing each other across the table
        const chairMat = new THREE.MeshStandardMaterial({ color: 0x241d31, roughness: 0.6, metalness: 0.2 });
        [-1, 1].forEach(sd => {
            const c = new THREE.Group(); c.position.set(sd * (TABLE.w / 2 + 0.75), 0, TABLE.z); consultRoom.add(c);
            const seat = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.08, 0.75), chairMat); seat.position.y = 0.55; c.add(seat);
            const back = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.85, 0.75), chairMat); back.position.set(sd * 0.34, 1.0, 0); c.add(back);
            [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([lx, lz]) => {
                const l = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.55, 0.06), chairMat); l.position.set(lx * 0.32, 0.275, lz * 0.32); c.add(l);
            });
        });
        const tableLight = new THREE.PointLight(PURPLE, 1.6, 9, 0); tableLight.position.set(0, 3.6, TABLE.z + 1.5); consultRoom.add(tableLight);

        // the laptop, open, its screen showing the questionnaire
        const laptop = new THREE.Group(); laptop.position.set(-1.0, TABLE.h + 0.04, TABLE.z + 0.15); laptop.rotation.y = 0.12; consultRoom.add(laptop);
        const lapMat = new THREE.MeshStandardMaterial({ color: 0x2a2236, metalness: 0.6, roughness: 0.35 });
        const lapBase = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.04, 0.85), lapMat); lapBase.position.y = 0.02; laptop.add(lapBase);
        const lapLid = new THREE.Group(); lapLid.position.set(0, 0.04, -0.42); lapLid.rotation.x = -0.28; laptop.add(lapLid);
        const lidBack = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.82, 0.03), lapMat); lidBack.position.y = 0.41; lapLid.add(lidBack);
        const lapScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.74), new THREE.MeshBasicMaterial({ fog: false, map: tex(600, 370, (g, w, h) => {
            g.fillStyle = '#0d0b11'; g.fillRect(0, 0, w, h);
            g.fillStyle = '#fff'; g.font = font('800', 30); g.textAlign = 'center'; g.fillText('CLIENT QUESTIONNAIRE', w / 2, 52);
            g.fillStyle = 'rgba(212,165,255,.25)'; g.fillRect(60, 76, w - 120, 10); g.fillStyle = '#d4a5ff'; g.fillRect(60, 76, (w - 120) * 0.3, 10);
            g.textAlign = 'left'; g.font = font('400', 20);
            ['Business name', 'Industry', 'Primary goal'].forEach((ph, i) => {
                const y = 108 + i * 58; g.fillStyle = '#16131c'; g.fillRect(60, y, w - 120, 42); g.strokeStyle = '#3a3a3a'; g.lineWidth = 2; g.strokeRect(60, y, w - 120, 42);
                g.fillStyle = '#9a9a9a'; g.fillText(ph, 76, y + 28);
            });
            g.fillStyle = '#d4a5ff'; g.fillRect(60, 292, w - 120, 52);
            g.fillStyle = '#0d0b11'; g.font = font('800', 24); g.textAlign = 'center'; g.fillText('FILL OUT ONLINE  ↗', w / 2, 326);
        }) }));
        lapScreen.position.set(0, 0.41, 0.02); lapLid.add(lapScreen);

        // the printed questionnaire: a small stack of paper and a pen
        const paper = new THREE.Group(); paper.position.set(1.1, TABLE.h + 0.04, TABLE.z + 0.2); paper.rotation.y = -0.18; consultRoom.add(paper);
        const sheetTex = tex(420, 560, (g, w, h) => {
            g.fillStyle = '#efe9f7'; g.fillRect(0, 0, w, h);
            g.fillStyle = '#3c3489'; g.font = font('900', 30); g.textAlign = 'center'; g.fillText('FLECHA', w / 2, 56);
            g.font = font('700', 22); g.fillText('Client Questionnaire', w / 2, 92);
            g.fillStyle = 'rgba(60,52,137,.35)'; for (let i = 0; i < 9; i++) { g.fillRect(40, 130 + i * 44, 120, 8); g.fillRect(40, 146 + i * 44, w - 80, 2); }
        });
        for (let i = 0; i < 4; i++) {
            const sh = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.82), new THREE.MeshStandardMaterial({ map: i === 3 ? sheetTex : null, color: i === 3 ? 0xffffff : 0xd9d2e6, roughness: 0.9, side: THREE.DoubleSide }));
            sh.rotation.x = -Math.PI / 2; sh.rotation.z = (i - 2) * 0.04; sh.position.y = 0.004 + i * 0.006; paper.add(sh);
        }
        const pen = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.55, 10), new THREE.MeshStandardMaterial({ color: PURPLE, emissive: 0x3c2a5a }));
        pen.rotation.z = Math.PI / 2; pen.rotation.y = 0.5; pen.position.set(0.45, 0.03, 0.05); paper.add(pen);
        // an invisible box over the stack so it's easy to click
        const paperHit = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.2, 1.0), new THREE.MeshBasicMaterial({ visible: false }));
        paperHit.position.y = 0.1; paper.add(paperHit);

        // floating labels above both, also clickable
        function floatLabel(text, x) {
            const s = new THREE.Sprite(new THREE.SpriteMaterial({ fog: false, transparent: true, map: tex(560, 120, (g, w, h) => {
                g.fillStyle = 'rgba(13,11,17,.92)'; g.fillRect(0, 0, w, h);
                g.strokeStyle = '#d4a5ff'; g.lineWidth = 4; g.strokeRect(2, 2, w - 4, h - 4);
                g.fillStyle = '#fff'; g.font = font('900', 46); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 2, w - 30);
            }) }));
            s.scale.set(1.6, 0.34, 1); s.position.set(x, TABLE.h + 1.1, TABLE.z + 0.2); consultRoom.add(s);
            return s;
        }
        const onlineLabel = floatLabel('FILL OUT ONLINE  ↗', -1.0), pdfLabel = floatLabel('DOWNLOAD PDF  ⬇', 1.1);
        const onlineData = { kind: 'url', href: Q_ONLINE, label: 'Fill out the questionnaire online' };
        const pdfData = { kind: 'url', href: Q_PDF, download: true, label: 'Download the questionnaire (PDF)' };
        [lapScreen, onlineLabel].forEach(o => { o.userData = onlineData; roomClick.consult.push(o); });
        [paperHit, pdfLabel].forEach(o => { o.userData = pdfData; roomClick.consult.push(o); });

        // ---- How It Works: a hallway with the four steps ----
        // Like the website's How It Works section: each step's card on the left wall
        // and its purple drawing on the right wall. A drawing draws itself in (like
        // on the website) the first time you walk up to it, and the progress line
        // down the middle of the floor fills as you walk. Text matches index.html.
        const HALL = 4;   // the hallway's half-width (m): walls at x = -4 and +4
        const STEPS = [
            { n: 1, title: 'Free Consultation', time: '30 minutes', remind: true,
              desc: 'We start with a friendly conversation about your vision, goals, and what success looks like for you. No pressure, no jargon—just getting to know your organization.' },
            { n: 2, title: 'Custom Proposal', time: '2-3 business days',
              desc: "You'll receive a clear proposal with timeline, deliverables, and pricing. No surprises, no hidden fees. You approve before we begin any work." },
            { n: 3, title: 'Design & Build', time: '2-4 weeks',
              desc: "We handle all the technical stuff while keeping you in the loop. You'll see progress updates and give feedback in plain language—we translate it into code." },
            { n: 4, title: 'Launch & Support', time: 'Ongoing',
              desc: "We'll guide you through launch day and show you how to make simple updates. Plus, we're here if you need help down the road." }
        ];
        const STEP_Z = [3, -0.8, -4.6, -8.3];   // where each step is along the hallway

        // the hallway walls (inside the room's shell), with purple lines along the floor and ceiling
        const hallWallMat = new THREE.MeshStandardMaterial({ color: 0x0c0a10, roughness: 0.9, metalness: 0.1, side: THREE.DoubleSide });
        [-1, 1].forEach(sd => {
            const wall = new THREE.Mesh(new THREE.PlaneGeometry(D, H + 0.2), hallWallMat);
            wall.position.set(sd * HALL, H / 2 - 0.1, 0); wall.rotation.y = Math.PI / 2; processRoom.add(wall);
            const lines = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints([
                new THREE.Vector3(sd * (HALL - 0.02), 0.02, -D / 2), new THREE.Vector3(sd * (HALL - 0.02), 0.02, D / 2),
                new THREE.Vector3(sd * (HALL - 0.02), H - 0.02, -D / 2), new THREE.Vector3(sd * (HALL - 0.02), H - 0.02, D / 2)
            ]), new THREE.LineBasicMaterial({ color: PURPLE, transparent: true, opacity: 0.75 }));
            processRoom.add(lines);
        });
        [3, -4.5].forEach(z => { const l = new THREE.PointLight(PURPLE, 1.3, 11, 0); l.position.set(0, 4.8, z); processRoom.add(l); });

        // title banner hanging from the ceiling
        const hiwBanner = new THREE.Mesh(new THREE.PlaneGeometry(6.6, 1.15), new THREE.MeshBasicMaterial({ fog: false, transparent: true, map: tex(1320, 230, (g, w, h) => {
            g.fillStyle = 'rgba(8,7,12,.9)'; g.fillRect(0, 0, w, h);
            g.textAlign = 'center'; g.textBaseline = 'middle';
            if ('letterSpacing' in g) g.letterSpacing = '10px';
            g.fillStyle = '#fff'; g.font = font('900', 92); g.fillText('HOW IT WORKS', w / 2, 92, w - 40);
            const lg = g.createLinearGradient(w / 2 - 110, 0, w / 2 + 110, 0); lg.addColorStop(0, 'rgba(212,165,255,0)'); lg.addColorStop(0.5, '#d4a5ff'); lg.addColorStop(1, 'rgba(212,165,255,0)');
            g.fillStyle = lg; g.fillRect(w / 2 - 110, 150, 220, 5);
            if ('letterSpacing' in g) g.letterSpacing = '5px';
            g.fillStyle = '#a0a0a0'; g.font = font('400', 30); g.fillText('SIMPLE STEPS, NO TECH KNOWLEDGE REQUIRED', w / 2, 195, w - 40);
        }) }));
        hiwBanner.position.set(0, 4.85, -0.5); processRoom.add(hiwBanner);

        // the step cards (left wall), like the website's cards
        STEPS.forEach((S, k) => {
            const card = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.6), new THREE.MeshBasicMaterial({ fog: false, map: tex(680, 520, (g, w, h) => {
                g.fillStyle = '#1a1a1a'; g.fillRect(0, 0, w, h);
                g.strokeStyle = '#3a3a3a'; g.lineWidth = 3; g.strokeRect(1.5, 1.5, w - 3, h - 3);
                g.textBaseline = 'alphabetic'; g.textAlign = 'left';
                if ('letterSpacing' in g) g.letterSpacing = '5px';
                g.fillStyle = '#d4a5ff'; g.font = font('700', 20); g.fillText('STEP ' + S.n + ' OF 4', 40, 52);
                if ('letterSpacing' in g) g.letterSpacing = '0px';
                g.beginPath(); g.arc(78, 112, 38, 0, Math.PI * 2); g.fill();
                g.fillStyle = '#000'; g.font = font('900', 40); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(S.n), 78, 114);
                g.textAlign = 'left'; g.textBaseline = 'middle';
                if ('letterSpacing' in g) g.letterSpacing = '3px';
                g.fillStyle = '#fff'; g.font = font('900', 38);
                const tl = wrap(g, S.title.toUpperCase(), w - 180);
                tl.forEach((l, i) => g.fillText(l, 136, 112 + (i - (tl.length - 1) / 2) * 42));
                if ('letterSpacing' in g) g.letterSpacing = '0px';
                g.textBaseline = 'alphabetic'; g.fillStyle = '#e0e0e0'; g.font = font('400', 25);
                const dl = wrap(g, S.desc, w - 80);
                dl.forEach((l, i) => g.fillText(l, 40, 196 + i * 37));
                let y = 196 + dl.length * 37 + 12;
                if (S.remind) {
                    g.fillStyle = '#fff'; g.font = font('400', 23); g.fillText("Haven't filled out the questionnaire yet?", 40, y);
                    const rw = g.measureText("Haven't filled out the questionnaire yet? ").width;
                    g.fillStyle = '#d4a5ff'; g.fillText('Do it here →', 40 + rw, y);
                    g.fillRect(40 + rw, y + 4, g.measureText('Do it here →').width, 2);
                }
                // the time pill
                g.font = font('700', 20); if ('letterSpacing' in g) g.letterSpacing = '2px';
                const pt = S.time.toUpperCase(), pw = g.measureText(pt).width + 44, py = h - 74;
                g.fillStyle = 'rgba(139,122,184,.2)'; g.strokeStyle = '#d4a5ff'; g.lineWidth = 2;
                g.beginPath(); if (g.roundRect) g.roundRect(40, py, pw, 44, 22); else g.rect(40, py, pw, 44); g.fill(); g.stroke();
                g.fillStyle = '#e8ccff'; g.textBaseline = 'middle'; g.fillText(pt, 62, py + 23);
            }) }));
            card.position.set(-HALL + 0.03, 2.6, STEP_Z[k]); card.rotation.y = Math.PI / 2; processRoom.add(card);
            const edge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.02, 2.7, 3.5)), new THREE.LineBasicMaterial({ color: PURPLE }));
            edge.position.set(-HALL + 0.04, 2.6, STEP_Z[k]); processRoom.add(edge);
            card.userData = { kind: 'step', data: S, glow: edge, label: 'Step ' + S.n + ': ' + S.title };
            roomClick.process.push(card);

            // the big glowing number on the floor
            const plate = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: tex(256, 256, (g, w, h) => {
                const grd = g.createRadialGradient(w / 2, h / 2, 40, w / 2, h / 2, w / 2); grd.addColorStop(0, 'rgba(212,165,255,.35)'); grd.addColorStop(1, 'rgba(212,165,255,0)');
                g.fillStyle = grd; g.fillRect(0, 0, w, h);
                g.strokeStyle = '#d4a5ff'; g.lineWidth = 8; g.beginPath(); g.arc(w / 2, h / 2, 82, 0, Math.PI * 2); g.stroke();
                g.fillStyle = '#e8ccff'; g.font = font('900', 110); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(S.n), w / 2, h / 2 + 6);
            }) }));
            plate.rotation.x = -Math.PI / 2; plate.position.set(0, 0.05, STEP_Z[k]); plate.renderOrder = 2; processRoom.add(plate);
        });

        // the drawings (right wall): the website's four icons, drawn line by line onto a canvas
        const rrect = (x, y, w, h, r) => 'M' + (x + r) + ' ' + y + 'H' + (x + w - r) + 'a' + r + ' ' + r + ' 0 0 1 ' + r + ' ' + r + 'V' + (y + h - r) + 'a' + r + ' ' + r + ' 0 0 1 ' + (-r) + ' ' + r + 'H' + (x + r) + 'a' + r + ' ' + r + ' 0 0 1 ' + (-r) + ' ' + (-r) + 'V' + (y + r) + 'a' + r + ' ' + r + ' 0 0 1 ' + r + ' ' + (-r) + 'Z';
        const circ = (cx, cy, r) => 'M' + (cx - r) + ' ' + cy + 'a' + r + ' ' + r + ' 0 1 0 ' + 2 * r + ' 0a' + r + ' ' + r + ' 0 1 0 ' + (-2 * r) + ' 0';
        const ICONS = [
            { vb: [160, 120], sw: 3.2, stagger: 0.13, lines: [circ(36, 70, 11), 'M14 116 C14 98 24 88 36 88 C48 88 58 98 58 116', circ(124, 70, 11), 'M102 116 C102 98 112 88 124 88 C136 88 146 98 146 116',
                'M18 10 H58 a8 8 0 0 1 8 8 V34 a8 8 0 0 1 -8 8 H34 L26 50 V42 H18 a8 8 0 0 1 -8 -8 V18 a8 8 0 0 1 8 -8 Z', 'M20 22 H54', 'M20 31 H42',
                'M102 10 H142 a8 8 0 0 1 8 8 V34 a8 8 0 0 1 -8 8 H134 V50 L126 42 H102 a8 8 0 0 1 -8 -8 V18 a8 8 0 0 1 8 -8 Z', 'M104 22 H140', 'M104 31 H124'] },
            { vb: [120, 120], sw: 3.6, stagger: 0.2, lines: ['M30 12 H72 L92 32 V92 a6 6 0 0 1 -6 6 H30 a6 6 0 0 1 -6 -6 V18 a6 6 0 0 1 6 -6 Z', 'M72 12 V32 H92', 'M36 46 H80', 'M36 58 H80', 'M36 70 H62', null,
                'M34 88 C37 78 41 78 41 86 C41 92 45 80 49 84 C53 88 54 80 60 82 S68 86 72 80'],
              pops: [{ at: 1.5, c: [90, 92, 15], d: 'M83 92 L88 97 L97 86' }] },
            { vb: [120, 100], sw: 3, stagger: 0.22, lines: [rrect(14, 12, 92, 62, 6), 'M60 74V88M44 88H76', 'M26 26H60', rrect(26, 38, 68, 10, 5)],
              bars: [{ at: 0.9, x: 29, y: 41, w: 62, h: 4 }], pops: [{ at: 1.6, c: [98, 20, 14], d: 'M92 20L96.5 24.5L104 15' }] },
            { vb: [24, 30], sw: 1.1, stagger: 0.12, rot: 35, lines: ['M12 15a4 4 0 0 0 4-4c0-3-2-6-4-9-2 3-4 6-4 9a4 4 0 0 0 4 4z', null, null, 'M9.5 14l-2 4', 'M14.5 14l2 4', null,
                'M10.5 19c-.5 1.8.2 3 1.5 3s2-1.2 1.5-3', null, 'M9 24.5V27', 'M12 25.5V29', 'M15 24.5V27'] }
        ];
        // each line's length, measured once with a hidden SVG (needed to draw it in bit by bit)
        (function measure() {
            const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
            svg.setAttribute('width', '0'); svg.setAttribute('height', '0'); svg.style.position = 'absolute';
            document.body.appendChild(svg);
            ICONS.forEach(ic => { ic.parts = ic.lines.map((d, i) => {
                if (!d) return null;
                const pe = document.createElementNS(ns, 'path'); pe.setAttribute('d', d); svg.appendChild(pe);
                let len = 0; try { len = pe.getTotalLength(); } catch (e) { len = 0; }
                return { path: new Path2D(d), len: len || 1000, i: i };
            }).filter(Boolean); });
            svg.remove();
        })();
        const DRAW_TIME = 2.1;   // seconds for a drawing to finish (same as the website)
        function paintIcon(lt, ic, t) {   // t = seconds since the drawing started
            lt.paint((g, w, h) => {
                const grd = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w * 0.47); grd.addColorStop(0, 'rgba(212,165,255,.12)'); grd.addColorStop(1, 'rgba(212,165,255,0)');
                g.fillStyle = grd; g.fillRect(0, 0, w, h);
                const k = Math.min(w * 0.7 / ic.vb[0], h * 0.66 / ic.vb[1]);
                g.save(); g.translate(w / 2, h / 2);
                if (ic.rot) g.rotate(ic.rot * Math.PI / 180);
                g.scale(k, k); g.translate(-ic.vb[0] / 2, -ic.vb[1] / 2);
                g.strokeStyle = '#d4a5ff'; g.lineWidth = ic.sw; g.lineCap = 'round'; g.lineJoin = 'round';
                // a faint outline of the whole drawing first, so the panel never looks empty
                g.globalAlpha = 0.13; ic.parts.forEach(p => g.stroke(p.path)); g.globalAlpha = 1;
                ic.parts.forEach(p => {
                    const x = Math.max(0, Math.min(1, (t - p.i * ic.stagger) / 0.75)), e = x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
                    if (e <= 0) return;
                    if (e < 1) g.setLineDash([p.len * e, p.len * 2]); else g.setLineDash([]);
                    g.stroke(p.path);
                });
                g.setLineDash([]);
                (ic.bars || []).forEach(b => {
                    const x = Math.max(0, Math.min(1, (t - b.at) / 0.8)), e = x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
                    if (e > 0) { g.fillStyle = '#d4a5ff'; g.beginPath(); if (g.roundRect) g.roundRect(b.x, b.y, b.w * e, b.h, 2); else g.rect(b.x, b.y, b.w * e, b.h); g.fill(); }
                });
                (ic.pops || []).forEach(pp => {
                    const x = Math.max(0, Math.min(1, (t - pp.at) / 0.45));
                    if (x <= 0) return;
                    const sc = 0.3 + 0.7 * (1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2));   // a little overshoot, like the website's pop
                    g.save(); g.translate(pp.c[0], pp.c[1]); g.scale(sc, sc); g.translate(-pp.c[0], -pp.c[1]);
                    g.fillStyle = '#0a0a0a'; g.beginPath(); g.arc(pp.c[0], pp.c[1], pp.c[2], 0, Math.PI * 2); g.fill(); g.stroke();
                    g.stroke(new Path2D(pp.d)); g.restore();
                });
                g.restore();
            });
        }
        const drawings = STEPS.map((S, k) => {
            const lt = liveTex(600, 600);
            const m = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), new THREE.MeshBasicMaterial({ fog: false, transparent: true, depthWrite: false, map: lt.tex }));
            m.position.set(HALL - 0.03, 2.6, STEP_Z[k]); m.rotation.y = -Math.PI / 2; processRoom.add(m);
            m.userData = { kind: 'step', data: S, label: 'Step ' + S.n + ': ' + S.title };
            roomClick.process.push(m);
            const d = { lt: lt, ic: ICONS[k], start: -1, done: false };
            paintIcon(lt, d.ic, 0);   // just the faint outline until you walk up to it
            return d;
        });
        function resetDrawings() { drawings.forEach(d => { d.start = -1; d.done = false; paintIcon(d.lt, d.ic, reduceMotion.matches ? 99 : 0); if (reduceMotion.matches) d.done = true; }); }

        // the progress line down the middle of the floor: one segment per step, filling as you walk past it
        const segs = STEP_Z.map(z => {
            const base = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 3.6), new THREE.MeshBasicMaterial({ color: 0x3a3a3a, transparent: true, opacity: 0.9, depthWrite: false }));
            base.rotation.x = -Math.PI / 2; base.position.set(0, 0.04, z); base.renderOrder = 1; processRoom.add(base);
            const geo = new THREE.PlaneGeometry(0.1, 3.6); geo.translate(0, -1.8, 0);   // grows from the near end
            const fill = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: PURPLE, depthWrite: false }));
            fill.rotation.x = -Math.PI / 2; fill.position.set(0, 0.045, z + 1.8); fill.renderOrder = 1; fill.scale.y = 0.0001; processRoom.add(fill);
            return { z: z, fill: fill };
        });
        function updateHall(now) {
            const t = now / 1000;
            segs.forEach(sg => { sg.fill.scale.y = Math.max(0.0001, Math.min(1, (sg.z + 1.8 - me.z) / 3.6)); });
            drawings.forEach((d, k) => {
                if (d.done) return;
                if (d.start < 0) { if (me.z < STEP_Z[k] + 8) d.start = t; else return; }   // walked up to it: start drawing
                const el = t - d.start;
                paintIcon(d.lt, d.ic, el);
                if (el > DRAW_TIME + 0.3) d.done = true;
            });
        }

        // ---- Portfolio: under construction ----
        // Nothing to show yet, so the room is a friendly construction site: a big
        // sign, caution tape across the room (you can't walk past it), traffic
        // cones, barricades with blinking amber lights, crates and empty frames.
        const AMBER = 0xffb020;
        const folioBack = new THREE.Mesh(new THREE.PlaneGeometry(W, H), plusWall(2000, 600, [0.12, 0.05, 0.88, 0.72]));
        folioBack.position.set(0, H / 2, -D / 2 + 0.03); folioRoom.add(folioBack);
        [-1, 1].forEach(sd => {
            const m = new THREE.Mesh(new THREE.PlaneGeometry(D, H), welcomeSide);
            m.position.set(sd * (W / 2 - 0.03), H / 2, 0); m.rotation.y = -sd * Math.PI / 2; folioRoom.add(m);
        });
        const hazard = (g, x, y, w, h, s) => {   // yellow and black diagonal stripes
            g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
            g.fillStyle = '#ffc21a'; g.fillRect(x, y, w, h); g.fillStyle = '#111';
            for (let i = -h; i < w + h; i += s * 2) { g.beginPath(); g.moveTo(x + i, y + h); g.lineTo(x + i + s, y + h); g.lineTo(x + i + s + h, y); g.lineTo(x + i + h, y); g.closePath(); g.fill(); }
            g.restore();
        };
        // the big sign on the far wall
        const folioSign = new THREE.Mesh(new THREE.PlaneGeometry(12, 4.2), new THREE.MeshBasicMaterial({ fog: false, map: tex(1800, 630, (g, w, h) => {
            hazard(g, 0, 0, w, h, 34);
            g.fillStyle = '#0d0b11'; g.fillRect(30, 30, w - 60, h - 60);
            g.strokeStyle = '#d4a5ff'; g.lineWidth = 3; g.strokeRect(46, 46, w - 92, h - 92);
            g.textAlign = 'center'; g.textBaseline = 'middle';
            if ('letterSpacing' in g) g.letterSpacing = '14px';
            g.fillStyle = '#fff'; g.font = font('900', 140); g.fillText('PORTFOLIO', w / 2, 175, w - 140);
            if ('letterSpacing' in g) g.letterSpacing = '8px';
            g.fillStyle = '#ffc21a'; g.font = font('900', 74); g.fillText('⚠  UNDER CONSTRUCTION  ⚠', w / 2, 315, w - 140);
            if ('letterSpacing' in g) g.letterSpacing = '0px';
            g.fillStyle = 'rgba(224,224,224,.9)'; g.font = font('400', 46);
            g.fillText("We're building something great. Our client projects are coming soon.", w / 2, 440, w - 160);
            g.fillStyle = '#d4a5ff'; g.font = font('700', 40); g.fillText('Click here to see our work in the meantime  ›', w / 2, 525, w - 160);
        }) }));
        folioSign.position.set(0, 3.3, -D / 2 + 0.06); folioRoom.add(folioSign);
        const folioSignEdge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(12.1, 4.3, 0.02)), new THREE.LineBasicMaterial({ color: PURPLE }));
        folioSignEdge.position.set(0, 3.3, -D / 2 + 0.07); folioRoom.add(folioSignEdge);
        folioSign.userData = { kind: 'folio', glow: folioSignEdge, label: 'Portfolio: coming soon' };
        roomClick.portfolio.push(folioSign);

        // caution tape across the room (two strips, slightly sagging), and you can't walk past it
        const TAPE_Z = -3.2;
        const tapeTex = tex(1024, 64, (g, w, h) => {
            g.fillStyle = '#ffc21a'; g.fillRect(0, 0, w, h);
            g.fillStyle = '#111'; g.fillRect(0, 0, w, 6); g.fillRect(0, h - 6, w, 6);
            g.font = font('900', 34); g.textBaseline = 'middle'; if ('letterSpacing' in g) g.letterSpacing = '4px';
            g.fillText('CAUTION  ✦  UNDER CONSTRUCTION  ✦  ', 12, h / 2 + 2);
        });
        tapeTex.wrapS = THREE.RepeatWrapping; tapeTex.repeat.set(2.5, 1);
        [[1.15, 0.05], [0.7, -0.04]].forEach(([y, tilt]) => {
            const tape = new THREE.Mesh(new THREE.PlaneGeometry(W, 0.22, 24, 1), new THREE.MeshBasicMaterial({ map: tapeTex, side: THREE.DoubleSide }));
            const pos = tape.geometry.attributes.position;
            for (let i = 0; i < pos.count; i++) { const x = pos.getX(i); pos.setY(i, pos.getY(i) - 0.12 * (1 - Math.pow(x / (W / 2), 2))); }   // a little sag in the middle
            tape.position.set(0, y, TAPE_Z); tape.rotation.z = tilt * 0.1; tape.rotation.y = tilt; folioRoom.add(tape);
        });

        // traffic cones along the tape
        const coneMat = new THREE.MeshStandardMaterial({ color: 0xff6a1a, roughness: 0.5, emissive: 0x401000 });
        const stripeMat = new THREE.MeshStandardMaterial({ color: 0xf2f2f2, roughness: 0.4, emissive: 0x303030 });
        const baseMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.8 });
        [-8, -5.2, 5.2, 8].forEach((x, i) => {
            const c = new THREE.Group(); c.position.set(x, 0, TAPE_Z + 0.5 + (i % 2) * 0.3); folioRoom.add(c);
            const base = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.06, 0.62), baseMat); base.position.y = 0.03; c.add(base);
            const cone = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.9, 24, 1, true), coneMat); cone.position.y = 0.51; c.add(cone);
            const band = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.17, 0.12, 24, 1, true), stripeMat); band.position.y = 0.62; c.add(band);
        });

        // two sawhorse barricades with hazard boards and blinking amber lights
        const boardTex = tex(512, 96, (g, w, h) => hazard(g, 0, 0, w, h, 26));
        const legMat = new THREE.MeshStandardMaterial({ color: 0x2a2236, roughness: 0.7 });
        const blinkers = [];
        [-2.4, 2.4].forEach((x, i) => {
            const b = new THREE.Group(); b.position.set(x, 0, TAPE_Z + 0.9); b.rotation.y = i ? -0.12 : 0.12; folioRoom.add(b);
            const board = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.3, 0.06), [legMat, legMat, legMat, legMat, new THREE.MeshStandardMaterial({ map: boardTex, emissive: 0x332200 }), new THREE.MeshStandardMaterial({ map: boardTex, emissive: 0x332200 })]);
            board.position.y = 0.95; b.add(board);
            [-0.85, 0.85].forEach(lx => [-1, 1].forEach(sz => {
                const leg = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.05, 0.07), legMat);
                leg.position.set(lx, 0.5, sz * 0.18); leg.rotation.x = sz * 0.3; b.add(leg);
            }));
            const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), new THREE.MeshBasicMaterial({ color: AMBER }));
            lamp.position.set(0.85, 1.2, 0); b.add(lamp);
            const lampLight = new THREE.PointLight(AMBER, 1.0, 5, 0); lampLight.position.set(0.85, 1.35, 0.3); b.add(lampLight);
            blinkers.push({ lamp: lamp, light: lampLight, phase: i * 0.5 });
        });

        // stacked crates behind the tape
        const crateTex = tex(256, 256, (g, w, h) => {
            g.fillStyle = '#3a2a1c'; g.fillRect(0, 0, w, h);
            g.strokeStyle = '#5a422c'; g.lineWidth = 18; g.strokeRect(9, 9, w - 18, h - 18);
            g.beginPath(); g.moveTo(18, 18); g.lineTo(w - 18, h - 18); g.stroke();
            g.fillStyle = 'rgba(0,0,0,.25)'; for (let y = 50; y < h; y += 50) g.fillRect(18, y, w - 36, 3);
        });
        const crateMat = new THREE.MeshStandardMaterial({ map: crateTex, roughness: 0.9 });
        [[6.6, 0.5, -7.6, 1, 0.1], [7.8, 0.5, -7.2, 1, -0.2], [7.1, 1.5, -7.4, 1, 0.3], [-7.2, 0.45, -8.3, 0.9, 0.4]].forEach(([x, y, z, sz, r]) => {
            const c = new THREE.Mesh(new THREE.BoxGeometry(sz, sz, sz), crateMat); c.position.set(x, y, z); c.rotation.y = r; folioRoom.add(c);
        });

        // empty "Coming Soon" frames waiting for projects on the side walls
        const soonTex = tex(640, 400, (g, w, h) => {
            g.fillStyle = '#100e14'; g.fillRect(0, 0, w, h);
            g.setLineDash([18, 14]); g.strokeStyle = 'rgba(212,165,255,.55)'; g.lineWidth = 4; g.strokeRect(24, 24, w - 48, h - 48); g.setLineDash([]);
            g.textAlign = 'center'; g.textBaseline = 'middle';
            g.fillStyle = '#d4a5ff'; g.font = font('900', 40); if ('letterSpacing' in g) g.letterSpacing = '6px';
            g.fillText('PROJECT', w / 2, h / 2 - 28); g.fillText('COMING SOON', w / 2, h / 2 + 28);
        });
        [-1, 1].forEach(side => [4.5, 0].forEach(z => {
            const pic = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.25), new THREE.MeshBasicMaterial({ map: soonTex }));
            pic.position.set(side * (W / 2 - 0.06), 2.6, z); pic.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2; folioRoom.add(pic);
            const frame = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.08, 2.45, 3.8)), new THREE.LineBasicMaterial({ color: PURPLE }));
            frame.position.set(side * (W / 2 - 0.08), 2.6, z); folioRoom.add(frame);
            pic.userData = { kind: 'folio', glow: frame, label: 'Coming soon' };
            roomClick.portfolio.push(pic);
        }));
        const workLight = new THREE.PointLight(0xffd59a, 1.3, 14, 0); workLight.position.set(0, 4.8, -5.5); folioRoom.add(workLight);
        function updateFolio(t) {
            blinkers.forEach(b => {
                const on = reduceMotion.matches ? 1 : (Math.sin((t + b.phase) * Math.PI * 1.6) > 0 ? 1 : 0.15);
                b.lamp.material.color.setHex(on > 0.5 ? AMBER : 0x4a3410);
                b.light.intensity = on;
            });
        }
        // the panel's "See Our Work" button walks you over to the Our Work room
        panelBody.addEventListener('click', (e) => { const b = e.target.closest('[data-room]'); if (b) { hidePanel(); goRoom(b.dataset.room); } });

        // ---- Privacy Policy ----
        // The text comes straight from the website's Privacy Policy window
        // (#privacyModal in index.html), so editing it there updates this room too.
        // The far wall has the title and intro; each section gets a panel on a side wall.
        // Reads one of the website's legal windows into [{ title, text: [paragraphs] }].
        // A line break inside a paragraph starts a new line here too.
        function readLegal(id) {
            const box = document.querySelector('#' + id + ' .modal-body-legal');
            const list = [];
            if (box) Array.from(box.children).forEach(el => {
                if (/^H[23]$/.test(el.tagName)) list.push({ title: el.textContent.trim(), text: [] });
                else if (el.tagName === 'P' && list.length) {
                    let line = '';
                    const out = list[list.length - 1].text;
                    el.childNodes.forEach(n => { if (n.nodeName === 'BR') { out.push(line.replace(/\s+/g, ' ').trim()); line = ''; } else line += n.textContent; });
                    out.push(line.replace(/\s+/g, ' ').trim());
                }
            });
            list.forEach(sec => { sec.text = sec.text.filter(Boolean); });
            // a title with no text of its own (like the Accessibility Statement's) takes the first section as its intro
            if (list.length > 1 && !list[0].text.length) { list[0].text = list[1].text; list.splice(1, 1); }
            return list;
        }
        const policy = (function readPolicy() {
            const list = readLegal('privacyModal');
            if (list.length) return list;
            return [   // fallback if the window isn't on this page
                { title: 'Privacy Policy', text: ['Your privacy is a priority. This policy explains what data we collect, why we need it, and how you can control it.'] },
                { title: 'Data Collection', text: ['We only collect your phone number and email only when you request a consultation.'] },
                { title: 'Third-Party Sharing', text: ['We never share your data.'] },
                { title: 'User Rights', text: ['You have the right to delete your information at any time. Simply email us at ' + EMAIL + '.'] }
            ];
        })();
        const privIntro = policy[0], sections = policy.slice(1);

        const privBack = new THREE.Mesh(new THREE.PlaneGeometry(W, H), plusWall(2000, 600, [0.1, 0.05, 0.9, 0.42]));
        privBack.position.set(0, H / 2, -D / 2 + 0.03); privacyRoom.add(privBack);
        [-1, 1].forEach(sd => {
            const m = new THREE.Mesh(new THREE.PlaneGeometry(D, H), welcomeSide);
            m.position.set(sd * (W / 2 - 0.03), H / 2, 0); m.rotation.y = -sd * Math.PI / 2; privacyRoom.add(m);
        });
        const privTitle = new THREE.Mesh(new THREE.PlaneGeometry(14, 2.2), new THREE.MeshBasicMaterial({ fog: false, transparent: true, map: tex(2100, 330, (g, w) => {
            g.textAlign = 'center'; g.textBaseline = 'middle';
            if ('letterSpacing' in g) g.letterSpacing = '12px';
            g.fillStyle = '#fff'; g.font = font('900', 110); g.fillText(privIntro.title.toUpperCase(), w / 2, 80, w - 60);
            const lg = g.createLinearGradient(w / 2 - 140, 0, w / 2 + 140, 0); lg.addColorStop(0, 'rgba(212,165,255,0)'); lg.addColorStop(0.5, '#d4a5ff'); lg.addColorStop(1, 'rgba(212,165,255,0)');
            g.fillStyle = lg; g.fillRect(w / 2 - 140, 155, 280, 6);
            if ('letterSpacing' in g) g.letterSpacing = '0px';
            g.fillStyle = 'rgba(224,224,224,.9)'; g.font = font('400', 44);
            wrap(g, privIntro.text.join(' '), w - 200).slice(0, 2).forEach((l, i) => g.fillText(l, w / 2, 230 + i * 62, w - 60));
        }) }));
        privTitle.position.set(0, 4.55, -D / 2 + 0.06); privacyRoom.add(privTitle);

        // a panel per section: the heading and as much text as fits (the smallest size that fits is used)
        function policyPanel(sec, pw, ph) {
            const cw = Math.round(pw * 200), chh = Math.round(ph * 200);
            return tex(cw, chh, (g, w, h) => {
                g.fillStyle = '#16131c'; g.fillRect(0, 0, w, h);
                g.strokeStyle = '#3a3a3a'; g.lineWidth = 3; g.strokeRect(1.5, 1.5, w - 3, h - 3);
                g.fillStyle = '#d4a5ff'; g.fillRect(0, 0, w, 6);
                if ('letterSpacing' in g) g.letterSpacing = '3px';
                g.fillStyle = '#e8ccff'; g.font = font('800', 40); g.textBaseline = 'alphabetic';
                g.fillText(sec.title.toUpperCase(), 40, 74, w - 80);
                if ('letterSpacing' in g) g.letterSpacing = '0px';
                // each paragraph starts on a new line, with a small gap between paragraphs
                let size = 56, lines, tall;
                for (; size >= 16; size -= 2) {
                    g.font = font('400', size);
                    lines = [];
                    sec.text.forEach((t, k) => { if (k) lines.push(null); lines.push(...wrap(g, t, w - 80)); });
                    tall = lines.reduce((a, l) => a + (l === null ? 0.45 : 1.45), 0) * size;
                    if (100 + tall < h - 24 && lines.every(l => l === null || g.measureText(l).width <= w - 80)) break;
                }
                g.fillStyle = '#e0e0e0';
                let y = 100 + size * 1.05;
                lines.forEach(l => { if (l === null) { y += size * 0.45; return; } g.fillText(l, 40, y, w - 80); y += size * 1.45; });
            });
        }
        const PRIV_SPOTS = [[-1, 5.2], [-1, 0.6], [-1, -4.0], [1, 4.6], [1, -2.0]];   // [wall side, z] for up to 5 sections
        sections.slice(0, PRIV_SPOTS.length).forEach((sec, k) => {
            const [side, z] = PRIV_SPOTS[k], len = sec.text.join(' ').length;
            const pw = len > 250 ? 5.6 : side > 0 ? 4.6 : 4.0, ph = len > 250 ? 3.6 : side > 0 ? 3.3 : 2.7;   // long sections get a bigger panel
            const pnl = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph), new THREE.MeshBasicMaterial({ fog: false, map: policyPanel(sec, pw, ph) }));
            pnl.position.set(side * (W / 2 - 0.07), 2.6, z); pnl.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2; privacyRoom.add(pnl);
            const edge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.03, ph + 0.1, pw + 0.1)), new THREE.LineBasicMaterial({ color: PURPLE }));
            edge.position.set(side * (W / 2 - 0.08), 2.6, z); privacyRoom.add(edge);
            pnl.userData = { kind: 'policy', kicker: 'Privacy Policy', data: sec, glow: edge, label: sec.title };
            roomClick.privacy.push(pnl);
        });

        // a floating shield with a lock, over a glowing ring
        const SHIELD = { x: 0, z: -5 };
        const shieldShape = new THREE.Shape();
        shieldShape.moveTo(0, 1); shieldShape.lineTo(0.8, 0.72); shieldShape.lineTo(0.8, 0.05);
        shieldShape.quadraticCurveTo(0.78, -0.65, 0, -1.05); shieldShape.quadraticCurveTo(-0.78, -0.65, -0.8, 0.05);
        shieldShape.lineTo(-0.8, 0.72); shieldShape.closePath();
        const shieldGeo = new THREE.ExtrudeGeometry(shieldShape, { depth: 0.22, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 3 }); shieldGeo.center();
        const shield = new THREE.Group(); shield.position.set(SHIELD.x, 1.5, SHIELD.z); privacyRoom.add(shield);
        shield.add(new THREE.Mesh(shieldGeo, new THREE.MeshStandardMaterial({ color: 0x5b3d8a, emissive: 0x2a1650, metalness: 0.5, roughness: 0.3 })));
        const lockFace = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.3), new THREE.MeshBasicMaterial({ transparent: true, side: THREE.DoubleSide, map: tex(256, 256, (g, w) => {
            g.strokeStyle = '#e8ccff'; g.fillStyle = '#e8ccff'; g.lineWidth = 16; g.lineCap = 'round';
            g.beginPath(); g.arc(w / 2, 112, 38, Math.PI, 0); g.lineTo(w / 2 + 38, 128); g.moveTo(w / 2 - 38, 128); g.lineTo(w / 2 - 38, 112); g.stroke();
            g.beginPath(); if (g.roundRect) g.roundRect(w / 2 - 62, 124, 124, 92, 14); else g.rect(w / 2 - 62, 124, 124, 92); g.fill();
            g.fillStyle = '#5b3d8a'; g.beginPath(); g.arc(w / 2, 162, 12, 0, Math.PI * 2); g.fill(); g.fillRect(w / 2 - 5, 166, 10, 26);
        }) }));
        lockFace.position.z = 0.2; shield.add(lockFace);
        const lockBack = lockFace.clone(); lockBack.position.z = -0.2; lockBack.rotation.y = Math.PI; shield.add(lockBack);
        const shieldRing = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.035, 8, 80), new THREE.MeshBasicMaterial({ color: PURPLE }));
        shieldRing.rotation.x = Math.PI / 2; shieldRing.position.set(SHIELD.x, 0.04, SHIELD.z); privacyRoom.add(shieldRing);
        const shieldLight = new THREE.PointLight(PURPLE, 1.6, 9, 0); shieldLight.position.set(SHIELD.x, 3.4, SHIELD.z + 2.5); privacyRoom.add(shieldLight);
        const shieldHit = new THREE.Mesh(new THREE.BoxGeometry(1.8, 2.3, 0.6), new THREE.MeshBasicMaterial({ visible: false }));
        shield.add(shieldHit);
        shieldHit.userData = { kind: 'policy', kicker: 'Privacy Policy', data: privIntro, mail: true, label: 'Your privacy is a priority' };
        roomClick.privacy.push(shieldHit);

        // ---- Accessibility Statement ----
        // Built like the Privacy Policy room. The text comes straight from the website's
        // Accessibility Statement window (#accessibilityModal in index.html), so editing
        // it there updates this room too. The far wall has the title and Our Commitment;
        // the other sections get panels on the side walls.
        const access = (function () {
            const list = readLegal('accessibilityModal');
            if (list.length) return list;
            return [   // fallback if the window isn't on this page
                { title: 'Accessibility Statement for Flecha Web Design', text: ['At Flecha Web Design, we are committed to ensuring digital accessibility for everyone, including people with disabilities.'] },
                { title: 'Feedback and Contact', text: ['We welcome your feedback on the accessibility of Flecha Web Design.', 'Email: ' + EMAIL, 'Phone: ' + PHONE] }
            ];
        })();
        const accIntro = access[0], accSections = access.slice(1);

        const accBack = new THREE.Mesh(new THREE.PlaneGeometry(W, H), plusWall(2000, 600, [0.08, 0.04, 0.92, 0.46]));
        accBack.position.set(0, H / 2, -D / 2 + 0.03); accessRoom.add(accBack);
        [-1, 1].forEach(sd => {
            const m = new THREE.Mesh(new THREE.PlaneGeometry(D, H), welcomeSide);
            m.position.set(sd * (W / 2 - 0.03), H / 2, 0); m.rotation.y = -sd * Math.PI / 2; accessRoom.add(m);
        });
        // "Accessibility Statement for Flecha Web Design": the big title, then "for Flecha Web Design" smaller
        const accName = accIntro.title.split(/\s+for\s+/i);
        const accTitle = new THREE.Mesh(new THREE.PlaneGeometry(14, 2.8), new THREE.MeshBasicMaterial({ fog: false, transparent: true, map: tex(2100, 420, (g, w) => {
            g.textAlign = 'center'; g.textBaseline = 'middle';
            if ('letterSpacing' in g) g.letterSpacing = '12px';
            g.fillStyle = '#fff'; g.font = font('900', 104); g.fillText(accName[0].toUpperCase(), w / 2, 70, w - 60);
            if (accName[1]) { if ('letterSpacing' in g) g.letterSpacing = '8px'; g.fillStyle = '#d4a5ff'; g.font = font('700', 38); g.fillText(('for ' + accName.slice(1).join(' for ')).toUpperCase(), w / 2, 146, w - 60); }
            const lg = g.createLinearGradient(w / 2 - 140, 0, w / 2 + 140, 0); lg.addColorStop(0, 'rgba(212,165,255,0)'); lg.addColorStop(0.5, '#d4a5ff'); lg.addColorStop(1, 'rgba(212,165,255,0)');
            g.fillStyle = lg; g.fillRect(w / 2 - 140, 186, 280, 6);
            if ('letterSpacing' in g) g.letterSpacing = '0px';
            g.fillStyle = 'rgba(224,224,224,.9)'; g.font = font('400', 40);
            wrap(g, accIntro.text.join(' '), w - 220).slice(0, 3).forEach((l, i) => g.fillText(l, w / 2, 250 + i * 56, w - 60));
        }) }));
        accTitle.position.set(0, 4.4, -D / 2 + 0.06); accessRoom.add(accTitle);

        // [wall side, z] for up to 5 sections; long sections get a bigger panel
        const ACC_SPOTS = [[-1, 4.8], [-1, -2.2], [1, 4.8], [1, -1.2], [1, -6.4]];
        accSections.slice(0, ACC_SPOTS.length).forEach((sec, k) => {
            const [side, z] = ACC_SPOTS[k], len = sec.text.join(' ').length;
            const pw = len > 250 ? 5.6 : side > 0 ? 4.6 : 4.0, ph = len > 250 ? 3.6 : side > 0 ? 3.3 : 2.7;
            const pnl = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph), new THREE.MeshBasicMaterial({ fog: false, map: policyPanel(sec, pw, ph) }));
            pnl.position.set(side * (W / 2 - 0.07), 2.6, z); pnl.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2; accessRoom.add(pnl);
            const edge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.03, ph + 0.1, pw + 0.1)), new THREE.LineBasicMaterial({ color: PURPLE }));
            edge.position.set(side * (W / 2 - 0.08), 2.6, z); accessRoom.add(edge);
            pnl.userData = { kind: 'policy', kicker: 'Accessibility Statement', data: sec, glow: edge, label: sec.title };
            roomClick.access.push(pnl);
        });

        // a floating universal-access symbol (a person inside a circle), over a glowing ring
        const EMBLEM = { x: 0, z: -5 };
        const emblem = new THREE.Group(); emblem.position.set(EMBLEM.x, 1.6, EMBLEM.z); accessRoom.add(emblem);
        emblem.add(new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.16, 64).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x5b3d8a, emissive: 0x2a1650, metalness: 0.5, roughness: 0.3 })));
        emblem.add(new THREE.Mesh(new THREE.TorusGeometry(0.98, 0.06, 12, 80), new THREE.MeshStandardMaterial({ color: 0xd4a5ff, emissive: 0x6a4a9a, metalness: 0.4, roughness: 0.3 })));
        const figure = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.7), new THREE.MeshBasicMaterial({ transparent: true, map: tex(256, 256, (g, w) => {
            const c = w / 2;
            g.strokeStyle = '#e8ccff'; g.fillStyle = '#e8ccff'; g.lineCap = 'round'; g.lineJoin = 'round';
            g.lineWidth = 6; g.beginPath(); g.arc(c, c, 84, 0, Math.PI * 2); g.stroke();                       // inner circle
            g.beginPath(); g.arc(c, c - 50, 13, 0, Math.PI * 2); g.fill();                                     // head
            g.lineWidth = 13;
            g.beginPath(); g.moveTo(c - 52, c - 24); g.quadraticCurveTo(c, c - 12, c + 52, c - 24); g.stroke(); // arms out
            g.beginPath(); g.moveTo(c, c - 18); g.lineTo(c, c + 14); g.stroke();                               // body
            g.beginPath(); g.moveTo(c - 26, c + 58); g.lineTo(c, c + 14); g.lineTo(c + 26, c + 58); g.stroke(); // legs
        }) }));
        figure.position.z = 0.09; emblem.add(figure);
        const figureBack = figure.clone(); figureBack.position.z = -0.09; figureBack.rotation.y = Math.PI; emblem.add(figureBack);
        const emblemRing = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.035, 8, 80), new THREE.MeshBasicMaterial({ color: PURPLE }));
        emblemRing.rotation.x = Math.PI / 2; emblemRing.position.set(EMBLEM.x, 0.04, EMBLEM.z); accessRoom.add(emblemRing);
        const emblemLight = new THREE.PointLight(PURPLE, 1.6, 9, 0); emblemLight.position.set(EMBLEM.x, 3.4, EMBLEM.z + 2.5); accessRoom.add(emblemLight);
        const emblemHit = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.1, 0.5), new THREE.MeshBasicMaterial({ visible: false }));
        emblem.add(emblemHit);
        emblemHit.userData = { kind: 'policy', kicker: 'Accessibility Statement', data: { title: 'Our Commitment', text: accIntro.text }, label: 'Our commitment to accessibility' };
        roomClick.access.push(emblemHit);

        // ---- Social Media ----
        // One tile per platform on the far wall. To add a platform, put its link in
        // "url" below and its tile lights up and opens it. X's link is read from the
        // "Follow us on X" link in the website footer, so updating it there updates this room too.
        // (Tiles show the platform names, not their logos.)
        const footX = document.querySelector('.footer-follow');
        const SOCIALS = [
            { name: 'X',         url: footX ? footX.href : '',  blurb: 'Follow Flecha Web Design on X for new work, website tips and updates.' },
            { name: 'Instagram', url: '', blurb: '' },
            { name: 'Facebook',  url: '', blurb: '' },
            { name: 'LinkedIn',  url: '', blurb: '' }
        ];
        // the handle from a link like https://x.com/flecha (nothing shown while it's still a placeholder)
        const handleOf = (u) => { const m = /^https?:\/\/[^/]+\/@?([A-Za-z0-9_.]+)\/?$/.exec(u || ''); return m && !/YOUR_/i.test(m[1]) ? '@' + m[1] : ''; };

        const socBack = new THREE.Mesh(new THREE.PlaneGeometry(W, H), plusWall(2000, 600, [0.12, 0.04, 0.88, 0.26]));
        socBack.position.set(0, H / 2, -D / 2 + 0.03); socialRoom.add(socBack);
        [-1, 1].forEach(sd => {
            const m = new THREE.Mesh(new THREE.PlaneGeometry(D, H), welcomeSide);
            m.position.set(sd * (W / 2 - 0.03), H / 2, 0); m.rotation.y = -sd * Math.PI / 2; socialRoom.add(m);
        });
        const socTitle = new THREE.Mesh(new THREE.PlaneGeometry(14, 2), new THREE.MeshBasicMaterial({ fog: false, transparent: true, map: tex(2100, 300, (g, w) => {
            g.textAlign = 'center'; g.textBaseline = 'middle';
            if ('letterSpacing' in g) g.letterSpacing = '12px';
            g.fillStyle = '#fff'; g.font = font('900', 110); g.fillText('SOCIAL MEDIA', w / 2, 80, w - 60);
            const lg = g.createLinearGradient(w / 2 - 140, 0, w / 2 + 140, 0); lg.addColorStop(0, 'rgba(212,165,255,0)'); lg.addColorStop(0.5, '#d4a5ff'); lg.addColorStop(1, 'rgba(212,165,255,0)');
            g.fillStyle = lg; g.fillRect(w / 2 - 140, 155, 280, 6);
            if ('letterSpacing' in g) g.letterSpacing = '0px';
            g.fillStyle = 'rgba(224,224,224,.9)'; g.font = font('400', 46);
            g.fillText('Follow along for new work, website tips and updates. More platforms coming soon.', w / 2, 232, w - 80);
        }) }));
        socTitle.position.set(0, 4.95, -D / 2 + 0.06); socialRoom.add(socTitle);

        // the platform tiles: live ones glow and say FOLLOW, the rest say COMING SOON
        const TILE_W = 3.2, TILE_H = 2.3, TILE_GAP = 3.9, TILE_Y = 2.65;
        const socTiles = [];
        SOCIALS.forEach((sp, k) => {
            const live = !!sp.url, x = (k - (SOCIALS.length - 1) / 2) * TILE_GAP;
            const t = new THREE.Mesh(new THREE.PlaneGeometry(TILE_W, TILE_H), new THREE.MeshBasicMaterial({ fog: false, map: tex(640, 460, (g, w, h) => {
                g.fillStyle = live ? '#1d1529' : '#121016'; g.fillRect(0, 0, w, h);
                g.strokeStyle = live ? '#d4a5ff' : '#3a3a3a'; g.lineWidth = live ? 8 : 4; g.strokeRect(4, 4, w - 8, h - 8);
                g.textAlign = 'center'; g.textBaseline = 'middle';
                g.fillStyle = live ? '#ffffff' : '#6d6578';
                g.font = font('900', sp.name.length <= 2 ? 190 : 84); g.fillText(sp.name, w / 2, 172, w - 60);
                const hnd = handleOf(sp.url);
                if (live && hnd) { g.fillStyle = '#e8ccff'; g.font = font('500', 38); g.fillText(hnd, w / 2, 296, w - 60); }
                if ('letterSpacing' in g) g.letterSpacing = '4px';
                if (live) {
                    g.fillStyle = '#d4a5ff'; if (g.roundRect) { g.beginPath(); g.roundRect(w / 2 - 150, 352, 300, 70, 8); g.fill(); } else g.fillRect(w / 2 - 150, 352, 300, 70);
                    g.fillStyle = '#0a0a0a'; g.font = font('800', 34); g.fillText('FOLLOW  ›', w / 2, 389);
                } else {
                    g.strokeStyle = '#6d6578'; g.lineWidth = 3; g.strokeRect(w / 2 - 160, 352, 320, 70);
                    g.fillStyle = '#8a7da0'; g.font = font('700', 30); g.fillText('COMING SOON', w / 2, 389);
                }
            }) }));
            t.position.set(x, TILE_Y, -D / 2 + 0.08); socialRoom.add(t);
            const edge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(TILE_W + 0.1, TILE_H + 0.1, 0.03)), new THREE.LineBasicMaterial({ color: live ? PURPLE : 0x4a3d63, transparent: true, opacity: live ? 1 : 0.6 }));
            edge.position.set(x, TILE_Y, -D / 2 + 0.09); socialRoom.add(edge);
            t.userData = { kind: 'social', data: sp, glow: edge, label: live ? 'Follow us on ' + sp.name : sp.name + ' (coming soon)' };
            roomClick.social.push(t);
            socTiles.push(t);
        });

        // a small floating chat bubble with a heart over a glowing ring, low enough that it
        // never hides the tiles (it's decoration; the tiles are what you click)
        const BUBBLE = { x: 0, z: 0 };
        const bubShape = new THREE.Shape();
        bubShape.moveTo(-0.9, 0.55); bubShape.quadraticCurveTo(-0.9, 0.85, -0.6, 0.85); bubShape.lineTo(0.6, 0.85);
        bubShape.quadraticCurveTo(0.9, 0.85, 0.9, 0.55); bubShape.lineTo(0.9, -0.25); bubShape.quadraticCurveTo(0.9, -0.55, 0.6, -0.55);
        bubShape.lineTo(-0.15, -0.55); bubShape.lineTo(-0.55, -0.95); bubShape.lineTo(-0.5, -0.55); bubShape.lineTo(-0.6, -0.55);
        bubShape.quadraticCurveTo(-0.9, -0.55, -0.9, -0.25); bubShape.closePath();
        const bubGeo = new THREE.ExtrudeGeometry(bubShape, { depth: 0.2, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 3 }); bubGeo.center();
        const bubble = new THREE.Group(); bubble.position.set(BUBBLE.x, 0.8, BUBBLE.z); bubble.scale.setScalar(0.65); socialRoom.add(bubble);
        bubble.add(new THREE.Mesh(bubGeo, new THREE.MeshStandardMaterial({ color: 0x5b3d8a, emissive: 0x2a1650, metalness: 0.5, roughness: 0.3 })));
        const heart = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.0), new THREE.MeshBasicMaterial({ transparent: true, map: tex(256, 256, (g, w) => {
            const c = w / 2;
            g.fillStyle = '#e8ccff';
            g.beginPath(); g.moveTo(c, 196); g.bezierCurveTo(30, 120, 60, 30, c, 86); g.bezierCurveTo(196, 30, 226, 120, c, 196); g.fill();
        }) }));
        heart.position.set(0, 0.14, 0.18); bubble.add(heart);
        const heartBack = heart.clone(); heartBack.position.z = -0.18; heartBack.rotation.y = Math.PI; bubble.add(heartBack);
        const bubRing = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.035, 8, 80), new THREE.MeshBasicMaterial({ color: PURPLE }));
        bubRing.rotation.x = Math.PI / 2; bubRing.position.set(BUBBLE.x, 0.04, BUBBLE.z); socialRoom.add(bubRing);
        const bubLight = new THREE.PointLight(PURPLE, 1.6, 9, 0); bubLight.position.set(BUBBLE.x, 2.6, BUBBLE.z + 2.0); socialRoom.add(bubLight);

        // ---- Pricing Tower ----
        // The Lobby (the "pricing" room) has an elevator door per level. Levels 1 and 2
        // are fully built (by buildLevel below); Level 3 is labeled for now. Prices come
        // from PRICING above; each level's "where your money goes" rows come from the
        // backs of the website's Investment flip cards, so they always match.
        const LEVELS = [
            { key: 'price1', n: 1, name: 'Essential', i: 0 },
            { key: 'price2', n: 2, name: 'Essential Plus', i: 1 },
            { key: 'price3', n: 3, name: 'Custom', i: 2 }
        ];
        // a plain room shell: plus-grid far wall and side walls (like the other rooms)
        function towerWalls(grp, clear) {
            const back = new THREE.Mesh(new THREE.PlaneGeometry(W, H), plusWall(2000, 600, clear));
            back.position.set(0, H / 2, -D / 2 + 0.03); grp.add(back);
            [-1, 1].forEach(sd => {
                const m = new THREE.Mesh(new THREE.PlaneGeometry(D, H), welcomeSide);
                m.position.set(sd * (W / 2 - 0.03), H / 2, 0); m.rotation.y = -sd * Math.PI / 2; grp.add(m);
            });
        }
        // a big glowing level number on the left wall
        function levelNumber(grp, n) {
            const m = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.6), new THREE.MeshBasicMaterial({ fog: false, transparent: true, map: tex(400, 450, (g, w) => {
                g.textAlign = 'center'; g.textBaseline = 'middle';
                g.shadowColor = 'rgba(212,165,255,.8)'; g.shadowBlur = 30;
                g.fillStyle = '#e8ccff'; g.font = font('800', 54);
                if ('letterSpacing' in g) g.letterSpacing = '14px';
                g.shadowBlur = 0; g.fillText('LEVEL', w / 2, 52);
                if ('letterSpacing' in g) g.letterSpacing = '0px';
                g.shadowBlur = 30; g.fillStyle = '#d4a5ff'; g.font = font('900', 320); g.fillText(String(n), w / 2, 262);
            }) }));
            m.position.set(-W / 2 + 0.07, 3.1, -3); m.rotation.y = Math.PI / 2; grp.add(m);
        }
        const fromPrice = (t) => /^from\b/i.test(t.price) ? t.price.replace(/^from\s*/i, 'from ') : t.price;

        // -- Lobby --
        towerWalls(priceRoom, [0.12, 0.02, 0.88, 0.18]);
        const lobbyTitle = new THREE.Mesh(new THREE.PlaneGeometry(12, 0.8), new THREE.MeshBasicMaterial({ fog: false, transparent: true, map: tex(2100, 140, (g, w) => {
            g.textAlign = 'center'; g.textBaseline = 'middle';
            if ('letterSpacing' in g) g.letterSpacing = '12px';
            g.fillStyle = '#fff'; g.font = font('900', 80); g.fillText('PRICING TOWER', w / 2 - 260, 72);
            if ('letterSpacing' in g) g.letterSpacing = '4px';
            g.fillStyle = '#d4a5ff'; g.font = font('700', 44); g.fillText('▲  TAKE THE ELEVATOR UP', w / 2 + 520, 74);
        }) }));
        lobbyTitle.position.set(0, 5.5, -D / 2 + 0.06); priceRoom.add(lobbyTitle);
        LEVELS.forEach((L, k) => {
            doorway(priceRoom, (k - 1) * 5.6, -D / 2, 0, 'L' + L.n + ' · ' + L.name.toUpperCase() + '  ›', false, { kind: 'room', to: L.key, label: 'Elevator to Level ' + L.n + ': ' + L.name });
        });
        // the building directory on the left wall: every level and its starting prices
        const dirBoard = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 3.4), new THREE.MeshBasicMaterial({ fog: false, map: tex(1040, 680, (g, w, h) => {
            g.fillStyle = '#121016'; g.fillRect(0, 0, w, h);
            g.strokeStyle = '#d4a5ff'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6);
            if ('letterSpacing' in g) g.letterSpacing = '8px';
            g.fillStyle = '#d4a5ff'; g.font = font('800', 40); g.textAlign = 'center'; g.fillText('BUILDING DIRECTORY', w / 2, 72);
            if ('letterSpacing' in g) g.letterSpacing = '0px';
            const rows = LEVELS.slice().reverse().map(L => ['L' + L.n, L.name, PRICING.non.once[L.i].price + ' or ' + fromPrice(PRICING.non.monthly[L.i])]);
            rows.push(['LOBBY', 'You are here', '']);
            rows.forEach((r, k) => {
                const y = 150 + k * 112;
                g.strokeStyle = '#3a3a3a'; g.lineWidth = 2; g.beginPath(); g.moveTo(40, y + 62); g.lineTo(w - 40, y + 62); g.stroke();
                g.textAlign = 'left'; g.fillStyle = '#8a7da0'; g.font = font('800', 40); g.fillText(r[0], 50, y + 30);
                g.fillStyle = '#fff'; g.font = font('700', 44); g.fillText(r[1], 220, y + 30, 400);
                g.textAlign = 'right'; g.fillStyle = '#e8ccff'; g.font = font('600', 34); g.fillText(r[2], w - 50, y + 30, 380);
            });
            g.textAlign = 'center'; g.fillStyle = '#a0a0a0'; g.font = font('400', 28);
            g.fillText('Pay once or monthly. E-commerce prices on every level.', w / 2, h - 30);
        }) }));
        dirBoard.position.set(-W / 2 + 0.07, 2.6, 1.2); dirBoard.rotation.y = Math.PI / 2; priceRoom.add(dirBoard);
        const dirEdge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.03, 3.5, 5.3)), new THREE.LineBasicMaterial({ color: PURPLE }));
        dirEdge.position.set(-W / 2 + 0.08, 2.6, 1.2); priceRoom.add(dirEdge);
        dirBoard.userData = { kind: 'ptower', glow: dirEdge, label: 'Building directory' };
        roomClick.pricing.push(dirBoard);
        const lobbyLight = new THREE.PointLight(PURPLE, 1.0, 14, 0); lobbyLight.position.set(0, 4.5, -6); priceRoom.add(lobbyLight);

        // -- every level: the elevator back to the Lobby, its walls and its number --
        LEVELS.forEach(L => {
            const grp = ROOMS[L.key];
            doorway(grp, 0, D / 2, Math.PI, '‹  ELEVATOR TO LOBBY', true, { kind: 'room', to: 'pricing', label: 'Elevator down to the Lobby' });
            towerWalls(grp, [0.08, 0.02, 0.92, 0.2]);
            levelNumber(grp, L.n);
        });
        // Level 3: labeled for now
        LEVELS.slice(2).forEach(L => {
            const o = PRICING.non.once[L.i], m = PRICING.non.monthly[L.i];
            const sign = new THREE.Mesh(new THREE.PlaneGeometry(13, 2.6), new THREE.MeshBasicMaterial({ fog: false, transparent: true, map: tex(2000, 400, (g, w) => {
                g.textAlign = 'center'; g.textBaseline = 'middle';
                if ('letterSpacing' in g) g.letterSpacing = '12px';
                g.fillStyle = '#fff'; g.font = font('900', 104); g.fillText('LEVEL ' + L.n + ' · ' + L.name.toUpperCase(), w / 2, 90, w - 60);
                if ('letterSpacing' in g) g.letterSpacing = '0px';
                g.fillStyle = '#e8ccff'; g.font = font('600', 52); g.fillText(o.price + ' one time, or ' + fromPrice(m) + ' monthly', w / 2, 210, w - 60);
                g.fillStyle = '#a0a0a0'; g.font = font('400', 40); g.fillText('This level is being set up. Use the elevator to visit Levels 1 and 2.', w / 2, 300, w - 60);
            }) }));
            sign.position.set(0, 3.6, -D / 2 + 0.06); ROOMS[L.key].add(sign);
        });

        // -- Built levels (1 and 2): the same layout on each floor --
        // Non-E-Commerce / E-Commerce is shared by every floor, so a visitor who picks
        // E-Commerce on one level sees E-Commerce prices on the others too.
        let towerType = 'non';
        // "where your money goes" rows from the back of the website's flip card for tier i
        function readBreakdown(gridId, i) {
            const card = document.querySelectorAll('#' + gridId + ' > .pricing-card')[i];
            if (!card) return null;
            const rows = Array.from(card.querySelectorAll('.pcf-back .pcf-rows li')).map(li => {
                const sp = li.querySelector('span'), sm = li.querySelector('small'), b = li.querySelector('b');
                return { name: sp ? sp.firstChild.textContent.trim() : '', sub: sm ? sm.textContent.trim() : '', price: b ? b.textContent.trim() : '' };
            });
            const tot = card.querySelector('.pcf-back .pcf-total b');
            return rows.length ? { rows: rows, total: tot ? tot.textContent.trim() : '' } : null;
        }
        const monthlyTerms = (gridId, i) => { const t = document.querySelectorAll('#' + gridId + ' > .pricing-card .pricing-monthly-terms')[i]; return t ? t.textContent.replace(/\s+/g, ' ').trim() : ''; };
        function cardFrame(g, w, h, head, corner) {
            g.fillStyle = '#16131c'; g.fillRect(0, 0, w, h);
            g.fillStyle = '#d4a5ff'; g.fillRect(0, 0, w, 8);
            g.textBaseline = 'alphabetic';
            if ('letterSpacing' in g) g.letterSpacing = '6px';
            g.textAlign = 'left'; g.fillStyle = '#d4a5ff'; g.font = font('800', 40); g.fillText(head, 50, 76, w - 420);
            if ('letterSpacing' in g) g.letterSpacing = '2px';
            g.textAlign = 'right'; g.fillStyle = '#8a7da0'; g.font = font('700', 28); g.fillText(corner, w - 50, 74);
            if ('letterSpacing' in g) g.letterSpacing = '0px';
        }
        const CARD_W = 5.6, CARD_H = 3.4, CARD_Y = 2.0, LEVEL_GEM = { x: 0, z: -4.5 };
        const BUILT = {};   // level key -> that level's parts and state
        function buildLevel(L) {
            const grp = ROOMS[L.key], clicks = roomClick[L.key];
            const lv = { L: L, flip: false, flipAt: -1 };
            lv.once = () => PRICING[towerType].once[L.i];
            lv.monthly = () => PRICING[towerType].monthly[L.i];
            lv.breaks = { non: readBreakdown('nonEcomPricing', L.i), ecom: readBreakdown('ecomPricing', L.i) };
            lv.terms = { non: monthlyTerms('nonEcomMonthly', L.i), ecom: monthlyTerms('ecomMonthly', L.i) };

            const title = liveTex(2000, 240);
            const titleMesh = new THREE.Mesh(new THREE.PlaneGeometry(12.5, 1.5), new THREE.MeshBasicMaterial({ fog: false, transparent: true, map: title.tex }));
            titleMesh.position.set(0, 5.25, -D / 2 + 0.06); grp.add(titleMesh);
            const sw = liveTex(1000, 120);
            const swMesh = new THREE.Mesh(new THREE.PlaneGeometry(5, 0.6), new THREE.MeshBasicMaterial({ fog: false, transparent: true, map: sw.tex }));
            swMesh.position.set(0, 4.2, -D / 2 + 0.07); grp.add(swMesh);
            swMesh.userData = { kind: 'ltype', lvl: L.key, label: 'Switch between Non-E-Commerce and E-Commerce' };
            clicks.push(swMesh);

            function card(x, kind, label) {
                const lt = liveTex(1120, 680);
                const m = new THREE.Mesh(new THREE.PlaneGeometry(CARD_W, CARD_H), new THREE.MeshBasicMaterial({ fog: false, map: lt.tex }));
                m.position.set(x, CARD_Y, -D / 2 + 0.08); grp.add(m);
                const edge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(CARD_W + 0.1, CARD_H + 0.1, 0.03)), new THREE.LineBasicMaterial({ color: PURPLE }));
                edge.position.set(x, CARD_Y, -D / 2 + 0.09); grp.add(edge);
                m.userData = { kind: kind, lvl: L.key, glow: edge, label: label };
                clicks.push(m);
                return { mesh: m, paint: lt.paint };
            }
            lv.onceCard = card(-4.4, 'lonce', 'Flip the card to see where your money goes');
            lv.monthCard = card(4.4, 'lmonth', 'See the monthly plan');

            lv.paintOnce = () => {
                const t = lv.once(), br = lv.breaks[towerType];
                lv.onceCard.paint((g, w, h) => {
                    if (!lv.flip || !br) {
                        cardFrame(g, w, h, 'PAY ONCE', br ? '⟲  CLICK TO FLIP' : '');
                        g.textAlign = 'left'; g.fillStyle = '#fff'; g.font = font('800', 54); g.fillText(t.name.toUpperCase(), 50, 160, w - 100);
                        g.font = font('900', 120); g.fillText(t.price, 50, 285);
                        g.fillStyle = '#a0a0a0'; g.font = font('400', 34); g.fillText(t.sub, 50, 335);
                        g.fillStyle = '#e0e0e0'; g.font = font('400', 36);
                        t.feats.forEach((f, k) => g.fillText('✓  ' + f, 50, 405 + k * 48, w - 100));
                        if (br) { g.textAlign = 'right'; g.fillStyle = '#d4a5ff'; g.font = font('700', 32); g.fillText('Where your ' + t.price + ' goes  ›', w - 50, h - 34); }
                    } else {
                        cardFrame(g, w, h, ('Where your ' + t.price + ' goes').toUpperCase(), '⟲  FLIP BACK');
                        const n = br.rows.length, step = n > 5 ? 74 : 84;
                        br.rows.forEach((r, k) => {
                            const y = 150 + k * step;
                            g.textAlign = 'left'; g.fillStyle = r.carry ? '#e8ccff' : '#fff'; g.font = font('600', 36); g.fillText(r.name, 50, y, w - 330);
                            g.fillStyle = '#a0a0a0'; g.font = font('400', 26); g.fillText(r.sub, 50, y + 32, w - 330);
                            g.textAlign = 'right'; g.fillStyle = '#fff'; g.font = font('800', 38); g.fillText(r.price, w - 50, y + 6, 260);
                        });
                        g.strokeStyle = '#d4a5ff'; g.lineWidth = 3; g.beginPath(); g.moveTo(50, h - 92); g.lineTo(w - 50, h - 92); g.stroke();
                        g.textAlign = 'left'; g.fillStyle = '#fff'; g.font = font('800', 44); g.fillText('Total', 50, h - 38);
                        g.textAlign = 'right'; g.fillStyle = '#d4a5ff'; g.fillText(br.total || t.price, w - 50, h - 38);
                    }
                });
            };
            lv.paintMonthly = () => {
                const t = lv.monthly(), gap = t.feats.length > 5 ? 40 : 44;
                lv.monthCard.paint((g, w, h) => {
                    cardFrame(g, w, h, 'MONTHLY', 'WEBSITE AS A SERVICE');
                    g.textAlign = 'left'; g.fillStyle = '#fff'; g.font = font('800', 54); g.fillText(t.name.toUpperCase(), 50, 160, w - 100);
                    g.font = font('900', 120); g.fillText(t.price, 50, 285, w - 100);
                    g.fillStyle = '#e8ccff'; g.font = font('600', 34); g.fillText(t.sub, 50, 335, w - 100);
                    g.fillStyle = '#e8ccff'; g.font = font('400', t.feats.length > 5 ? 32 : 34);
                    t.feats.forEach((f, k) => g.fillText('✓  ' + f, 50, 396 + k * gap, w - 300 * (k === t.feats.length - 1 ? 1 : 0) - 100));
                    g.textAlign = 'right'; g.fillStyle = '#d4a5ff'; g.font = font('700', 32); g.fillText('Details  ›', w - 50, h - 34);
                });
            };
            lv.paint = () => {
                const ecom = towerType === 'ecom';
                title.paint((g, w) => {
                    g.textAlign = 'center'; g.textBaseline = 'middle';
                    if ('letterSpacing' in g) g.letterSpacing = '12px';
                    g.fillStyle = '#fff'; g.font = font('900', 100); g.fillText('LEVEL ' + L.n + ' · ' + lv.once().name.toUpperCase(), w / 2, 90, w - 60);
                    if ('letterSpacing' in g) g.letterSpacing = '0px';
                    g.fillStyle = 'rgba(224,224,224,.9)'; g.font = font('400', 42);
                    g.fillText(ecom ? 'An online store: pay once, or pay monthly with hosting included' : 'Pay once, or pay monthly with hosting included', w / 2, 190, w - 60);
                });
                sw.paint((g, w, h) => {
                    g.fillStyle = 'rgba(13,11,17,.95)'; g.fillRect(0, 0, w, h);
                    g.strokeStyle = '#d4a5ff'; g.lineWidth = 4; g.strokeRect(2, 2, w - 4, h - 4);
                    ['non', 'ecom'].forEach((k, j) => {
                        const on = k === towerType, x0 = 12 + j * (w / 2 - 6), bw = w / 2 - 18;
                        g.fillStyle = on ? '#d4a5ff' : 'rgba(212,165,255,.08)'; g.fillRect(x0, 12, bw, h - 24);
                        g.fillStyle = on ? '#0d0b11' : '#d4a5ff'; g.font = font('900', 46); g.textAlign = 'center'; g.textBaseline = 'middle';
                        g.fillText(PRICING[k].title.toUpperCase(), x0 + bw / 2, h / 2 + 2, bw - 20);
                    });
                });
                lv.paintOnce(); lv.paintMonthly();
            };
            // flipping the Pay Once card: it turns edge-on, swaps sides, and turns back
            lv.startFlip = () => {
                if (!lv.breaks[towerType]) return;
                if (reduceMotion.matches) { lv.flip = !lv.flip; lv.paintOnce(); return; }
                if (lv.flipAt < 0) { lv.flipAt = performance.now(); lv.swapped = false; }
            };
            lv.updateFlip = (now) => {
                if (lv.flipAt < 0) return;
                const k = Math.min(1, (now - lv.flipAt) / 500);
                if (k >= 0.5 && !lv.swapped) { lv.flip = !lv.flip; lv.paintOnce(); lv.swapped = true; }
                lv.onceCard.mesh.scale.x = Math.max(0.02, Math.abs(Math.cos(k * Math.PI)));
                if (k >= 1) { lv.flipAt = -1; lv.onceCard.mesh.scale.x = 1; }
            };
            lv.resetFlip = () => { lv.flip = false; lv.flipAt = -1; lv.onceCard.mesh.scale.x = 1; };

            // this plan's gem on its pedestal
            const base = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.75, 0.8, 32), new THREE.MeshStandardMaterial({ color: 0x17131f, roughness: 0.5, metalness: 0.4 }));
            base.position.set(LEVEL_GEM.x, 0.4, LEVEL_GEM.z); grp.add(base);
            const ring = new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.03, 8, 48), new THREE.MeshBasicMaterial({ color: PURPLE }));
            ring.rotation.x = Math.PI / 2; ring.position.set(LEVEL_GEM.x, 0.81, LEVEL_GEM.z); grp.add(ring);
            const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.42), new THREE.MeshStandardMaterial({ color: PURPLE, emissive: PURPLE, emissiveIntensity: 0.55, roughness: 0.25, metalness: 0.2, flatShading: true }));
            gem.position.set(LEVEL_GEM.x, 1.5, LEVEL_GEM.z); gem.userData = { baseY: 1.5, kind: 'lgem', lvl: L.key, label: 'Level ' + L.n + ' at a glance' };
            grp.add(gem); gems.push(gem);
            base.userData = gem.userData;
            clicks.push(gem, base);
            const light = new THREE.PointLight(PURPLE, 1.3, 12, 0); light.position.set(0, 4.4, -5.5); grp.add(light);
            // and a way to book a consultation from this level
            doorway(grp, W / 2, -3, -Math.PI / 2, 'CONTACT US  ›', false, { kind: 'room', to: 'contact', label: 'Go to Contact Us' });

            lv.paint();
            BUILT[L.key] = lv;
        }
        // mark the "Everything in ..." rows so they stand out on the back of the card
        LEVELS.slice(0, 2).forEach(buildLevel);
        Object.values(BUILT).forEach(lv => ['non', 'ecom'].forEach(k => {
            const br = lv.breaks[k]; if (br) br.rows.forEach(r => { r.carry = /^Everything in/i.test(r.name); });
            lv.paintOnce();
        }));

        // ---- Welcome's entrance wall: the computer screen, seen from the inside ----
        // Visitors stepped into the website through the screen. Turning around, they
        // see the Welcome section backward on the glass, and through it the real
        // world: a giant desk and keyboard, the person browsing (lit by the screen)
        // and their dim bedroom. All painted/simple shapes in the site's colors.
        const OUT = D / 2;   // the screen sits in the entrance wall
        // the outside room (dark, so the edges never show)
        const outside = new THREE.Mesh(new THREE.BoxGeometry(100, 50, 40), new THREE.MeshBasicMaterial({ color: 0x0a0910, side: THREE.BackSide }));
        outside.position.set(0, 10, OUT + 0.5 + 20); welcomeRoom.add(outside);

        // the bedroom wall far behind the person
        const bedroom = new THREE.Mesh(new THREE.PlaneGeometry(90, 40), new THREE.MeshBasicMaterial({ fog: false, map: tex(2048, 910, (g, w, h) => {
            const X = (x) => (x + 45) / 90 * w, Y = (y) => (28 - y) / 40 * h, S = w / 90;   // room units -> canvas pixels
            let grd = g.createLinearGradient(0, 0, 0, h); grd.addColorStop(0, '#0c0a14'); grd.addColorStop(1, '#07060b');
            g.fillStyle = grd; g.fillRect(0, 0, w, h);
            // window with the night sky (left)
            g.fillStyle = '#0d1634'; g.fillRect(X(-34), Y(21), 18 * S, 15 * S);
            for (let i = 0; i < 70; i++) { g.fillStyle = 'rgba(232,220,255,' + (0.3 + Math.random() * 0.6).toFixed(2) + ')'; g.fillRect(X(-34) + Math.random() * 18 * S, Y(21) + Math.random() * 15 * S, 2, 2); }
            g.fillStyle = '#e8e2ff'; g.beginPath(); g.arc(X(-21), Y(18), 1.3 * S, 0, Math.PI * 2); g.fill();
            g.fillStyle = 'rgba(120,110,200,.25)'; g.beginPath(); g.arc(X(-21), Y(18), 3 * S, 0, Math.PI * 2); g.fill();
            g.strokeStyle = '#1d1a28'; g.lineWidth = 0.6 * S; g.strokeRect(X(-34), Y(21), 18 * S, 15 * S);
            g.beginPath(); g.moveTo(X(-25), Y(21)); g.lineTo(X(-25), Y(6)); g.moveTo(X(-34), Y(13.5)); g.lineTo(X(-16), Y(13.5)); g.stroke();
            // lamp with a warm glow (right)
            grd = g.createRadialGradient(X(27), Y(9), 0, X(27), Y(9), 16 * S); grd.addColorStop(0, 'rgba(255,179,107,.32)'); grd.addColorStop(1, 'rgba(255,179,107,0)');
            g.fillStyle = grd; g.fillRect(0, 0, w, h);
            g.fillStyle = '#3a2a1c'; g.beginPath(); g.moveTo(X(24.5), Y(11)); g.lineTo(X(29.5), Y(11)); g.lineTo(X(28.5), Y(7.5)); g.lineTo(X(25.5), Y(7.5)); g.closePath(); g.fill();
            g.fillStyle = '#ffcf94'; g.fillRect(X(25.5), Y(7.6), 3 * S, 0.3 * S);
            g.fillStyle = '#15121a'; g.fillRect(X(26.8), Y(7.5), 0.4 * S, 6 * S); g.fillRect(X(25.5), Y(1.5), 3 * S, 0.5 * S);
            // shelf with books (upper right)
            g.fillStyle = '#16131d'; g.fillRect(X(10), Y(16), 16 * S, 0.6 * S);
            const books = ['#3b2f5c', '#2b3a5a', '#4a2f45', '#2f4a44', '#5a4a2b', '#352b55'];
            for (let i = 0, x = 11; x < 24; i++) { const bw = 0.8 + (i % 3) * 0.35, bh = 2.4 + (i % 4) * 0.5; g.fillStyle = books[i % books.length]; g.fillRect(X(x), Y(16 + bh), bw * S, bh * S); x += bw + 0.15; }
            // a Flecha poster (left of center)
            g.fillStyle = '#121019'; g.fillRect(X(-12), Y(19), 7 * S, 9 * S);
            g.strokeStyle = 'rgba(212,165,255,.55)'; g.lineWidth = 0.25 * S; g.strokeRect(X(-12), Y(19), 7 * S, 9 * S);
            g.strokeStyle = '#d4a5ff'; g.lineWidth = 0.5 * S; g.lineCap = 'round'; g.lineJoin = 'round';
            g.beginPath(); g.moveTo(X(-10), Y(17)); g.lineTo(X(-7.5), Y(14.5)); g.lineTo(X(-10), Y(12)); g.stroke();
            // the edge of the bed (lower right)
            g.fillStyle = '#120f18'; g.fillRect(X(16), Y(-2), 40 * S, 12 * S);
            g.fillStyle = '#1d1828'; g.fillRect(X(16), Y(-2), 40 * S, 1.2 * S);
            // the screen's glow spilling into the room
            grd = g.createRadialGradient(X(0), Y(3), 0, X(0), Y(3), 34 * S); grd.addColorStop(0, 'rgba(140,120,255,.22)'); grd.addColorStop(1, 'rgba(140,120,255,0)');
            g.fillStyle = grd; g.fillRect(0, 0, w, h);
        }) }));
        bedroom.position.set(0, 8, OUT + 29); bedroom.rotation.y = Math.PI; welcomeRoom.add(bedroom);

        // the person at the computer, facing the screen and lit by it
        const person = new THREE.Mesh(new THREE.PlaneGeometry(16, 18), new THREE.MeshBasicMaterial({ fog: false, transparent: true, depthWrite: false, map: tex(1024, 1152, (g, w, h) => {
            const cx = w / 2;
            // shoulders and chest
            g.beginPath();
            g.moveTo(0, h); g.bezierCurveTo(w * 0.02, h * 0.7, w * 0.16, h * 0.6, w * 0.36, h * 0.57);
            g.lineTo(w * 0.42, h * 0.5); g.lineTo(w * 0.58, h * 0.5); g.lineTo(w * 0.64, h * 0.57);
            g.bezierCurveTo(w * 0.84, h * 0.6, w * 0.98, h * 0.7, w, h); g.closePath();
            let grd = g.createLinearGradient(0, h * 0.55, 0, h); grd.addColorStop(0, '#1d1830'); grd.addColorStop(1, '#09080d');
            g.fillStyle = grd; g.fill();
            g.strokeStyle = 'rgba(160,140,255,.35)'; g.lineWidth = 6; g.stroke();
            // head
            g.beginPath(); g.ellipse(cx, h * 0.3, w * 0.16, h * 0.2, 0, 0, Math.PI * 2);
            grd = g.createRadialGradient(cx, h * 0.33, 10, cx, h * 0.3, w * 0.2); grd.addColorStop(0, '#3d3560'); grd.addColorStop(0.7, '#1c1830'); grd.addColorStop(1, '#0c0a14');
            g.fillStyle = grd; g.fill();
            g.strokeStyle = 'rgba(180,160,255,.45)'; g.lineWidth = 5; g.stroke();
            // hair
            g.beginPath(); g.ellipse(cx, h * 0.19, w * 0.165, h * 0.1, 0, Math.PI, 0); g.lineTo(cx + w * 0.165, h * 0.23);
            g.quadraticCurveTo(cx, h * 0.15, cx - w * 0.165, h * 0.23); g.closePath(); g.fillStyle = '#0a0910'; g.fill();
            // glasses catching the screen's light
            g.fillStyle = 'rgba(200,180,255,.28)'; g.strokeStyle = 'rgba(212,165,255,.6)'; g.lineWidth = 4;
            [-1, 1].forEach(sd => { g.beginPath(); if (g.roundRect) g.roundRect(cx + sd * w * 0.075 - w * 0.06, h * 0.28, w * 0.12, h * 0.055, 12); else g.rect(cx + sd * w * 0.075 - w * 0.06, h * 0.28, w * 0.12, h * 0.055); g.fill(); g.stroke(); });
            g.beginPath(); g.moveTo(cx - w * 0.015, h * 0.3); g.lineTo(cx + w * 0.015, h * 0.3); g.stroke();
        }) }));
        person.position.set(0, 1, OUT + 17); person.rotation.y = Math.PI; welcomeRoom.add(person);

        // the desk, keyboard and a mug (giant, from inside the computer)
        const outLight = new THREE.PointLight(0x8f86ff, 2.2, 22, 0); outLight.position.set(0, 4, OUT + 2); welcomeRoom.add(outLight);
        const desk = new THREE.Mesh(new THREE.PlaneGeometry(80, 12), new THREE.MeshLambertMaterial({ color: 0x1c1724 }));
        desk.rotation.x = -Math.PI / 2; desk.position.set(0, -0.6, OUT + 6.2); welcomeRoom.add(desk);
        const kbBase = new THREE.Mesh(new THREE.BoxGeometry(17.5, 0.4, 6.2), new THREE.MeshLambertMaterial({ color: 0x110e17 }));
        kbBase.position.set(0, -0.4, OUT + 6); welcomeRoom.add(kbBase);
        const keyGeo = new THREE.BoxGeometry(0.95, 0.35, 0.95), keyMat = new THREE.MeshLambertMaterial({ color: 0x1b1726, emissive: 0x1e1236 });
        const keysMesh = new THREE.InstancedMesh(keyGeo, keyMat, 15 * 4 + 1), m4 = new THREE.Matrix4();
        let ki = 0;
        for (let r = 0; r < 4; r++) for (let c = 0; c < 15; c++) { m4.makeTranslation(-7.7 + c * 1.1, -0.05, OUT + 3.6 + r * 1.1); keysMesh.setMatrixAt(ki++, m4); }
        m4.compose(new THREE.Vector3(0, -0.05, OUT + 8.0), new THREE.Quaternion(), new THREE.Vector3(7, 1, 1)); keysMesh.setMatrixAt(ki++, m4);   // space bar
        welcomeRoom.add(keysMesh);
        const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.8, 2, 24), new THREE.MeshLambertMaterial({ color: 0x2a2140, emissive: 0x0c0818 }));
        mug.position.set(-13, 0.4, OUT + 5); welcomeRoom.add(mug);
        const handle = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.15, 8, 16), mug.material);
        handle.position.set(-13.95, 0.45, OUT + 5); handle.rotation.y = Math.PI / 2; welcomeRoom.add(handle);

        // the glass: the Welcome section, backward, as seen from inside the screen
        const glass = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, fog: false, map: tex(2048, 614, (g, w, h) => {
            g.save(); g.translate(w, 0); g.scale(-1, 1);   // mirrored: we're looking at it from behind
            g.fillStyle = 'rgba(10,10,14,.28)'; g.fillRect(0, 0, w, h);
            // the + grid around the words
            g.strokeStyle = 'rgba(212,165,255,.22)'; g.lineWidth = 2;
            for (let y = 24; y < h; y += 44) for (let x = 24; x < w; x += 44) {
                if (x > w * 0.17 && x < w * 0.83 && y > h * 0.14 && y < h * 0.76) continue;
                if (x > w * 0.05 && x < w * 0.33 && y > h * 0.74 && y < h * 0.95) continue;
                g.beginPath(); g.moveTo(x - 6, y); g.lineTo(x + 6, y); g.moveTo(x, y - 6); g.lineTo(x, y + 6); g.stroke();
            }
            g.textAlign = 'center'; g.textBaseline = 'middle';
            if ('letterSpacing' in g) g.letterSpacing = '10px';
            g.fillStyle = 'rgba(255,255,255,.85)'; g.font = font('900', 104); g.fillText('WELCOME TO FLECHA WEB DESIGN', w / 2, h * 0.3, w * 0.78);
            if ('letterSpacing' in g) g.letterSpacing = '0px';
            const lg = g.createLinearGradient(w / 2 - 110, 0, w / 2 + 110, 0); lg.addColorStop(0, 'rgba(212,165,255,0)'); lg.addColorStop(0.5, 'rgba(212,165,255,.9)'); lg.addColorStop(1, 'rgba(212,165,255,0)');
            g.fillStyle = lg; g.fillRect(w / 2 - 110, h * 0.41, 220, 4);
            g.fillStyle = 'rgba(224,224,224,.72)'; g.font = font('400', 38);
            ['We create purposeful, user-friendly websites for businesses, schools, and nonprofits. Our name, "Flecha"',
             '(Spanish for "arrow"), represents our mission: to point your business or organization in the right direction and',
             'help you move forward in the digital world.'].forEach((line, i) => g.fillText(line, w / 2, h * (0.52 + i * 0.09), w * 0.7));
            g.strokeStyle = 'rgba(212,165,255,.6)'; g.lineWidth = 3; g.strokeRect(w * 0.07, h * 0.8, w * 0.24, h * 0.11);
            if ('letterSpacing' in g) g.letterSpacing = '6px';
            g.fillStyle = 'rgba(212,165,255,.85)'; g.font = font('800', 30); g.fillText('ENTER THE PORTAL AGAIN  ›', w * 0.19, h * 0.856, w * 0.22);
            if ('letterSpacing' in g) g.letterSpacing = '0px';
            // a faint sheen across the glass
            const sh = g.createLinearGradient(0, 0, w, h); sh.addColorStop(0.35, 'rgba(255,255,255,0)'); sh.addColorStop(0.5, 'rgba(255,255,255,.05)'); sh.addColorStop(0.65, 'rgba(255,255,255,0)');
            g.fillStyle = sh; g.fillRect(0, 0, w, h);
            g.restore();
        }) }));
        glass.position.set(0, H / 2, OUT - 0.02); glass.rotation.y = Math.PI; welcomeRoom.add(glass);
        glass.userData = { kind: 'exit', label: 'Step back out to the website' };
        roomClick.welcome.push(glass);
        // the screen's dark bezel around the glass
        const bezelMat = new THREE.MeshStandardMaterial({ color: 0x050407, roughness: 0.5, metalness: 0.4 });
        [[W, 0.3, 0, H - 0.15], [W, 0.3, 0, 0.15], [0.3, H, -W / 2 + 0.15, H / 2], [0.3, H, W / 2 - 0.15, H / 2]].forEach(([bw, bh, x, y]) => {
            const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, 0.2), bezelMat); b.position.set(x, y, OUT - 0.1); welcomeRoom.add(b);
        });

        // floating dust
        const dp = [];
        for (let i = 0; i < 260; i++) dp.push((Math.random() - 0.5) * W, Math.random() * H, (Math.random() - 0.5) * D);
        const dustGeo = new THREE.BufferGeometry(); dustGeo.setAttribute('position', new THREE.Float32BufferAttribute(dp, 3));
        const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: PURPLE, size: 0.05, transparent: true, opacity: 0.7 }));
        scene.add(dust);

        // walk-to marker
        const marker = new THREE.Mesh(new THREE.RingGeometry(0.25, 0.32, 32), new THREE.MeshBasicMaterial({ color: PURPLE, transparent: true, opacity: 0 }));
        marker.rotation.x = -Math.PI / 2; marker.position.y = 0.02; scene.add(marker);

        // ---- controls ----
        const START = { x: 0, z: D / 2 - 2, yaw: 0, pitch: -0.05 };
        const WALK = 7, RUN = 11;   // walking speed, and with Shift held (m/s)
        function face(yaw, pitch) { me.yaw = yaw; if (pitch != null) me.pitch = pitch; }
        const me = { x: 0, z: 0, yaw: 0, pitch: 0, tx: null, tz: null };
        const keys = {};
        const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
        let hover = null, down = null, dragging = false, running = false, last = 0, intro = 0, lastDots = 0, lastPick = 0, ptr = null;

        function pick(ev) {
            const r = cvs.getBoundingClientRect();
            ndc.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
            ray.setFromCamera(ndc, camera);
            return ray.intersectObjects(roomClick[current].concat([floor]), false)[0] || null;
        }
        function glow(obj, on) {
            const u = obj.userData;
            if (u.glow) u.glow.material.color.set(on ? 0xffffff : PURPLE);
            if (u.mat) u.mat.emissiveIntensity = on ? 1.1 : 0.55;
        }
        function setHover(obj, ev) {
            if (hover && hover !== obj) glow(hover, false);
            hover = obj;
            if (obj) {
                glow(obj, true);
                tip.hidden = false; tip.textContent = obj.userData.label;
                tip.style.left = ev.clientX + 'px'; tip.style.top = ev.clientY + 'px';
                cvs.classList.add('is-pointing');
            } else {
                tip.hidden = true; cvs.classList.remove('is-pointing');
            }
        }

        cvs.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY, yaw: me.yaw, pitch: me.pitch }; dragging = false; cvs.setPointerCapture(e.pointerId); });
        cvs.addEventListener('pointermove', (e) => {
            ptr = { clientX: e.clientX, clientY: e.clientY };
            if (down) {
                const dx = e.clientX - down.x, dy = e.clientY - down.y;
                if (!dragging && Math.hypot(dx, dy) > 5) { dragging = true; cvs.classList.add('is-dragging'); setHover(null); }
                if (dragging) { me.yaw = down.yaw + dx * 0.004; me.pitch = Math.max(-0.9, Math.min(0.7, down.pitch + dy * 0.003)); }
                return;
            }
            const h = pick(e);
            setHover(h && !h.object.userData.floor ? h.object : null, e);
        });
        cvs.addEventListener('pointerup', (e) => {
            const wasDrag = dragging;
            down = null; dragging = false; cvs.classList.remove('is-dragging');
            if (wasDrag) return;
            const h = pick(e);
            if (!h) return;
            const u = h.object.userData;
            if (u.floor) {
                me.tx = Math.max(-W / 2 + 1, Math.min(W / 2 - 1, h.point.x));
                me.tz = Math.max(-D / 2 + 1, Math.min(D / 2 - 1, h.point.z));
                marker.position.x = me.tx; marker.position.z = me.tz; marker.material.opacity = 1;
                hidePanel();
            } else if (u.kind === 'site') {
                const s = u.data;
                showPanel('<div class="prp-kicker">' + esc(s.cat) + '</div><h4>' + esc(s.name) + '</h4><p>' + esc(s.desc) + '</p>' +
                    '<div class="prp-actions"><a class="prp-btn" href="' + esc(s.link) + '" target="_blank" rel="noopener noreferrer">Open live site ↗</a></div>');
            } else if (u.kind === 'room') {
                goRoom(u.to);
            } else if (u.kind === 'form') {
                openForm();
            } else if (u.kind === 'url') {
                // the questionnaire: open it in a new tab, or download the PDF
                if (u.download) { const a = document.createElement('a'); a.href = u.href; a.download = ''; document.body.appendChild(a); a.click(); a.remove(); }
                else window.open(u.href, '_blank', 'noopener');
            } else if (u.kind === 'social') {
                // a live platform: a short note and a button that opens it in a new tab; otherwise "coming soon"
                const sp = u.data, hnd = handleOf(sp.url);
                showPanel('<div class="prp-kicker">Social Media</div><h4>' + esc(sp.name) + '</h4>' +
                    (sp.url ? (hnd ? '<p class="prp-sub">' + esc(hnd) + '</p>' : '') + '<p>' + esc(sp.blurb || ('Follow Flecha Web Design on ' + sp.name + '.')) + '</p>' +
                        '<div class="prp-actions"><a class="prp-btn" href="' + esc(sp.url) + '" target="_blank" rel="noopener noreferrer">Follow on ' + esc(sp.name) + ' ›</a></div>'
                        : "<p>We're not on " + esc(sp.name) + ' yet. Check back soon.</p>'));
            } else if (u.kind === 'policy') {
                // Email / Call buttons when the section gives our email or phone number
                const sec = u.data, all = sec.text.join(' ');
                const mail = u.mail || all.includes(EMAIL), call = all.includes(PHONE);
                showPanel('<div class="prp-kicker">' + esc(u.kicker || '') + '</div><h4>' + esc(sec.title) + '</h4>' +
                    sec.text.map(t => '<p>' + esc(t).replace(/^([^:]{2,40}):/, '<b>$1:</b>') + '</p>').join('') +
                    (mail || call ? '<div class="prp-actions">' + (mail ? '<a class="prp-btn" href="mailto:' + esc(EMAIL) + '">Email us</a>' : '') +
                        (call ? '<a class="prp-btn" href="' + PHONE_HREF + '">Call us</a>' : '') + '</div>' : ''));
            } else if (u.kind === 'folio') {
                showPanel('<div class="prp-kicker">Portfolio · Under construction</div><h4>Coming soon</h4>' +
                    "<p>We're putting together our client projects. Check back soon to see real websites we've built.</p>" +
                    '<p>In the meantime, take a look at our demo sites.</p>' +
                    '<div class="prp-actions"><button type="button" class="prp-btn" data-room="work">See Our Work ›</button></div>');
            } else if (u.kind === 'step') {
                const S = u.data;
                showPanel('<div class="prp-kicker">How It Works · Step ' + S.n + ' of 4</div><h4>' + esc(S.title) + '</h4><p>' + esc(S.desc) + '</p>' +
                    '<p class="prp-sub" style="margin-top:0.6rem;">' + esc(S.time) + '</p>' +
                    (S.remind ? '<div class="prp-actions"><a class="prp-btn" href="' + esc(Q_ONLINE) + '" target="_blank" rel="noopener">Fill out the questionnaire ↗</a></div>' : ''));
            } else if (u.kind === 'question') {
                const Q = u.data;
                showPanel('<div class="prp-kicker">Questionnaire · Section ' + Q.n + ' of 9</div><h4>' + esc(Q.sec) + '</h4><p>' + esc(Q.q) + '</p>' +
                    '<p>Nine short sections in all. It only takes a few minutes, and it helps us come to your consultation prepared.</p>' +
                    '<div class="prp-actions"><a class="prp-btn" href="' + esc(Q_ONLINE) + '" target="_blank" rel="noopener">Fill out online ↗</a></div>');
            } else if (u.kind === 'link') {
                window.location.href = u.href;   // opens their email app / phone
            } else if (u.kind === 'exit') {
                close();   // back out through the screen
            } else if (u.kind === 'ptower') {
                // the building directory: pick a level
                showPanel('<div class="prp-kicker">Pricing Tower</div><h4>Building directory</h4><p>Each level is one plan. Take the elevator up:</p>' +
                    '<div class="prp-actions" style="flex-direction:column;align-items:stretch;">' + LEVELS.slice().reverse().map(L =>
                        '<button type="button" class="prp-btn" data-room="' + L.key + '">L' + L.n + ' · ' + esc(L.name) + ' · ' + esc(PRICING.non.once[L.i].price) + '</button>').join('') + '</div>');
            } else if (u.kind === 'ltype') {
                // left half = Non-E-Commerce, right half = E-Commerce (shared by every level)
                const want = h.uv && h.uv.x >= 0.5 ? 'ecom' : 'non';
                if (want !== towerType) { towerType = want; Object.values(BUILT).forEach(lv => { lv.resetFlip(); lv.paint(); }); hidePanel(); }
            } else if (u.kind === 'lonce') {
                BUILT[u.lvl].startFlip();
            } else if (u.kind === 'lmonth') {
                const lv = BUILT[u.lvl], t = lv.monthly(), terms = lv.terms[towerType];
                showPanel('<div class="prp-kicker">Level ' + lv.L.n + ' · ' + esc(PRICING[towerType].title) + ' · Monthly</div><h4>' + esc(t.name) + '</h4><div class="prp-price">' + esc(t.price) + '</div><div class="prp-sub">' + esc(t.sub) + '</div>' +
                    '<ul>' + t.feats.map(f => '<li>' + esc(f) + '</li>').join('') + '</ul>' + (terms ? '<p class="prp-sub" style="margin-top:0.6rem;">' + esc(terms) + '</p>' : '') +
                    '<div class="prp-actions"><button type="button" class="prp-btn" data-room="contact">Request a consultation</button>' +
                    '<button type="button" class="prp-btn" data-go="pricing" data-ecom="' + (towerType === 'ecom' ? 1 : 0) + '" data-monthly="1">See it on the website</button></div>');
            } else if (u.kind === 'lgem') {
                const lv = BUILT[u.lvl], o = lv.once(), m = lv.monthly();
                showPanel('<div class="prp-kicker">Level ' + lv.L.n + ' · ' + esc(PRICING[towerType].title) + '</div><h4>' + esc(o.name) + '</h4>' +
                    '<p><b>' + esc(o.price) + '</b> one time (' + esc(o.sub.toLowerCase()) + '), or <b>' + esc(m.price) + '</b> ' + esc(m.sub) + '.</p>' +
                    '<p>Click the Pay Once card to see where your money goes, or the Monthly card for what’s included.</p>' +
                    '<div class="prp-actions"><button type="button" class="prp-btn" data-room="contact">Request a consultation</button></div>');
            } else if (u.kind === 'contact') {
                showPanel('<div class="prp-kicker">Contact</div><h4>Book a consultation</h4><p>Tell us about your project and pick a time that works for you.</p>' +
                    '<div class="prp-actions"><button type="button" class="prp-btn" data-go="contact">Go to the form</button></div>');
            }
        });
        cvs.addEventListener('pointerleave', () => { if (!down) { ptr = null; setHover(null); } });

        window.addEventListener('keydown', (e) => {
            if (!running || formOn) return;
            if (e.target && /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;   // typing in the form
            const k = e.key.toLowerCase();
            if (k === 'm' && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); if (mapOn) closeMap(); else openMap(); return; }
            if (mapOn) return;   // no walking while the map is open
            if (k === 'shift') keys.shift = true;
            if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) { keys[k] = true; e.preventDefault(); }
        });
        window.addEventListener('keyup', (e) => { keys[e.key.toLowerCase()] = false; });
        window.addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
        window.addEventListener('resize', () => {
            renderer.setSize(window.innerWidth, window.innerHeight);
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
        });

        function blocked(x, z) {   // keep out of the logo ring, the pricing gem, and the contact kiosk
            if (current === 'welcome') return Math.hypot(x - LOGO.x, z - LOGO.z) < 2.9;
            if (current === 'contact') return Math.hypot(x - KIOSK.x, z - KIOSK.z) < 1.5;
            if (current === 'process') return Math.abs(x) > HALL - 0.6;
            if (current === 'portfolio') return z < TAPE_Z + 2.8;   // stay back from the caution tape and barricades
            if (current === 'privacy') return Math.hypot(x - SHIELD.x, z - SHIELD.z) < 1.8;   // walk around the shield
            if (current === 'access') return Math.hypot(x - EMBLEM.x, z - EMBLEM.z) < 1.8;    // and around the access symbol
            if (current === 'social') return Math.hypot(x - BUBBLE.x, z - BUBBLE.z) < 1.3;    // and around the chat bubble
            if (current === 'consult') return Math.abs(x) < TABLE.w / 2 + 1.4 && Math.abs(z - TABLE.z) < TABLE.d / 2 + 0.6;
            if (BUILT[current]) return Math.hypot(x - LEVEL_GEM.x, z - LEVEL_GEM.z) < 1.2;   // around a level's gem
            return false;
        }

        // ---- changing rooms: a quick fade to black, swap, fade back in ----
        const where = room.querySelector('.portal-room-where');
        const fade = document.createElement('div');
        fade.style.cssText = 'position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;transition:opacity 0.35s ease;';
        cvs.after(fade);
        // the elevator: a floor label in the fade while changing levels, and floor buttons at the lower left
        const TOWER = ['pricing', 'price1', 'price2', 'price3'], FLOOR_NAMES = ['LOBBY', 'LEVEL 1', 'LEVEL 2', 'LEVEL 3'];
        const fadeLabel = document.createElement('div');
        fadeLabel.className = 'portal-room-floorfade';
        fade.appendChild(fadeLabel);
        const floorsEl = room.querySelector('.portal-room-floors');
        floorsEl.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { hidePanel(); goRoom(b.dataset.floor); }));
        let switching = false;
        function setRoom(name) {
            current = name;
            for (const k in ROOMS) ROOMS[k].visible = k === name;
            if (name === 'process') resetDrawings();   // the drawings play again on each visit
            where.textContent = ROOM_NAMES[name];
            const inTower = TOWER.includes(name);
            floorsEl.hidden = !inTower;
            floorsEl.querySelectorAll('button').forEach(b => { const on = b.dataset.floor === name; b.classList.toggle('is-on', on); b.setAttribute('aria-current', on ? 'true' : 'false'); });
        }
        function placeIn(name, from) {
            // arrive just inside the doorway that leads back where you came from, facing into the room
            const door = exits.find(e => e.room === name && e.to === from);
            if (door) { Object.assign(me, { x: door.x + door.nx * 3, z: door.z + door.nz * 3 }); face(Math.atan2(-door.nx, -door.nz)); }
            else { Object.assign(me, { x: START.x, z: START.z }); face(START.yaw); }
            me.tx = null; marker.material.opacity = 0;
        }
        function goRoom(name) {
            if (switching || name === current) return;
            switching = true;
            hidePanel(); if (hover) setHover(null);
            for (const k in keys) keys[k] = false;
            const from = current;
            // between two tower rooms it's an elevator ride: the fade shows the floor you're heading to
            const fi = TOWER.indexOf(from), ti = TOWER.indexOf(name), lift = fi >= 0 && ti >= 0;
            fadeLabel.textContent = lift ? (ti > fi ? '▲  ' : '▼  ') + FLOOR_NAMES[ti] : '';
            const wait = reduceMotion.matches ? 0 : lift ? 650 : 350;
            fade.style.opacity = '1';
            setTimeout(() => {
                setRoom(name); placeIn(name, from); intro = 1;
                fade.style.opacity = '0';
                setTimeout(() => { switching = false; fadeLabel.textContent = ''; }, reduceMotion.matches ? 0 : 350);
            }, wait);
        }

        function frame(now) {
            if (!running) return;
            requestAnimationFrame(frame);
            const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
            last = now;
            const f = (keys.w || keys.arrowup ? 1 : 0) - (keys.s || keys.arrowdown ? 1 : 0);
            const s = (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0);
            let nx = me.x, nz = me.z;
            if (f || s) {
                me.tx = null; marker.material.opacity = 0;
                const sp = (keys.shift ? RUN : WALK) * dt;
                nx += (-Math.sin(me.yaw) * f + Math.cos(me.yaw) * s) * sp;
                nz += (-Math.cos(me.yaw) * f - Math.sin(me.yaw) * s) * sp;
            } else if (me.tx !== null) {
                const dx = me.tx - me.x, dz = me.tz - me.z, d = Math.hypot(dx, dz);
                if (d < 0.08) { me.tx = null; marker.material.opacity = 0; }
                else { const sp = Math.min(d, (keys.shift ? RUN : WALK) * dt); nx += dx / d * sp; nz += dz / d * sp; }
            }
            nx = Math.max(-W / 2 + 0.8, Math.min(W / 2 - 0.8, nx));
            nz = Math.max(-D / 2 + 0.8, Math.min(D / 2 - 0.8, nz));
            if (!blocked(nx, nz)) { me.x = nx; me.z = nz; } else { me.tx = null; marker.material.opacity = 0; }
            // walking into a doorway changes rooms
            if (!switching) {
                const door = exits.find(e => {
                    if (e.room !== current) return false;
                    const across = (me.x - e.x) * e.nx + (me.z - e.z) * e.nz;      // distance from the wall
                    const along = (me.x - e.x) * e.nz - (me.z - e.z) * e.nx;       // sideways from the doorway's middle
                    return across < 1.0 && Math.abs(along) < 1.4;
                });
                if (door) goRoom(door.to);
            }

            // the view keeps moving under a still mouse, so check now and then what's under it
            if (ptr && !down && !switching && now - lastPick > 120) { lastPick = now; const h = pick(ptr); setHover(h && !h.object.userData.floor ? h.object : null, ptr); }

            intro = Math.min(1, intro + dt / 1.6);   // glide in through the doorway
            const k = reduceMotion.matches ? 1 : 1 - Math.pow(1 - intro, 3);
            const bob = (f || s || me.tx !== null) && !reduceMotion.matches ? Math.sin(now / 140) * 0.03 : 0;
            const back = (1 - k) * 2.5;   // glide in from just behind, whichever way you're facing
            camera.position.set(me.x + Math.sin(me.yaw) * back, 1.7 + bob, me.z + Math.cos(me.yaw) * back);
            camera.rotation.order = 'YXZ';
            camera.rotation.y = me.yaw;
            camera.rotation.x = me.pitch;

            const t = now / 1000;
            if (!reduceMotion.matches) {
                gems.forEach((g, i) => { g.rotation.y = t * 0.6 + i; g.rotation.x = Math.sin(t * 0.5 + i) * 0.2; g.position.y = g.userData.baseY + Math.sin(t * 1.4 + i) * 0.12; });
                dust.rotation.y = t * 0.01;
                if (current === 'welcome') { logo.rotation.y = Math.sin(t * 0.45) * 0.35; logo.position.y = LOGO.y + Math.sin(t * 1.1) * 0.12; }
                if (current === 'contact' && now - lastDots > 33) { lastDots = now; paintDots(backDots, t, 0); paintDots(sideDots, t, 2); }
            }
            if (current === 'process') updateHall(now);
            if (BUILT[current]) BUILT[current].updateFlip(now);   // the Pay Once card flipping over
            if (current === 'portfolio') updateFolio(now / 1000);   // progress line + drawings (drawings are already finished for less motion)
            if (current === 'privacy' && !reduceMotion.matches) { shield.rotation.y = Math.sin(now / 1000 * 0.5) * 0.5; shield.position.y = 1.5 + Math.sin(now / 1000 * 1.1) * 0.1; }   // the shield floats and turns
            if (current === 'access' && !reduceMotion.matches) { emblem.rotation.y = Math.sin(now / 1000 * 0.5) * 0.5; emblem.position.y = 1.6 + Math.sin(now / 1000 * 1.1) * 0.1; }   // so does the access symbol
            if (current === 'social' && !reduceMotion.matches) { bubble.rotation.y = Math.sin(now / 1000 * 0.5) * 0.5; bubble.position.y = 0.8 + Math.sin(now / 1000 * 1.1) * 0.08; }   // and the chat bubble
            if (marker.material.opacity > 0) { const p = 1 + Math.sin(t * 6) * 0.1; marker.scale.set(p, p, p); }
            renderer.render(scene, camera);
        }

        // ---- the room map: a top view of every room, opened with the Map button or M ----
        // Rooms sit roughly where their doors are (seen from the Welcome room's entrance):
        // Our Work, How It Works and Consultation down the left, Pricing and Contact down
        // the right, Portfolio past the far wall, and Privacy Policy off Contact.
        // Click a room to go straight there. Edit the boxes, lines and descriptions here.
        const MAP_ROOMS = {
            portfolio: { x: 214, y: 26, w: 124, h: 40, label: 'Portfolio', desc: 'Our portfolio, under construction for now', tag: 'UNDER CONSTRUCTION' },
            social:    { x: 362, y: 26, w: 124, h: 40, label: 'Social Media', desc: 'Follow us on X (more platforms coming soon)' },
            welcome:   { x: 250, y: 108, w: 160, h: 176, label: 'WELCOME', desc: 'The starting room, with doors to the main rooms', big: true },
            work:      { x: 52, y: 121, w: 140, h: 38, label: 'Our Work', desc: 'Websites we’ve built for businesses, schools and nonprofits' },
            process:   { x: 52, y: 183, w: 140, h: 38, label: 'How It Works', desc: 'Our 4 steps, from free consultation to launch' },
            consult:   { x: 52, y: 245, w: 140, h: 38, label: 'Consultation', desc: 'Before Your Consultation: the questionnaire to fill out before we meet' },
            // the Pricing Tower, drawn as stacked 3D floors (each "slab" is one level; x/y/w/h is its front face)
            pricing:   { x: 470, y: 200, w: 130, h: 16, label: 'Lobby', desc: 'The lobby: take the elevator up to each plan', slab: true },
            price1:    { x: 470, y: 170, w: 130, h: 16, label: 'L1 · Essential', desc: 'Essential: ' + PRICING.non.once[0].price + ' or ' + PRICING.non.monthly[0].price, slab: true },
            price2:    { x: 470, y: 140, w: 130, h: 16, label: 'L2 · Essential Plus', desc: 'Essential Plus: ' + PRICING.non.once[1].price + ' or ' + PRICING.non.monthly[1].price + ' (being set up)', slab: true },
            price3:    { x: 470, y: 110, w: 130, h: 16, label: 'L3 · Custom', desc: 'Custom: ' + PRICING.non.once[2].price + ' or ' + PRICING.non.monthly[2].price.toLowerCase() + ' (being set up)', slab: true },
            contact:   { x: 468, y: 245, w: 140, h: 38, label: 'Contact Us', desc: 'Email, phone, and booking a consultation' },
            privacy:   { x: 444, y: 314, w: 92, h: 30, label: 'Privacy Policy', desc: 'What data we collect and how you can control it', small: true },
            access:    { x: 544, y: 314, w: 92, h: 30, label: 'Accessibility', desc: 'How we make our websites usable for everyone', small: true }
        };
        // lines between rooms that share a door: [x1, y1, x2, y2, dashed]
        const MAP_LINKS = [
            [290, 66, 290, 108], [386, 66, 386, 108], [192, 140, 250, 140], [192, 264, 250, 264], [122, 159, 122, 183], [122, 221, 122, 245],
            [410, 208, 470, 208], [410, 264, 468, 264], [535, 216, 535, 245], [490, 283, 490, 314, true], [590, 283, 590, 314, true]
        ];
        const mapEl = room.querySelector('.prm'), mapSvg = mapEl.querySelector('.prm-svg'), mapDesc = mapEl.querySelector('.prm-desc');
        const mapBtn = room.querySelector('.portal-room-mapbtn');
        const NS = 'http://www.w3.org/2000/svg';
        const svgEl = (tag, attrs, parent) => { const el = document.createElementNS(NS, tag); for (const a in attrs) el.setAttribute(a, attrs[a]); parent.appendChild(el); return el; };
        MAP_LINKS.forEach(([x1, y1, x2, y2, dash]) => svgEl('line', { x1, y1, x2, y2, class: 'prm-link' + (dash ? ' prm-link--side' : '') }, mapSvg));
        // the tower's name and its elevator shaft (dashed), behind the floors
        const SLAB_DX = 18, SLAB_DY = 10;
        svgEl('line', { x1: 544, y1: 214, x2: 544, y2: 96, class: 'prm-shaft' }, mapSvg);
        const towerName = svgEl('text', { x: 544, y: 88, class: 'prm-tower' }, mapSvg); towerName.textContent = '▲ PRICING TOWER';
        const mapGroups = {};
        Object.keys(MAP_ROOMS).forEach(name => {
            const r = MAP_ROOMS[name];
            const g = svgEl('g', { class: 'prm-room' + (r.small ? ' prm-room--small' : ''), tabindex: '0', role: 'button', 'aria-label': 'Go to ' + ROOM_NAMES[name] }, mapSvg);
            if (r.slab) {
                // a 3D floor: front face, right side and top
                const x = r.x, y = r.y, w = r.w, hh = r.h;
                svgEl('polygon', { class: 'prm-slab-side', points: [x + w, y, x + w + SLAB_DX, y - SLAB_DY, x + w + SLAB_DX, y - SLAB_DY + hh, x + w, y + hh].join(' ') }, g);
                svgEl('polygon', { class: 'prm-slab-top', points: [x, y, x + SLAB_DX, y - SLAB_DY, x + w + SLAB_DX, y - SLAB_DY, x + w, y].join(' ') }, g);
                svgEl('polygon', { class: 'prm-slab-front', points: [x, y, x + w, y, x + w, y + hh, x, y + hh].join(' ') }, g);
            } else svgEl('rect', { x: r.x, y: r.y, width: r.w, height: r.h, rx: 5 }, g);
            const t = svgEl('text', { x: r.x + r.w / 2, y: r.big ? r.y + 30 : r.slab ? r.y + 12 : r.y + r.h / 2 + 5, class: r.big ? 'prm-label prm-label--big' : r.slab ? 'prm-label prm-label--slab' : 'prm-label' }, g);
            t.textContent = r.label;
            if (r.tag) { const tg = svgEl('text', { x: r.x + r.w, y: r.y - 6, class: 'prm-tag' }, g); tg.textContent = r.tag; }
            const say = () => { mapDesc.textContent = ROOM_NAMES[name] + ': ' + r.desc; };
            const unsay = () => { mapDesc.textContent = 'You are here: ' + ROOM_NAMES[current]; };
            g.addEventListener('pointerenter', say); g.addEventListener('focus', say);
            g.addEventListener('pointerleave', unsay); g.addEventListener('blur', unsay);
            const go = () => { closeMap(); if (name !== current) goRoom(name); };
            g.addEventListener('click', go);
            g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
            mapGroups[name] = g;
        });
        // "you are here": a dot with a pulsing ring and an arrow showing which way you face
        const you = svgEl('g', { class: 'prm-you' }, mapSvg);
        svgEl('circle', { r: 12, class: 'prm-you-ring' }, you);
        svgEl('circle', { r: 6, class: 'prm-you-dot' }, you);
        const youArrow = svgEl('path', { d: 'M0,-19 L5.5,-10 L-5.5,-10Z', class: 'prm-you-dot' }, you);
        function openMap() {
            if (mapOn || switching || formOn) return;
            mapOn = true;
            for (const k in keys) keys[k] = false;
            me.tx = null; marker.material.opacity = 0;
            hidePanel(); if (hover) setHover(null);
            for (const k in mapGroups) mapGroups[k].classList.toggle('is-here', k === current);
            const r = MAP_ROOMS[current];
            // the dot sits just outside a room's box (so it never covers the name): beside the
            // side rooms, under the two small rooms; inside the big Welcome box it shows roughly where you stand
            let px = r.x < 200 ? r.x - 18 : r.x + r.w + 18, py = r.y + r.h / 2;
            if (r.small) { px = r.x + r.w / 2; py = r.y + r.h + 20; }
            if (r.slab) { px = r.x + r.w + SLAB_DX + 14; py = r.y + 4; }   // beside the tower floor you're on
            if (r.big) { px = r.x + r.w / 2 + (me.x / W) * (r.w - 30); py = r.y + r.h / 2 + 18 + (me.z / D) * (r.h - 70); }
            you.setAttribute('transform', 'translate(' + px.toFixed(1) + ',' + py.toFixed(1) + ')');
            youArrow.setAttribute('transform', 'rotate(' + (-me.yaw * 180 / Math.PI).toFixed(1) + ')');
            mapEl.hidden = false;
            mapBtn.setAttribute('aria-expanded', 'true');
            mapBtn.classList.add('is-on');
            mapGroups[current].focus({ preventScroll: true });   // keyboard users start on their own room
            mapDesc.textContent = 'You are here: ' + ROOM_NAMES[current];
        }
        closeMap = function () {
            if (!mapOn) return;
            mapOn = false;
            mapEl.hidden = true;
            mapBtn.setAttribute('aria-expanded', 'false');
            mapBtn.classList.remove('is-on');
            cvs.focus && cvs.focus({ preventScroll: true });
        };
        mapBtn.addEventListener('click', () => { if (mapOn) closeMap(); else openMap(); });
        mapEl.querySelector('.prm-close').addEventListener('click', () => closeMap());
        mapEl.addEventListener('click', (e) => { if (e.target === mapEl) closeMap(); });   // click outside the map box

        return {
            start() {
                setRoom('welcome');
                fade.style.opacity = '0'; switching = false;
                Object.assign(me, START, { tx: null, tz: null });
                face(START.yaw, START.pitch);
                marker.material.opacity = 0;
                intro = 0;
                renderer.setSize(window.innerWidth, window.innerHeight);
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                running = true;
                last = performance.now();
                requestAnimationFrame(frame);
            },
            stop() {
                running = false;
                for (const k in keys) keys[k] = false;
                if (hover) setHover(null);
                closeForm();
                closeMap();
            }
        };
    }

    flechaPortalRoom.api = { open, close };
    return flechaPortalRoom.api;
}

// ===== "Welcome to Flecha Web Design" Portal (desktop and mobile) =====
// The first time the section scrolls into view, two doors with the Flecha
// arrow split down the middle glow at the seam and swing open. Behind them a
// purple portal sends small previews of the portfolio sites drifting out
// toward the visitor. The mouse (desktop) gently shifts the portal.
// Phones: the doors open by themselves when the section scrolls into view.
// Desktop: the doors stay closed with an Enter button; clicking it opens them
// and steps into the 3D Portal Room (see flechaPortalRoom above).
// Phones get fewer, smaller cards at 30 frames a second. The doors open once
// per visit (later page loads start open). Pauses when off screen or when the
// tab is hidden; visitors who ask for less motion get the doors already open
// and a still picture.
(function() {
    const section = document.querySelector('.company-intro');
    const canvas = document.getElementById('introPortal');
    if (!section || !canvas) return;
    const ctx = canvas.getContext('2d');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktop = window.matchMedia('(min-width: 769px)');
    const PURPLE = [212, 165, 255], BLUE = [102, 126, 234];
    const COLORS = [[232, 143, 180], [240, 163, 94], [126, 214, 154], [111, 195, 224], [201, 179, 126], [180, 140, 240], [143, 176, 240], [224, 194, 111]];
    const SITES = (typeof projects !== 'undefined' ? projects : []).map((p, i) => ({ name: p.title, color: COLORS[i % COLORS.length] }));
    if (!SITES.length) SITES.push({ name: 'Flecha Web Design', color: PURPLE });
    const rgba = (c, a) => 'rgba(' + c[0] + ', ' + c[1] + ', ' + c[2] + ', ' + Math.max(0, Math.min(1, a)).toFixed(3) + ')';
    const ease = (x) => x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.pow(1 - x, 3);

    let w = 0, h = 0, phone = false;
    let cards = [], spawnIn = 0, next = 0;
    let since = -1;            // seconds since the doors started opening (-1 = still closed)
    let running = false, onScreen = false, last = 0, frameGap = 0;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    function size() {
        const r = section.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        w = r.width; h = r.height;
        phone = window.innerWidth <= 768;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function box(x, y, bw, bh, r) {
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x, y, bw, bh, r);
        else ctx.rect(x, y, bw, bh);
    }

    // one small "website preview" card
    function drawCard(x, y, s, a, site) {
        const cw = 170 * s, ch = 110 * s, r = 6 * s;
        ctx.save();
        ctx.globalAlpha = a;
        ctx.translate(x - cw / 2, y - ch / 2);
        ctx.fillStyle = '#15121b';
        ctx.strokeStyle = 'rgba(212, 165, 255, 0.55)';
        ctx.lineWidth = 1;
        box(0, 0, cw, ch, r); ctx.fill(); ctx.stroke();
        ctx.fillStyle = rgba(site.color, 0.9);
        ctx.fillRect(0, 0, cw, ch * 0.13);
        ctx.fillStyle = rgba(site.color, 0.28);
        ctx.fillRect(cw * 0.07, ch * 0.22, cw * 0.86, ch * 0.34);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
        ctx.font = '700 ' + Math.max(6, 11 * s).toFixed(1) + 'px "Segoe UI", -apple-system, Roboto, Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(site.name, cw / 2, ch * 0.39, cw * 0.82);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
        ctx.fillRect(cw * 0.07, ch * 0.66, cw * 0.6, ch * 0.06);
        ctx.fillRect(cw * 0.07, ch * 0.78, cw * 0.42, ch * 0.06);
        ctx.restore();
    }

    function draw(dt) {
        ctx.clearRect(0, 0, w, h);
        if (desktop.matches) return;   // desktop: no portal or cards (the plus grid shows instead)
        const open = ease((since - 0.9) / 1.4);
        if (open <= 0) return;
        mouse.x += (mouse.tx - mouse.x) * Math.min(1, dt * 4);
        mouse.y += (mouse.ty - mouse.y) * Math.min(1, dt * 4);
        const cx = w / 2 + mouse.x * 40, cy = h / 2 + mouse.y * 25;

        // the portal glow and ring
        const pr = Math.min(w, h) * (phone ? 0.36 : 0.42) * open;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, pr * 1.25);
        g.addColorStop(0, rgba(PURPLE, 0.22 * open));
        g.addColorStop(0.6, rgba(BLUE, 0.1 * open));
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(cx - pr * 1.3, cy - pr * 1.3, pr * 2.6, pr * 2.6);
        for (let i = 0; i < 3; i++) {
            ctx.strokeStyle = rgba(PURPLE, (0.5 - i * 0.15) * open);
            ctx.lineWidth = 2 + i * 4;
            ctx.beginPath();
            ctx.ellipse(cx, cy, pr * 1.15, pr * 0.92, 0, 0, Math.PI * 2);
            ctx.stroke();
        }

        // portfolio cards drifting out
        if (open > 0.3) {
            spawnIn -= dt;
            if (spawnIn <= 0) {
                spawnIn = phone ? 1.2 : 0.75;
                cards.push({ p: 0, ang: Math.random() * Math.PI * 2, site: SITES[next++ % SITES.length] });
            }
        }
        const reach = Math.max(w, h) * 0.62;
        const base = phone ? 0.6 : 1;
        cards = cards.filter(c => c.p < 1);
        for (const c of cards) {
            c.p += dt / 7;
            const d = Math.pow(c.p, 1.5) * reach;
            const x = cx + Math.cos(c.ang) * d * 1.25;
            const y = cy + Math.sin(c.ang) * d * 0.8;
            const s = (0.18 + c.p * 1.15) * base;
            const a = Math.min(1, c.p * 5) * (1 - Math.max(0, (c.p - 0.82) / 0.18));
            drawCard(x, y, s, a * open, c.site);
        }
    }

    // a still picture for visitors who ask for less motion
    function stillFrame() {
        since = 10;
        cards = [];
        for (let i = 0; i < 9; i++) cards.push({ p: 0.12 + i * 0.09, ang: i * 2.4, site: SITES[i % SITES.length] });
        spawnIn = 999;
        draw(0);
    }

    function loop(now) {
        if (!running) return;
        requestAnimationFrame(loop);
        const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
        frameGap += dt;
        last = now;
        if (phone && frameGap < 1 / 30) return;   // phones: 30 frames a second
        const step = frameGap;
        frameGap = 0;
        if (since >= 0) since += step;
        draw(Math.min(0.1, step));
    }

    function update() {
        const go = onScreen && !document.hidden && !reduceMotion.matches && since >= 0 && !desktop.matches;
        if (go && !running) {
            running = true;
            last = performance.now();
            frameGap = 0;
            requestAnimationFrame(loop);
        } else if (!go) {
            running = false;
        }
    }

    function openDoors(instant) {
        if (since >= 0) return;
        since = 0;
        try { sessionStorage.setItem('flechaPortalOpened', '1'); } catch (e) { /* storage blocked: fine */ }
        if (instant) {
            section.classList.add('portal-open', 'portal-done');
            since = 2.5;
        } else {
            section.classList.add('portal-cracking');
            setTimeout(() => section.classList.add('portal-open'), 450);
            setTimeout(() => section.classList.add('portal-done'), 2600);   // doors removed once off screen-space
        }
        update();
    }

    section.addEventListener('mousemove', (e) => {
        const r = section.getBoundingClientRect();
        mouse.tx = (e.clientX - r.left) / r.width - 0.5;
        mouse.ty = (e.clientY - r.top) / r.height - 0.5;
    });
    section.addEventListener('mouseleave', () => { mouse.tx = 0; mouse.ty = 0; });

    size();
    let seen = false;
    try { seen = sessionStorage.getItem('flechaPortalOpened') === '1'; } catch (e) { /* storage blocked */ }

    if (reduceMotion.matches || !('IntersectionObserver' in window)) {
        section.classList.add('portal-open', 'portal-done');
        stillFrame();
        if (!reduceMotion.matches) { onScreen = true; update(); }
    } else {
        section.classList.add('portal-ready');   // the doors appear only now that the script is running
        if (seen) openDoors(true);
        // open once half the section has scrolled above the lower 40% of the screen
        // (so it plays while the visitor is looking at it, not while they're still on the hero)
        // (phones only: on desktop the visitor opens the doors with the Enter button)
        const opener = new IntersectionObserver((entries) => {
            if (entries[0].intersectionRatio >= 0.5 && !desktop.matches) { openDoors(false); opener.disconnect(); }
        }, { rootMargin: '0px 0px -40% 0px', threshold: [0.5] });
        opener.observe(section);
        // if the window shrinks to phone size while the doors are still closed, just open them
        desktop.addEventListener('change', () => { if (!desktop.matches) openDoors(true); });
    }
    desktop.addEventListener('change', () => { update(); if (!running) draw(0); });

    // Desktop: Enter opens the doors, then steps into the 3D room
    const enterBtn = document.getElementById('introEnter');
    const reenterBtn = document.getElementById('introReenter');
    if (enterBtn) enterBtn.addEventListener('click', () => {
        openDoors(false);
        setTimeout(() => flechaPortalRoom().open(), reduceMotion.matches ? 0 : 1500);
    });
    if (reenterBtn) reenterBtn.addEventListener('click', () => flechaPortalRoom().open());
    if ('IntersectionObserver' in window) {
        new IntersectionObserver((entries) => {
            onScreen = entries[0].isIntersecting;
            update();
        }).observe(section);
    }
    document.addEventListener('visibilitychange', update);

    let timer;
    window.addEventListener('resize', () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
            size();
            if (!running) { if (reduceMotion.matches) stillFrame(); else draw(0); }
        }, 200);
    });
})();

// "Welcome to Flecha Web Design" (desktop only): plus-sign grid around the
// title, the paragraph and the "Enter the portal again" button. That button is
// hidden until the doors open, so it is measured as if showing, keeping its
// spot clear either way.
(function() {
    const section = document.querySelector('.company-intro');
    if (!section) return;
    const grid = flechaPlusGrid(section, document.getElementById('introPlus'), function(s) {
        const holes = [];
        section.querySelectorAll('.container .section-title, .container .intro-text').forEach(el => holes.push(flechaRel(el.getBoundingClientRect(), s)));
        const btn = document.getElementById('introReenter');
        if (btn) {
            const was = btn.style.display;
            btn.style.display = 'inline-flex';
            holes.push(flechaRel(btn.getBoundingClientRect(), s));
            btn.style.display = was;
        }
        return holes;
    });
    if (!grid) return;
    // The section gets taller when the doors open and the button appears, so
    // redraw the grid then (otherwise the + signs end up stretched over the button).
    new MutationObserver(() => grid.refresh()).observe(section, { attributes: true, attributeFilter: ['class'] });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => grid.refresh());
})();

// "Before Your Consultation": keep the box clear
(function() {
    const section = document.getElementById('questionnaire');
    const box = section ? section.querySelector('.before-we-meet-content') : null;
    if (!box) return;
    flechaPlusGrid(section, document.getElementById('bwmPlus'), function(s) {
        return [flechaRel(box.getBoundingClientRect(), s)];
    });
})();

// ===== Essential Pricing Card Flip (desktop and mobile) =====
// "Flip" turns the card over to show the price breakdown; "Flip back"
// returns it. The hidden side is made unclickable so keyboard and screen
// reader users only ever reach the side that is showing.
document.querySelectorAll('.pricing-card--flip').forEach(card => {
    const front = card.querySelector('.pcf-front');
    const back = card.querySelector('.pcf-back');
    if (!front || !back) return;

    function setFlipped(flipped) {
        card.classList.toggle('is-flipped', flipped);
        front.inert = flipped;
        back.inert = !flipped;
        const showing = flipped ? back : front;
        setTimeout(() => showing.querySelector('.pcf-btn').focus({ preventScroll: true }), 350);
    }

    front.querySelector('.pcf-btn').addEventListener('click', () => setFlipped(true));
    back.querySelector('.pcf-btn').addEventListener('click', () => setFlipped(false));
});

// ===== Contact Us Dot Matrix Shimmer (desktop only) =====
// Dots are brightest in the open space between the Email/Phone boxes and the
// form, fading outward. Nothing is drawn behind the title, the boxes or the form.
(function() {
    const section = document.getElementById('contact');
    flechaDotSweep(section, document.getElementById('contactDots'), function(rel, W, H, mobile) {
        const holes = [];
        section.querySelectorAll('.section-title, .contact-info h3').forEach(el => holes.push(rel(el, mobile ? 6 : 10)));
        section.querySelectorAll('.contact-item').forEach(el => holes.push(rel(el, mobile ? 8 : 14)));
        const formEl = section.querySelector('.consultation-form');
        const items = section.querySelectorAll('.contact-item');
        if (formEl) holes.push(rel(formEl, mobile ? 10 : 24));
        let cx = W / 2, cy = H / 2;
        if (formEl && items.length) {
            const f = rel(formEl, 0);
            const ph = rel(items[items.length - 1], 0);
            if (f.x > ph.x + ph.w) { cx = (ph.x + ph.w + f.x) / 2; cy = f.y + f.h * 0.62; } // side by side
            else { cy = (ph.y + ph.h + f.y) / 2; }                                         // stacked (phones)
        }
        const rx = W * 0.55, ry = H * 0.75;
        return { holes: holes, glow: (x, y) => Math.max(0, 1 - Math.hypot((x - cx) / rx, (y - cy) / ry)) };
    });
})();

// ===== Footer "System Readout" Bar (desktop only, 769px and wider) =====
// Every number is real: Phoenix time, how long this page took to load, and
// how long the visitor has been on the page. A short line types itself out.
// Phones never run this (the bar is hidden there by CSS). Pauses when the
// footer is off screen; visitors who ask for less motion get static text.
(function() {
    const bar = document.getElementById('footerReadout');
    if (!bar) return;
    const desktop = window.matchMedia('(min-width: 769px)');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const el = (name) => bar.querySelector('[data-fr="' + name + '"]');
    const clock = el('clock'), load = el('load'), session = el('session'), type = el('type'), hex = el('hex');
    const LINES = ['building websites that work', 'now booking consultations', 'serving Phoenix, Gilbert & the Valley'];
    const start = Date.now();
    let onScreen = false, timers = [], typeTimer = null;

    const phxTime = () => new Date().toLocaleTimeString('en-US', { timeZone: 'America/Phoenix', hour12: false }) + ' MST';
    const sessionTime = () => {
        const s = Math.floor((Date.now() - start) / 1000);
        return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
    };
    const randomHex = () => Array.from({ length: 14 }, () =>
        Math.floor(Math.random() * 256).toString(16).padStart(2, '0').toUpperCase()).join(' ');

    function tick() {
        clock.textContent = phxTime();
        session.textContent = sessionTime();
    }

    // real page load time, read once the page has finished loading
    function showLoad() {
        const nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
        const ms = nav && nav.loadEventEnd > 0 ? nav.loadEventEnd - nav.startTime : performance.now();
        load.textContent = Math.round(ms) + ' ms';
    }
    if (document.readyState === 'complete') setTimeout(showLoad, 0);
    else window.addEventListener('load', () => setTimeout(showLoad, 0));

    // types a line, waits, erases it, then moves to the next
    let li = 0, ci = LINES[0].length, erasing = true;
    function typeStep() {
        const line = LINES[li];
        if (erasing) {
            type.textContent = line.slice(0, --ci);
            if (ci <= 0) { erasing = false; li = (li + 1) % LINES.length; }
            typeTimer = setTimeout(typeStep, 26);
        } else {
            const next = LINES[li];
            type.textContent = next.slice(0, ++ci);
            if (ci >= next.length) { erasing = true; typeTimer = setTimeout(typeStep, 2400); return; }
            typeTimer = setTimeout(typeStep, 58);
        }
    }

    function stop() {
        timers.forEach(clearInterval);
        timers = [];
        clearTimeout(typeTimer);
        typeTimer = null;
    }

    function update() {
        stop();
        if (!desktop.matches) return;
        tick();
        hex.textContent = randomHex();
        const run = onScreen && !document.hidden;
        bar.classList.toggle('is-paused', !run);
        if (!run) return;
        timers.push(setInterval(tick, 1000));
        if (!reduceMotion.matches) {
            timers.push(setInterval(() => { hex.textContent = randomHex(); }, 900));
            typeTimer = setTimeout(typeStep, 2400);
        }
    }

    if ('IntersectionObserver' in window) {
        new IntersectionObserver((entries) => {
            onScreen = entries[0].isIntersecting;
            update();
        }).observe(bar);
    } else {
        onScreen = true;
    }
    document.addEventListener('visibilitychange', update);
    desktop.addEventListener('change', update);
    update();
})();
