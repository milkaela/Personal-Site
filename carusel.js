document.addEventListener('DOMContentLoaded', () => {
    const carouselImages = document.querySelector('.carousel-images');
    const prevButton = document.querySelector('.carousel-button.prev');
    const nextButton = document.querySelector('.carousel-button.next');
    const images = document.querySelectorAll('.carousel-images img');

    let currentIndex = 0;
    function updateCarousel() {
        const offset = -currentIndex * images[0].clientWidth;
        carouselImages.style.transform = `translateX(${offset}px)`;
    }
    nextButton.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % images.length; // Rotire la următoarea imagine
        updateCarousel();
    });

    prevButton.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + images.length) % images.length; // Rotire la imaginea anterioară
        updateCarousel();
    });

    window.addEventListener('resize', updateCarousel);
});
