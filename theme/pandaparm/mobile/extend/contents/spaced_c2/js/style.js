/*Content JS*/
$(document).ready(function () {
    // $('.display_tab').waypoint(function() {
    //     $('.display_tab').addClass('animated fadeInRight');
    // }, { offset: '100%' });

    $('.display_tab').find('a').click(function(){
        tab_area = $(this).data('tab-area');
        target = $(this).data('target');
        siblings = $('.display_tab').find('a');
        atag = $(this);

        $(tab_area).hide();
        $(target).fadeIn("fast");
        $(siblings).removeClass('active');
        $(atag).addClass('active');
    });
});
