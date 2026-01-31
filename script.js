const swiper = new Swiper('.swiper-container', {
    loop: true,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    navigation:{
        nextEl: '.swiper-button-next',
        prevEl: 'swiper-button-prev'
    },
    pagination:{
        el: '.swiper-pagination',
        clickable: true,
    },
    effect: 'coverflow',
    coverflowEffect: {
        rotate: 50,
        scretch: 0,
        depth: 100,
        modifier: 1,
        slideShadows: true,
    },
});