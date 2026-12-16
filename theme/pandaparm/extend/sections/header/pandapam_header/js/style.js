/*Content JS*/


$(document).ready(function () {
    $('.gnb > li').mouseenter(function(e) {
        $(this).find('.snb').stop().slideDown(200);
        $('#header #gnb-bg').height($('.gnb').height()).show();
    });
    $('.gnb > li').mouseleave(function(e) {
        $(this).find('.snb').stop().slideUp(200);
        $('#header #gnb-bg').height($('.gnb').height()).show();
    });
});
