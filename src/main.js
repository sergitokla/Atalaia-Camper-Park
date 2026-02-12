import { renderHeader } from './components/Header.js';
import { renderHero } from './components/Hero.js';
import { renderBooking } from './components/Booking.js';
import { renderServices } from './components/Services.js';
import { renderGallery } from './components/Gallery.js';
import { renderExplore } from './components/Explore.js';
import { renderRates } from './components/Rates.js';
import { renderExperiences } from './components/Experiences.js';
import { renderContact } from './components/Contact.js';
import { renderFooter } from './components/Footer.js';

document.addEventListener('DOMContentLoaded', () => {
    // Select Placeholders
    const app = document.getElementById('app');
    const themeToggle = document.getElementById('theme-toggle');

    // Insert Header before Main
    document.body.insertAdjacentHTML('afterbegin', renderHeader());

    // Render Page Content
    document.getElementById('inicio').innerHTML = renderHero();
    document.getElementById('booking-placeholder').innerHTML = renderBooking();
    document.getElementById('services-placeholder').innerHTML = renderServices();
    document.getElementById('gallery-placeholder').innerHTML = renderGallery();
    document.getElementById('explore-placeholder').innerHTML = renderExplore();
    document.getElementById('rates-placeholder').innerHTML = renderRates();
    document.getElementById('experiences-placeholder').innerHTML = renderExperiences();
    document.getElementById('contact-placeholder').innerHTML = renderContact();

    // Render Footer
    app.insertAdjacentHTML('afterend', renderFooter());

    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navLinksList = document.getElementById('nav-links');

    if (menuToggle && navLinksList) {
        menuToggle.addEventListener('click', () => {
            navLinksList.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.toggle('bi-list');
            icon.classList.toggle('bi-x');
        });

        // Close menu when clicking a link
        navLinksList.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinksList.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                icon.classList.add('bi-list');
                icon.classList.remove('bi-x');
            });
        });
    }


    // Smooth appearance and active link handling
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
                link.style.color = 'var(--primary)';
            } else {
                link.style.color = '';
            }
        });

        // Header Blur Effect on scroll
        const header = document.getElementById('main-header');
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Lightbox Implementation
    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <button class="lightbox-close" aria-label="Cerrar galería">&times;</button>
            <img src="" alt="Imagen ampliada" class="lightbox-img">
        </div>
    `;
    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector('.lightbox-img');
    const lightboxClose = lightbox.querySelector('.lightbox-close');
    const triggers = document.querySelectorAll('.lightbox-trigger');

    triggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            lightboxImg.src = trigger.src;
            lightbox.classList.add('active');
            document.body.classList.add('no-scroll');
        });
    });

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.classList.remove('no-scroll');
    };

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
});
