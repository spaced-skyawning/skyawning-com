/*Content JS*/
var es_step = "Expo.ease";
$(function() {
    // 로케이션 바 하위뎁스 관련
    var loca_v = false;
    $(".loca-area ul li button").on("click", function(){
        var $this = $(this);
        var $li = $this.parent("li");
        var nd_height = $this.siblings("div").find("ul").height();

        if ( loca_v == false ){
            $this.addClass("active");
            TweenMax.to( $this.siblings("div"), 0.3, {height: nd_height, ease: es_step});
            loca_v = true;
        } else {
            $this.removeClass("active");
            TweenMax.to( $this.siblings("div"), 0.3, {height: 0, ease: es_step});
            loca_v = false;
        }
        $li.mouseleave(function(){
            $li.find("button").removeClass("active");
            TweenMax.to( $li.find(".next-depth"), 0.3, {height: 0, ease: es_step});
            loca_v = false;
        });

        $this.blur();
    });

    var share = false;
    $(".share-btn").on("click", function(){
        if (share == false){
            $(this).addClass("active");
            shareOpen();
            share = true;
        } else{
            $(this).removeClass("active");
            shareClose();
            share = false;
        }
        $(this).blur();
    })

    function dimmed(dimmedName, num, display) {
        TweenMax.to($(dimmedName), 0.3, {opacity: num, display: display, ease: es_step});
    }
    function shareOpen(){
        TweenMax.to($(".hide-area"), .3, {left:0, ease: es_step});
    }
    function shareClose(){
        TweenMax.to($(".hide-area"), .3, {left:200, ease: es_step});
    }

});

/*$(function(){
    var menupos = $(".category-wrap").offset().top;
    $(window).scroll(function(){
        if($(window).scrollTop() >= menupos) {
            $(".category-wrap").css("position","relative");
            $(".category-wrap").css("top","0");

        }
        else {
            $(".category-wrap").css("position","relative");
        }
    });
});*/
