/*
   Ahmed Rabie - Creative Portfolio (Fully Optimized & Translation-Fixed Version)
   Author: Ahmed Rabie
*/

// --- TRANSLATION MAPS ---
const translations = {
    en: {
        nav_home: "Home",
        nav_about: "About",
        nav_services: "Services",
        nav_skills: "Skills",
        nav_portfolio: "Portfolio",
        nav_experience: "Experience",
        nav_contact: "Contact",
        hero_badge: "Available for Elite Projects",
        hero_title_welcome: "Ahmed Rabie",
        hero_title_role: "Creative Visuals & AI Video Creator",
        hero_desc: "A creative visual designer specializing in modern graphic design and AI-powered video production, helping brands transform ideas into impactful visual content.",
        hero_cta_work: "View Portfolio",
        hero_cta_contact: "Let's Connect",
        about_tag: "Biography",
        about_title: "Who is Ahmed?",
        about_subtitle: "Merging Artistic Creativity with Cutting-Edge AI",
        about_desc: "3+ years experience in graphic design and 1+ year in AI video creation. Specializing in social media design, advertising, and digital content creation with a strong focus on combining creativity and AI technology.",
        stat_design: "Years in Graphic Design",
        stat_ai: "Year in AI Video",
        stat_projects: "Completed Projects",
        services_tag: "Capabilities",
        services_title: "Design & Video Services",
        service1_title: "Social Media Design",
        service1_desc: "High-engagement visual layouts tailored specifically for platforms like Instagram, Facebook, and Twitter to build robust social presence.",
        service2_title: "Advertising Design",
        service2_desc: "Conversion-oriented promotional visual concepts built to grab attention and drive strong customer acquisition across all digital mediums.",
        service3_title: "AI Video Production",
        service3_desc: "Next-generation cinematic video creation combining state-of-the-art AI algorithms (Midjourney, Runway, Kling) with creative mastery.",
        service4_title: "Video Editing & Motion",
        service4_desc: "Professional visual post-production, seamless scene transitions, color correction, and animated overlays that retain viewer engagement.",
        service5_title: "YouTube Thumbnail Design",
        service5_desc: "High-click-through rate custom cover visual assets designed to capture focus, communicate story hooks, and skyrocket analytics.",
        skills_tag: "Arsenal",
        skills_title: "Tools & Expertise",
        skills_design_title: "Design & Editing Tools",
        skills_ai_title: "Artificial Intelligence Tools",
        portfolio_tag: "Showcase",
        portfolio_title: "Creative Projects",
        filter_all: "All Projects",
        filter_design: "Graphic Design",
        filter_video: "AI Video Production",
        cat_design: "Graphic Design",
        cat_video: "AI Video Production",
        portfolio_view: "View Details",
        experience_tag: "Chronology",
        experience_title: "Professional Journey",
        exp1_date: "2024 - Present",
        exp1_title: "Lead Graphic Designer & AI Video Specialist",
        exp1_company: "Freelance / Remote Studio",
        exp1_desc: "Integrating generative artificial intelligence workflows into digital asset creations, providing visual animations, movie teasers, and high-impact social media promotional designs.",
        exp2_date: "2022 - 2024",
        exp2_title: "Graphic Designer",
        exp2_company: "Minya Creative Hub",
        exp2_desc: "Conceptualized and crafted visual marketing content, brand identifiers, and advertising assets for physical retail and digital commercial businesses.",
        exp3_date: "2021 - 2022",
        exp3_title: "Junior Visual Creator",
        exp3_company: "Local Marketing Agency",
        exp3_desc: "Built social media visual post designs, formatted photo content, and designed thumbnail grids for digital brands and content networks.",
        industries_tag: "Sectors",
        industries_title: "Target Industries",
        ind_edu: "Education",
        ind_real: "Real Estate",
        ind_food: "Restaurants & Cafés",
        ind_eco: "E-commerce",
        ind_health: "Healthcare",
        ind_brands: "Personal Brands",
        contact_tag: "Inquire",
        contact_title: "Initiate a Project",
        contact_subtitle: "Have a vision? Let's bring it into reality using modern visual design and artificial intelligence.",
        contact_email_label: "Email Address",
        contact_phone_label: "WhatsApp Chat",
        contact_loc_label: "Location",
        contact_loc_val: "Minya, Egypt",
        form_name_label: "Your Name",
        form_email_label: "Email Address",
        form_msg_label: "Project Concept",
        form_submit: "Send Brief",
        modal_client: "CLIENT",
        modal_role: "ROLE",
        modal_tools: "TOOLS",
        toast_success: "Brief sent successfully!",
        toast_error: "Please fill all fields."
    },
    ar: {
        nav_home: "الرئيسية",
        nav_about: "من أنا",
        nav_services: "خدماتي",
        nav_skills: "مهاراتي",
        nav_portfolio: "أعمالي",
        nav_experience: "خبراتي",
        nav_contact: "تواصل معي",
        hero_badge: "متاح للمشاريع النخبوية",
        hero_title_welcome: "أحمد ربيع",
        hero_title_role: "صانع بصريات ومحتوى فيديو بالذكاء الاصطناعي",
        hero_desc: "مصمم بصري إبداعي متخصص في التصميم الجرافيكي الحديث وإنتاج الفيديو المدعوم بالذكاء الاصطناعي، أساعد الشركات على تحويل الأفكار إلى محتوى مرئي مؤثر.",
        hero_cta_work: "تصفح الأعمال",
        hero_cta_contact: "لنبدأ العمل",
        about_tag: "السيرة الذاتية",
        about_title: "من هو أحمد؟",
        about_subtitle: "دمج الإبداع الفني مع تقنيات الذكاء الاصطناعي المتطورة",
        about_desc: "خبرة أكثر من 3 سنوات في التصميم الجرافيكي وسنة في إنتاج فيديو الذكاء الاصطناعي. متخصص في تصميم وسائل التواصل الاجتماعي والإعلانات وصناعة المحتوى الرقمي بتركيز قوي على الجمع بين الابتكار البشري والتكنولوجيا الحديثة.",
        stat_design: "سنوات في التصميم الجرافيكي",
        stat_ai: "سنة في فيديو الذكاء الاصطناعي",
        stat_projects: "مشاريع مكتملة",
        services_tag: "القدرات",
        services_title: "خدمات التصميم والفيديو",
        service1_title: "تصميم منصات التواصل الاجتماعي",
        service1_desc: "تنسيقات مرئية عالية التفاعل مخصصة لمنصات مثل إنستغرام، فيسبوك، وتويتر لبناء حضور رقمي قوي ومتميز.",
        service2_title: "تصميم الإعلانات التجارية",
        service2_desc: "مفاهيم بصرية ترويجية موجهة لزيادة المبيعات وجذب العملاء بكفاءة عالية عبر جميع الوسائط الرقمية.",
        service3_title: "إنتاج فيديو بالذكاء الاصطناعي",
        service3_desc: "صناعة فيديوهات سينمائية من الجيل القادم تجمع بين خوارزميات الذكاء الاصطناعي الحديثة (Midjourney, Runway, Kling) واللمسة الإبداعية المتميزة.",
        service4_title: "مونتاج الفيديو والتحريك",
        service4_desc: "عمليات ما بعد الإنتاج الاحترافية، انتقالات سلسة بين المشاهد، تصحيح الألوان، والمؤثرات المتحركة التي تضمن بقاء المشاهد متفاعلاً.",
        service5_title: "تصميم غلاف اليوتيوب (Thumbnail)",
        service5_desc: "أغلفة مخصصة تضمن أعلى نسب نقر لزيادة المشاهدات وتوصيل فكرة الفيديو بلمحة سريعة.",
        skills_tag: "العتاد",
        skills_title: "الأدوات والخبرات",
        skills_design_title: "أدوات التصميم والمونتاج",
        skills_ai_title: "أدوات الذكاء الاصطناعي",
        portfolio_tag: "المعرض",
        portfolio_title: "المشاريع الإبداعية",
        filter_all: "كل المشاريع",
        filter_design: "التصميم الجرافيكي",
        filter_video: "إنتاج فيديو الذكاء الاصطناعي",
        cat_design: "التصميم الجرافيكي",
        cat_video: "إنتاج فيديو الذكاء الاصطناعي",
        portfolio_view: "عرض التفاصيل",
        experience_tag: "التسلسل الزمني",
        experience_title: "المسيرة المهنية",
        exp1_date: "2024 - الحالي",
        exp1_title: "مصمم جرافيك رئيسي واختصاصي فيديو ذكاء اصطناعي",
        exp1_company: "عمل حر / استوديو عن بعد",
        exp1_desc: "دمج سير عمل الذكاء الاصطناعي التوليدي في صناعة الأصول الرقمية، وتقديم الرسوم المتحركة البصرية، والإعلانات التشويقية للأفلام، وتصاميم التواصل الاجتماعي عالية التأثير.",
        exp2_date: "2022 - 2024",
        exp2_title: "مصمم جرافيك",
        exp2_company: "مركز المنيا للإبداع",
        exp2_desc: "مفاهيم صياغة محتوى التسويق البصري، والهويات التجارية، والأصول الإعلانية لتجارة التجزئة والمشاريع الرقمية التجارية.",
        exp3_date: "2021 - 2022",
        exp3_title: "صانع بصريات مبتدئ",
        exp3_company: "وكالة تسويق محلية",
        exp3_desc: "بناء تصاميم منشورات التواصل الاجتماعي، وتنسيق محتوى الصور، وتصميم شبكات الصور المصغرة للعلامات التجارية الرقمية وشبكات المحتوى.",
        industries_tag: "القطاعات",
        industries_title: "القطاعات المستهدفة",
        ind_edu: "التعليم",
        ind_real: "العقارات",
        ind_food: "المطاعم والمقاهي",
        ind_eco: "التجارة الإلكترونية",
        ind_health: "الرعاية الصحية",
        ind_brands: "العلامات الشخصية",
        contact_tag: "الاستفسارات",
        contact_title: "ابدأ مشروعك الآن",
        contact_subtitle: "لديك رؤية؟ لنحولها إلى واقع ملموس باستخدام التصميم البصري الحديث والذكاء الاصطناعي التوليدي.",
        contact_email_label: "البريد الإلكتروني",
        contact_phone_label: "محادثة واتساب",
        contact_loc_label: "الموقع",
        contact_loc_val: "المنيا، مصر",
        form_name_label: "اسمك الكريم",
        form_email_label: "البريد الإلكتروني",
        form_msg_label: "فكرة المشروع",
        form_submit: "إرسال التفاصيل",
        modal_client: "العميل",
        modal_role: "الدور",
        modal_tools: "الأدوات",
        toast_success: "تم إرسال تفاصيل المشروع بنجاح!",
        toast_error: "يرجى ملء جميع الحقول المطلوبة."
    }
};

