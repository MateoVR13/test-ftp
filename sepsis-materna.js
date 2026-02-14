/* ═══════════════════════════════════════════════════════════════════════════
   SEPSIS MATERNA — JAVASCRIPT COMPARTIDO
   Fundación Valle del Lili · Moodle Course Scripts
   ═══════════════════════════════════════════════════════════════════════════
   
   INSTRUCCIONES:
   Sube este archivo a Moodle y cárgalo desde:
   Administración del sitio → Apariencia → HTML adicional → Antes de cerrar BODY:
   <script src="URL_DE_ESTE_ARCHIVO"></script>
   ═══════════════════════════════════════════════════════════════════════════ */

(function () {
    'use strict';

    // ── Scroll Reveal (Intersection Observer) ──────────────────────────
    // Adds 'vdl-visible' class to elements with 'vdl-reveal' when they
    // enter the viewport. Use data-delay="1" through "5" for stagger.
    function initScrollReveal() {
        var reveals = document.querySelectorAll('.vdl-reveal');
        if (!reveals.length) return;

        if ('IntersectionObserver' in window) {
            var observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('vdl-visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

            reveals.forEach(function (el) {
                observer.observe(el);
            });
        } else {
            // Fallback: just show everything immediately
            reveals.forEach(function (el) {
                el.classList.add('vdl-visible');
            });
        }
    }

    // ── Image Lazy Loading ─────────────────────────────────────────────
    // Adds native lazy loading to all images inside .vdl-module
    function initLazyImages() {
        var imgs = document.querySelectorAll('.vdl-module img, .vdl-app img');
        imgs.forEach(function (img) {
            if (!img.hasAttribute('loading')) {
                img.setAttribute('loading', 'lazy');
            }
        });
    }

    // ── Smooth Scroll for anchor links ─────────────────────────────────
    function initSmoothScroll() {
        document.addEventListener('click', function (e) {
            var link = e.target.closest('a[href^="#"]');
            if (!link) return;
            var target = document.querySelector(link.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    }

    // ── Accordion auto-scroll ──────────────────────────────────────────
    function initAccordionScroll() {
        document.querySelectorAll('.vdl-acc-group details').forEach(function (det) {
            det.addEventListener('toggle', function () {
                if (det.open) {
                    setTimeout(function () {
                        det.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    }, 150);
                }
            });
        });
    }

    // ── Init all on DOM Ready ──────────────────────────────────────────
    function init() {
        initScrollReveal();
        initLazyImages();
        initSmoothScroll();
        initAccordionScroll();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
