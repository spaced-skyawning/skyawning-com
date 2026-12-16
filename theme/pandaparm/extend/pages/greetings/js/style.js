/*Content JS*/
$(document).ready(function () {
    $('.gre_img>div').waypoint(function() {
        $('.gre_img>div').addClass('animated fadeInUp');
    }, { offset: '100%' });

    $('.gre_txt h3').waypoint(function() {
        $('.gre_txt h3').addClass('animated fadeInDown');
    }, { offset: '100%' });

    $('.gre_txt h2').waypoint(function() {
        $('.gre_txt h2').addClass('animated fadeInUp');
    }, { offset: '100%' });

    $('.gre_txt p').waypoint(function() {
        $('.gre_txt p').addClass('animated fadeInDown');
    }, { offset: '100%' });

    $('.gre_txt span').waypoint(function() {
        $('.gre_txt span').addClass('animated fadeInUp');
    }, { offset: '100%' });
});
