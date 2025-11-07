import Swiper from 'swiper';
import { Navigation, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

document.querySelectorAll('.swiper').forEach(swiperEl => {
    const section = swiperEl.closest('.slider-section');
    const nextBtn = section?.querySelector('.slider-btn--next');
    const prevBtn = section?.querySelector('.slider-btn--prev');

    const slidesPerView = swiperEl.dataset.slidesPerView || 'auto';

    const swiper = new Swiper(swiperEl, {
        modules: [Navigation, A11y],
        slidesPerView: slidesPerView,
        spaceBetween: 15,
        grabCursor: true,
        navigation: {
            nextEl: nextBtn,
            prevEl: prevBtn,
        },
        breakpoints: {
            0: { spaceBetween: 12 },
            768: { spaceBetween: 15 },
            1200: { spaceBetween: 15 },
        },
    });
});
