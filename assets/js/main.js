

// sc-stock 주식 슬라이드
const graphSlide = new Swiper('.graph-slide', {
    loop: true,
    slidesPerView: 1,
    autoplay: {
        delay: 5000,
        disableOnInteraction: true,
    },
    allowTouchMove: false,
});


// btn-top 클릭시에 화면 상단으로 이동
$('.btn-top').on('click', function (e) {
    e.preventDefault();
    $(window).scrollTop(0);
});