// --- PROJECTS DATA MAP ---
const projectsData = {
    en: {
        "1": { img: "assets/project1.png", title: "Gusto Bistro Advertisement", desc: "Premium social media ad design.", client: "Gusto Bistro", role: "Lead Designer", tools: "Photoshop" },
        "2": { img: "assets/project2.png", title: "Space Odyssey Cinematic", desc: "AI generated cinematic trailer.", client: "Internal Project", role: "AI Director", tools: "Runway Gen-3, Midjourney" },
        "3": { img: "assets/project3.png", title: "Luxury Villa Real Estate", desc: "High-end real estate promotional asset.", client: "Century 21", role: "Graphic Designer", tools: "Illustrator" },
        "4": { img: "assets/project4.png", title: "AeroBeat Premium Product Ad", desc: "Futuristic product layout design.", client: "AeroBeat", role: "Visual Artist", tools: "Photoshop" },
        "5": { img: "assets/project5.png", title: "Neo-Minya Cyberpunk 2099", desc: "Cinematic exploration of futuristic urban concepts.", client: "Personal Concept", role: "Video Creator", tools: "Kling, Flux" },
        "6": { img: "assets/project6.png", title: "AI Revolution YouTube Cover", desc: "High CTR thumbnail optimized for analytics.", client: "Tech Channel", role: "Designer", tools: "Photoshop" }
    },
    ar: {
        "1": { img: "assets/project1.png", title: "إعلان جوستو بيسترو", desc: "تصميم إعلاني مميز لمنصات التواصل الاجتماعي.", client: "جوستو بيسترو", role: "مصمم رئيسي", tools: "فوتوشوب" },
        "2": { img: "assets/project2.png", title: "سينمائية أوديسة الفضاء", desc: "إعلان تشويقي سينمائي تم إنتاجه بالذكاء الاصطناعي.", client: "مشروع شخصي", role: "مخرج ذكاء اصطناعي", tools: "Runway Gen-3, Midjourney" },
        "3": { img: "assets/project3.png", title: "عقارات الفيلا الفاخرة", desc: "تصميم ترويجي فاخر للقطاع العقاري.", client: "سينشري 21", role: "مصمم جرافيك", tools: "إليستريتور" },
        "4": { img: "assets/project4.png", title: "إعلان سماعات AeroBeat", desc: "تصميم منتج مستقبلي جذاب.", client: "AeroBeat", role: "فنان بصري", tools: "فوتوشوب" },
        "5": { img: "assets/project5.png", title: "نيو-منيا سايبربانك 2099", desc: "رؤية سينمائية مستقبلية لمدينة المنيا.", client: "مفهوم شخصي", role: "صانع فيديو", tools: "Kling, Flux" },
        "6": { img: "assets/project6.png", title: "غلاف ثورة الذكاء الاصطناعي", desc: "صورة مصغرة لليوتيوب جاذبة للانتباه ومحسنة للضغط.", client: "قناة تقنية", role: "مصمم", tools: "فوتوشوب" }
    }
};

