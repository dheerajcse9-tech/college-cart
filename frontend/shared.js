// =============================================
// shared.js — include in every page
// =============================================

const _isLocal = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";

const SERVER_BASE = _isLocal ? "http://127.0.0.1:5000" : window.location.origin;
const API_BASE    = `${SERVER_BASE}/api`;

const PLACEHOLDER = `${SERVER_BASE}/placeholder.svg`;

// ============ ENHANCED INTERACTIVE FEATURES ============

// Smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';

// Add ripple effect to all buttons
document.addEventListener('click', function(e) {
    const btn = e.target.closest('button');
    if (btn && !btn.classList.contains('dark-toggle') && !btn.classList.contains('hamburger') && !btn.classList.contains('notif-btn')) {
        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.5)';
        ripple.style.width = ripple.style.height = '10px';
        ripple.style.pointerEvents = 'none';
        
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        ripple.style.left = (x - 5) + 'px';
        ripple.style.top = (y - 5) + 'px';
        ripple.style.animation = 'rippleOut 0.6s ease-out';
        
        if (btn.style.position === 'static') btn.style.position = 'relative';
        btn.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    }
});

// Add ripple animation if not already present
if (!document.querySelector('#ripple-animation')) {
    const style = document.createElement('style');
    style.id = 'ripple-animation';
    style.textContent = `
        @keyframes rippleOut {
            to {
                width: 100px;
                height: 100px;
                opacity: 0;
                left: -45px;
                top: -45px;
            }
        }
    `;
    document.head.appendChild(style);
}

// Convert DB image path to full browser URL
function imgUrl(src) {
    if (!src) return PLACEHOLDER;
    if (src.startsWith("http://") || src.startsWith("https://")) return src;

    // Fix Windows backslashes
    let clean = src.replace(/\\/g, "/");

    // Strip leading slashes
    clean = clean.replace(/^\/+/, "");

    // Ensure path starts with uploads/
    if (!clean.startsWith("uploads/")) {
        clean = "uploads/" + clean.split("/").pop();
    }

    return `${SERVER_BASE}/${clean}`;
}

function getToken() { return localStorage.getItem("token"); }

function getUser() {
    try { return JSON.parse(localStorage.getItem("user")); }
    catch { return null; }
}

function isAdmin() {
    const u = getUser();
    return u && u.isAdmin === true;
}

function requireAuth() {
    if (!getToken()) window.location.href = "../login/login.html";
}

function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("darkMode");
    window.location.href = "../login/login.html";
}

async function apiFetch(url, options = {}) {
    const token = getToken();
    const headers = { ...(options.headers || {}) };
    if (token) headers["Authorization"] = `Bearer ${token}`;
    if (!(options.body instanceof FormData)) headers["Content-Type"] = "application/json";
    return fetch(url, { ...options, headers });
}

// ── Dark Mode ──────────────────────────────────────
function applyDarkMode(on) {
    document.documentElement.classList.toggle("dark", on);
    localStorage.setItem("darkMode", on ? "1" : "0");
}

function toggleDarkMode() {
    const isDark = document.documentElement.classList.contains("dark");
    applyDarkMode(!isDark);
}

// Apply on load
(function () {
    if (localStorage.getItem("darkMode") === "1") {
        document.documentElement.classList.add("dark");
    }
})();

// ============ INTERACTIVE ENHANCEMENTS ============

// Enhanced input field interactions
document.addEventListener('focusin', function(e) {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') {
        e.target.parentElement.classList.add('focused');
    }
});

document.addEventListener('focusout', function(e) {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') {
        e.target.parentElement.classList.remove('focused');
    }
});

// Page transition animation on link clicks
document.addEventListener('click', function(e) {
    const link = e.target.closest('a');
    if (link && !link.hasAttribute('download') && link.href && !link.href.includes('#')) {
        const href = link.getAttribute('href');
        if (href && !href.startsWith('http') && !href.includes('javascript:')) {
            e.preventDefault();
            document.body.style.opacity = '0.8';
            setTimeout(() => {
                window.location.href = href;
            }, 150);
        }
    }
});

// Fade in animation when page loads
window.addEventListener('load', function() {
    document.body.style.opacity = '1';
});

// Enhanced badge animation
function animateCounter(element, from, to, duration = 800) {
    let current = from;
    const increment = (to - from) / (duration / 16);
    const interval = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= to) || (increment < 0 && current <= to)) {
            element.textContent = to;
            clearInterval(interval);
        } else {
            element.textContent = Math.round(current);
        }
    }, 16);
}

// Smooth number animation for item counts
function updateItemCount(count) {
    const countEl = document.getElementById('itemCount');
    if (countEl) {
        const currentCount = parseInt(countEl.textContent) || 0;
        animateCounter(countEl, currentCount, count);
    }
}

// Add scale animation to product cards on load
function animateProductCards() {
    const cards = document.querySelectorAll('.product-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = (index * 0.05) + 's';
    });
}

// Enhanced form submission feedback
function enhanceFormSubmission(formId) {
    const form = document.getElementById(formId);
    if (form) {
        form.addEventListener('submit', function(e) {
            const submitBtn = form.querySelector('button[type="submit"], .submit-btn');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.style.opacity = '0.6';
                submitBtn.textContent = submitBtn.textContent.replace(/Submit|Register|Login|Add|Send/, function(match) {
                    return match + 'ing...';
                });
            }
        });
    }
}

// Scroll to top animation
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Add scroll to top button functionality
window.addEventListener('scroll', function() {
    const scrollBtn = document.querySelector('.scroll-to-top');
    if (scrollBtn) {
        if (window.pageYOffset > 300) {
            scrollBtn.style.display = 'flex';
        } else {
            scrollBtn.style.display = 'none';
        }
    }
});

// Tooltip functionality
function showTooltip(element, message, duration = 2000) {
    const tooltip = document.createElement('div');
    tooltip.textContent = message;
    tooltip.style.cssText = `
        position: fixed;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 10px 16px;
        border-radius: 8px;
        font-size: 13px;
        z-index: 10000;
        animation: slideUp 0.3s ease-out;
        box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
    `;
    
    const rect = element.getBoundingClientRect();
    tooltip.style.left = (rect.left + rect.width / 2 - 50) + 'px';
    tooltip.style.top = (rect.top - 40) + 'px';
    tooltip.style.transform = 'translateX(-50%)';
    
    document.body.appendChild(tooltip);
    
    setTimeout(() => {
        tooltip.style.animation = 'slideDown 0.3s ease-in';
        setTimeout(() => tooltip.remove(), 300);
    }, duration);
}