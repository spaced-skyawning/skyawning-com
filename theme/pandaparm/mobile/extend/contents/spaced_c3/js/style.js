/*Content JS*/
$(document).ready(function() {
    $('.c3-carousel').owlCarousel({
        items: 1, //보여줄 이미지 갯수
        nav: true,
        loop: true,
        autoplay: true,
        autoplayTimeout: 3000,
        margin: 25,
        navText: ["PREV", "NEXT"]
    })
});
