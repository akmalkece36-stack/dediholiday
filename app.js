// --- Fungsi Pindah Slide Manual ---
function moveSlide(n, sliderId) {
    const slider = document.getElementById(sliderId);
    const slides = slider.querySelector(".slides");
    const totalSlides = slides.children.length;

    let index = parseInt(slider.dataset.index || 0);
    index += n;

    // Looping
    if (index >= totalSlides) index = 0;
    if (index < 0) index = totalSlides - 1;

    slider.dataset.index = index;

    slides.style.transform = `translateX(-${index * 100}%)`;
}


// --- Fungsi Auto Slide ---
function autoSlide(sliderId) {
    const slider = document.getElementById(sliderId);
    const slides = slider.querySelector(".slides");
    const totalSlides = slides.children.length;

    let index = 0;

    setInterval(() => {
        index = (index + 1) % totalSlides;
        slider.dataset.index = index;

        slides.style.transform = `translateX(-${index * 100}%)`;
    }, 3000); // 3000ms = 3 detik
}


// --- Jalankan otomatis untuk semua slider ---
document.addEventListener("DOMContentLoaded", () => {
    autoSlide("slider1");
    autoSlide("slider2");
});