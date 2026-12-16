/*Content JS*/
$(function() {
    $('#open-button').click(function(e) {
        e.preventDefault();
        var $btn = $(this);
        if($btn.hasClass('on')) {
            $('body').removeClass('right-side-on');
            $btn.removeClass('on');
            $btn.addClass('off');
        } else {
            $('body').addClass('right-side-on');
            $btn.removeClass('off');
            $btn.addClass('on');
        }
        return false;
    });

    $('.menu-list > li > a').click(function(e) {
        e.preventDefault();
        var $this = $(this);
        $('.menu-list > li > a').each(function(index, element) {
            if($this[0] == $(this)[0]) {
                if(!$(this).parent().hasClass('on')) {
                    $(this).parent().addClass('on');
                    $(this).next().stop().slideDown(300);
                }
                else {
                    $(this).parent().removeClass('on');
                    $(this).next().stop().slideUp(300);

                }
            }
            else {
                if($(this).parent().hasClass('on')) {
                    $(this).parent().removeClass('on');
                    $(this).next().stop().slideUp(300);
                }
            }
        });
    });
});
