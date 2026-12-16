
/*Content JS*/
$(document).ready(function() {
    // $('.main-carousel').owlCarousel({
    //     items: 1, //보여줄 이미지 갯수
    //     nav: false,
    //     loop: false,
    //     autoplay: false,
    //     autoplayTimeout: 5000,
    //     navText: ["", ""]
    // });

    // jarallax(document.querySelectorAll('.jarallax'), {
    //     // speed: 0.2, // Parallax effect speed. Provide numbers from -1.0 to 2.0.
    //     // imgSrc:'', // Image url. By default used image from background.
    //     videoSrc: 'https://youtu.be/pQIM6HnGdDo'
    //     // videoSrc: 'https://youtu.be/4rQVL24SRLk'
    // });


    jarallax(document.querySelectorAll('.jarallax'), {
        // speed: 0.2, // Parallax effect speed. Provide numbers from -1.0 to 2.0.
        imgSrc:'/theme/pandaparm/extend/sections/main_visual/pandapam_visual/img/main_banner_img02.jpg', // Image url. By default used image from background.
        // videoStartTime: 0,
        // videoEndTime: 0,
        videoVolume: 99,
        videoLoop: true,
        // videoPlayOnlyVisible: true,
        // videoLazyLoading: true,
        // videoSrc: 'https://www.youtube.com/watch?v=pQIM6HnGdDo?vq=hd720'
        videoSrc: '//youtu.be/pQIM6HnGdDo?vq=hd720'
    });


    // $('.main_typo').waypoint(function() {
    //     $('.main_typo h1').addClass('animated fadeInUp');
    //     $('.main_typo p').addClass('animated fadeInDown');
    //     $('.main_typo a').addClass('animated fadeInRight');
    // }, { offset: '100%' });
});
