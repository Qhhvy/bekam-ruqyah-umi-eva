document.addEventListener('DOMContentLoaded', function () {
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');

    if (hamburger) {
        hamburger.addEventListener('click', function () {
            mobileMenu.classList.toggle('active');
            const icon = hamburger.querySelector('i');
            if (mobileMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close mobile menu when clicking a link
    const mobileLinks = document.querySelectorAll('.mobile-menu a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            const icon = hamburger.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // FAQ Accordion
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;

            // Toggle current
            question.classList.toggle('active');

            if (question.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + "px";
                answer.classList.add('active');
            } else {
                answer.style.maxHeight = null;
                answer.classList.remove('active');
            }

            // Close others (optional, but good for cleaner UX)
            faqQuestions.forEach(otherQuestion => {
                if (otherQuestion !== question && otherQuestion.classList.contains('active')) {
                    otherQuestion.classList.remove('active');
                    otherQuestion.nextElementSibling.style.maxHeight = null;
                    otherQuestion.nextElementSibling.classList.remove('active');
                }
            });
        });
    });

    // Sticky Button Animation (optional bounce or attention grab)
    const stickyBtn = document.querySelector('.sticky-wa');

    // Example: Show button only after scrolling down 100px (optional, currently it's always visible as per requests usually prefer)
    // window.addEventListener('scroll', () => {
    //     if (window.scrollY > 100) {
    //         stickyBtn.style.opacity = '1';
    //         stickyBtn.style.pointerEvents = 'auto';
    //     } else {
    //         stickyBtn.style.opacity = '0';
    //         stickyBtn.style.pointerEvents = 'none';
    //     }
    // });
});

// Ambil elemen modal
const modal = document.getElementById("galleryModal");
const modalImg = document.getElementById("imgFull");
const captionText = document.getElementById("caption-modal");
const images = document.querySelectorAll(".gallery-item");

// Loop semua gambar agar bisa diklik
images.forEach(img => {
    img.onclick = function () {
        modal.style.display = "block";
        modalImg.src = this.src;
        captionText.innerHTML = this.alt;
    }
});

// Klik tombol X untuk tutup
const span = document.getElementsByClassName("close-modal")[0];
span.onclick = function () {
    modal.style.display = "none";
}

// Klik di mana saja di area hitam untuk tutup
window.onclick = function (event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}