// --- GLOBAL STATE ---
let currentLang = localStorage.getItem("portfolio_lang") || "en";
let currentTheme = localStorage.getItem("portfolio_theme") || "dark";

// --- DOM ELEMENTS ---
const htmlElement = document.documentElement;
const themeToggleBtn = document.getElementById("theme-toggle");
const langSwitcher = document.getElementById("lang-switcher");
const menuToggleBtn = document.getElementById("menu-toggle");
const navLinksContainer = document.querySelector(".nav-links");
const navLinks = document.querySelectorAll(".nav-link");
const header = document.querySelector(".header");
const yearSpan = document.getElementById("year");

// Dynamic Year Setup
if (yearSpan) yearSpan.textContent = new Date().getFullYear();

// Live mobile device check function
const checkIsMobile = () => window.innerWidth <= 768;

// =======================
// LANGUAGE ENGINE
// =======================
function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("portfolio_lang", lang);

    document.body.style.transition = "opacity 0.15s ease";
    document.body.style.opacity = 0;

    setTimeout(() => {
        htmlElement.setAttribute("lang", lang);
        htmlElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

        // تأمين ثلاثي لجلب كائن اللغة الصحيح دون أخطاء
        const langObj = translations[lang] || translations[currentLang] || translations.en || {};

        document.querySelectorAll("[data-i18n]").forEach(el => {
            const key = el.getAttribute("data-i18n");
            if (langObj[key]) {
                if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
                    el.setAttribute("placeholder", langObj[key]);
                } else {
                    el.textContent = langObj[key];
                }
            }
        });

        document.querySelectorAll(".lang-btn").forEach(btn => {
            btn.classList.toggle("active", btn.dataset.lang === lang);
        });

        // تمرير عامل اللغة المباشر "lang" للـ Modal لمنع توقف التزامن
        const modal = document.getElementById("portfolio-modal");
        if (modal?.classList.contains("active")) {
            const id = modal.dataset.activeProjectId;
            if (id) updateModalContent(id, lang);
        }

        document.body.style.opacity = 1;
        triggerSkillBars();
    }, 150);
}

