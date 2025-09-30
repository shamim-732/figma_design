import Swiper from 'swiper/bundle';
import 'swiper/css/bundle';



 var swiper = new Swiper(".mySwiper", {
    slidesPerView: 1,
    spaceBetween: 20,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    breakpoints: {
      640: { slidesPerView: 2 },   
      1024: { slidesPerView: 3 },  
    },
  });