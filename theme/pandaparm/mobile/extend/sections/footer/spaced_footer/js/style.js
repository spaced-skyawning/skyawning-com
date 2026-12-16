/*Content JS*/
$(function() {
    $('#mail_popup').bind('click', function(e) {
        e.preventDefault();
        // Triggering bPopup when click event is fired
        $('#mail_bpopup_form').bPopup();
        //alert('준비중비니다.');
    });

    $("#top_btn").on("click", function() {
        $("html, body").animate({scrollTop:0}, '500');
        return false;
    });
});