langSwitcher?.addEventListener("click", (e) => {
    const btn = e.target.closest(".lang-btn");
    if (!btn) return;
    if (btn.dataset.lang !== currentLang) {
        setLanguage(btn.dataset.lang);
    }
});

// =======================
// THEME ENGINE
// =======================
function setTheme(theme) {
    currentTheme = theme;
    localStorage.setItem("portfolio_theme", theme);
    document.body.classList.toggle("light-mode", theme === "light");
}

themeToggleBtn?.addEventListener("click", () => {
    setTheme(currentTheme === "dark" ? "light" : "dark");
});

// =======================
// MOBILE MENU
// =======================
if (menuToggleBtn && navLinksContainer) {
    menuToggleBtn.addEventListener("click", () => {
        menuToggleBtn.classList.toggle("active");
        navLinksContainer.classList.toggle("active");
        document.body.classList.toggle("no-scroll");
    });

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            menuToggleBtn.classList.remove("active");
            navLinksContainer.classList.remove("active");
            document.body.classList.remove("no-scroll");
        });
    });
}

// =======================
// HEADER SCROLL EFFECT
// =======================
window.addEventListener("scroll", () => {
    header?.classList.toggle("scrolled", window.scrollY > 50);
});

// =======================
// PORTFOLIO FILTER
// =======================
const filterButtons = document.querySelectorAll(".filter-btn");
const portfolioCards = document.querySelectorAll(".portfolio-card-wrapper");

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.dataset.filter;

        portfolioCards.forEach(card => {
            const match = filter === "all" || card.dataset.category === filter;

            if (match) {
                card.style.display = "block";
                setTimeout(() => {
                    card.style.opacity = "1";
                    card.style.transform = "scale(1)";
                }, 50);
            } else {
                card.style.opacity = "0";
                card.style.transform = "scale(0.85)";
                setTimeout(() => {
                    card.style.display = "none";
                }, 300);
            }
        });
    });
});

// =======================
// 3D TILT (DESKTOP ONLY)
// =======================
document.querySelectorAll("[data-tilt]").forEach(card => {
    card.addEventListener("mousemove", (e) => {
        if (checkIsMobile()) return;

        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const tiltX = ((centerY - y) / centerY) * 8;
        const tiltY = ((x - centerX) / centerX) * 8;

        card.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.03)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "rotateX(0) rotateY(0) scale(1)";
    });
});

// =======================
// SCROLL REVEAL & SKILLS
// =======================
const revealEls = document.querySelectorAll(".reveal-on-scroll");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            if (entry.target.id === "skills" || entry.target.closest("#skills")) {
                triggerSkillBars();
            }
        }
    });
}, {
    threshold: 0.1,
    rootMargin: "0px 0px -30px 0px"
});

revealEls.forEach(el => observer.observe(el));

function triggerSkillBars() {
    document.querySelectorAll(".skill-bar").forEach(bar => {
        bar.style.width = bar.dataset.width;
    });
}

// =======================
// SCROLL SPY
// =======================
const sections = document.querySelectorAll("section");
window.addEventListener("scroll", () => {
    let current = "hero";
    sections.forEach(sec => {
        const top = sec.offsetTop - 160;
        const height = sec.offsetHeight;
        if (window.scrollY >= top && window.scrollY < top + height) {
            current = sec.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle("active", link.hash === `#${current}`);
    });
});

// =======================
// MODAL SYSTEM
// =======================
const modal = document.getElementById("portfolio-modal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalClient = document.getElementById("modal-client");
const modalRole = document.getElementById("modal-role");
const modalTools = document.getElementById("modal-tools");

function updateModalContent(id, lang = currentLang) {
    const langData = projectsData[lang] || projectsData.en;
    const data = langData[id];
    if (!data) return;

    if (modalImg) modalImg.src = data.img;
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalDesc) modalDesc.textContent = data.desc;
    if (modalClient) modalClient.textContent = data.client;
    if (modalRole) modalRole.textContent = data.role;
    if (modalTools) modalTools.textContent = data.tools;
}

function openModal(id) {
    updateModalContent(id, currentLang);
    if (modal) {
        modal.dataset.activeProjectId = id;
        modal.classList.add("active");
        document.body.style.overflow = "hidden";
    }
}

function closeModal() {
    if (modal) {
        modal.classList.remove("active");
        document.body.style.overflow = "";
    }
}

document.querySelectorAll(".portfolio-card").forEach(card => {
    card.addEventListener("click", (e) => {
        e.preventDefault();
        openModal(card.dataset.projectId);
    });
});

document.getElementById("modal-close")?.addEventListener("click", closeModal);
modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
});
window.addEventListener("keydown", e => {
    if (e.key === "Escape") closeModal();
});

// =======================
// CONTACT FORM & TOAST
// =======================
const contactForm = document.getElementById("contact-form");
contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name")?.value.trim();
    const email = document.getElementById("email")?.value.trim();
    const msg = document.getElementById("message")?.value.trim();

    const langObj = translations[currentLang] || translations.en;

    if (!name || !email || !msg) {
        showToast(langObj.toast_error, "error");
        return;
    }

    showToast(langObj.toast_success, "success");
    contactForm.reset();
});

function showToast(message, type) {
    const toast = document.createElement("div");
    toast.textContent = message;
    toast.style.position = "fixed";
    toast.style.bottom = "20px";
    toast.style.right = currentLang === "ar" ? "auto" : "20px";
    toast.style.left = currentLang === "ar" ? "20px" : "auto";
    toast.style.padding = "12px 24px";
    toast.style.background = type === "success" ? "rgba(16,185,129,0.9)" : "rgba(239,68,68,0.9)";
    toast.style.color = "#fff";
    toast.style.borderRadius = "30px";
    toast.style.boxShadow = "0 10px 30px rgba(0,0,0,0.2)";
    toast.style.zIndex = "9999";
    toast.style.fontFamily = "inherit";

    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
}

// =======================
// INIT ON LOAD
// =======================
window.addEventListener("DOMContentLoaded", () => {
    setTheme(currentTheme);
    setLanguage(currentLang);

    setTimeout(() => {
        document.querySelectorAll(".reveal-on-scroll").forEach(el => {
            if (el.getBoundingClientRect().top < window.innerHeight) {
                el.classList.add("revealed");
            }
        });
    }, 300);
});