// 페이지이동
// @이동 유알엘
// 2016-MJ
function href(url) {
    if (url === "") {
        alert('URL이 전달되지 않았습니다.');
        return;
    }
    location.href = url;
}


/* ------------------------------------------------------------- [ + -  동적인풋 - Start ] ------------------------------------------------------------- */
// 특정 클래스영역을 복제
//
// parameter
// @ 복제될영역class네임,
// @ 인덱스넘버가 저장되는class네임
// @ 현재영역의 인덱스넘버값
// 2015-MJ
// 2016-MJ  @max_clone_count 추가하여 최대 생성갯수 제한 가능하게 수정
// ex: add_dynamic_area('oem_numbers', 'tr_index', $(this).parent().parent().find('.tr_index').val(), 150);
function add_dynamic_area(clone_area, dynamic_index, inx, max_clone_count) {
    if (max_clone_count) {
        var this_clone_count = $("." + clone_area).length;
        if (this_clone_count >= max_clone_count) {
            alert("최대 " + max_clone_count + "개 까지 추가 가능합니다.");
            return false;
        }
    }

    let dynamic_tag = $("." + clone_area).eq(inx).clone();

    $("." + clone_area).eq(inx).before(function () {
        $(this).after(dynamic_tag);
        // 추가된 열의 인풋 초기화
        dynamic_tag.find("input").attr("value", "");
    });

    // 추가된 열로 인해 인덱스 번호를 모두 다시 생성해 대입한다.
    $("." + dynamic_index).each(function (i) {
        var this_attr_index = i;
        $(this).attr("value", this_attr_index);
    });
}

// 특정 클래스영역을 삭제
//
// parameter
// @ 복제될영역class네임,
// @ 인덱스넘버가 저장되는class네임
// @ 현재영역의 인덱스넘버값
// 2015-MJ
// ex: remove_dynamic_area('oem_numbers', 'tr_index', $(this).parent().parent().find('.tr_index').val());
function remove_dynamic_area(clone_area, dynamic_index, inx) {
    // 동적 엘리먼트 요소가 1개만 남았을경우 제거되지 않게 함
    if ($("." + clone_area).length < 2) {
        return false;
    }

    $("." + clone_area).eq(inx).remove();
    $("." + dynamic_index).each(function (i) {
        var this_attr_index = i;
        $(this).attr("value", this_attr_index);
    });
}

// 기준일자로 부터 경과일수 후의 일자를 반환
// @기준일자
// @경과일수
//
// 예1) 15일 뒤에 일자를 구하려면
// get_add_day('2016-06-22', 15)
// 예2) 3년뒤 일자에 하루를 뺀 일자를 구하려면
// get_add_day('2016-06-22', (365 * 3)-1)
//
// 2016-MJ
function get_add_day(sdate, day) {
    let new_month, new_day, new_year;
    let ndate = new Date(sdate);
    let v = new Date(Date.parse(ndate) + day * 1000 * 60 * 60 * 24);
    let result = '';

    /*
    var v = new Date(Date.parse(ndate) + 1000 * 60 * 60); // 1시간후
    var v = new Date(Date.parse(ndate) + 1000 * 60); // 1분후
    var v = new Date(Date.parse(ndate) + 1000); // 1초후
    */
    new_year = v.getFullYear();

    // 두자리수로 반환하기 위한 변환조건
    if (v.getMonth() < 9) {
        new_month = '0' + (v.getMonth() + 1);
    } else {
        new_month = v.getMonth() + 1;
    }
    if (v.getDate() < 9) {
        new_day = '0' + v.getDate();
    } else {
        new_day = v.getDate();
    }
    result = new_year + '-' + new_month + '-' + new_day;

    return result;
}

// 클립보드로 내용 복사 하기 /윈도/크롬 겸용
// @ 복사할 내용
// 2016-MJ
function copy_clipboard(val) {
    let c_data = val;

    let IE = (document.all) ? true : false;
    if (IE) {
        window.clipboardData.setData("Text", c_data);
        alert("복사되었습니다.");
        return false;
    } else {
        temp = prompt("Ctrl+C를 누르면 복사됩니다.", c_data);
    }
}

// div 자동 스크롤 애니메이션 시키기
// @ 스크롤 시킬 아이디 또는 엘리먼트명  ex) #test1 또는 html
// @ 보정값 ex) -110   // 보정값이 필요 없다면 0을 반드시 입력
// 2016-MJ
function move_scroll_y(id, fix_value) {
    move_y = $(id).offset().top;
    move_y += fix_value;
    $('html, body').stop().animate({ scrollTop: move_y })
}

function add_bookmark(url_, title_) {
    let url = url_;
    let title = title_;
    let browser=navigator.userAgent.toLowerCase();

    if( window.external) {
        // IE
        if (browser.indexOf('chrome')==-1){
            window.external.AddFavorite( url, title);
        } else {
            // chrome
            alert('CTRL+D 또는 Command+D를 눌러 즐겨찾기에 추가해주세요.');
        }
    }
    // Opera - automatically adds to sidebar if rel=sidebar in the tag
    else if(window.opera && window.print) {
        return true;
    }
    // Konqueror
    else if (browser.indexOf('konqueror')!=-1) {
        alert('CTRL+B를 눌러 즐겨찾기에 추가해주세요.');
    }
    // safari
    else if (browser.indexOf('webkit')!=-1){
        alert('CTRL+B 또는 Command+B를 눌러 즐겨찾기에 추가해주세요.');
    } else {
        alert('사용하고 계시는 브라우저에서는 이 버튼으로 즐겨찾기를 추가할 수 없습니다. 수동으로 링크를 추가해주세요.')
    }
}

// 이메일 정규식 체크
function checkEmail(val) {
    let regExp = /[0-9a-zA-Z][_0-9a-zA-Z-]*@[_0-9a-zA-Z-]+(\.[_0-9a-zA-Z-]+){1,2}$/;
    if(val.length == 0){
        return false;
    }
    if (!val.match(regExp)){
        return false;
    }
    return true;
}

// 일반전화번호 정규식 체크
function checkTellNumber(val) {
    let regExp = /^\d{2,3}-\d{3,4}-\d{4}$/;
    if(val.length <= 0){
        return false;
    }
    if (!val.match(regExp)){
        return false;
    }

    return true;
}

// 핸드폰번호 정규식 체크
function checkPhonNumber(val) {
    let regExp = /^\d{3}-\d{3,4}-\d{4}$/;
    if(val.length <= 0){
        return false;
    }
    if (!val.match(regExp)){
        return false;
    }

    return true;
}

// 휴대폰 번호를 포맷팅하는 함수
// 20240216 DWEBS
// 사용 예: input 에 onkeyup 이벤트 처리
// ex) <input type="text" name="wr_phone" value="" id="wr_phone" onKeyUp="formatPhoneNumber(this);" required placeholder="연락처" maxLength="20">
function formatPhoneNumber(input) {
    // 휴대폰 번호 입력란을 찾습니다.
    const phoneInput = input.value;

    // 입력된 값에서 공백을 제거합니다.
    const cleaned = phoneInput.replace(/\s/g, '');

    // 입력된 값이 숫자인지 확인합니다.
    const onlyNums = cleaned.replace(/\D/g, '');

    // 포맷팅된 휴대폰 번호를 생성합니다.
    let formattedNumber = '';
    if (onlyNums.length < 4) {
        formattedNumber = onlyNums;
    } else if (onlyNums.length < 7) {
        formattedNumber = onlyNums.substring(0, 3) + '-' + onlyNums.substring(3);
    } else if (onlyNums.length < 11) {
        formattedNumber = onlyNums.substring(0, 3) + '-' + onlyNums.substring(3, 6) + '-' + onlyNums.substring(6);
    } else {
        formattedNumber = onlyNums.substring(0, 3) + '-' + onlyNums.substring(3, 7) + '-' + onlyNums.substring(7, 11);
    }

    console.log(formattedNumber);

    // 포맷팅된 번호를 입력란에 반영합니다.
    input.value = formattedNumber;
}

// 알파벳숫자 입력 확인
function checkAlnum(val){
    let regExp = /^[a-zA-Z0-9]{4,12}$/;
    if(val.length == 0){
        return false;
    }
    if (!val.match(regExp)){
        return false;
    }
    return true;
}

// 주민번호 체크
/**
 *
 * @param jm1_selector
 * @param jm2_selector
 * @returns {boolean}
 */
function jm_validate(jm1_selector, jm2_selector) {
    let num1 = jm1_selector;
    let num2 = jm2_selector;
    let tempSum=0;

    let arrNum1 = [6]; // 주민번호 앞자리숫자 6개를 담을 배열
    let arrNum2 = [7]; // 주민번호 뒷자리숫자 7개를 담을 배열

    // 주민번호 앞자리를 배열에 순서대로 담는다.
    for (let i=0; i<num1.value.length; i++) {
        arrNum1[i] = num1.value.charAt(i);
    }
    // 주민번호 뒷자리를 배열에 순서대로 담는다.
    for (let i=0; i<num2.value.length; i++) {
        arrNum2[i] = num2.value.charAt(i);
    }

    // 주민번호 검사방법을 적용하여 앞 번호를 모두 계산하여 더함
    for (let i=0; i<num1.value.length; i++) {
        tempSum += arrNum1[i] * (2+i);
    }
    // 같은방식으로 앞 번호 계산한것의 합에 뒷번호 계산한것을 모두 더함
    for (let i=0; i<num2.value.length-1; i++) {
        if(i>=2) {
            tempSum += arrNum2[i] * i;
        }
        else {
            tempSum += arrNum2[i] * (8+i);
        }
    }
    if((11-(tempSum%11))%10!=arrNum2[6]) {
        return false;
    }

    return true;
}

/***
 * 특정 클래스명으로 지정한 체크박스의 체크 카운트 반환
 * 인자로 input 체크박스의 클래스명을 전달해야함.
 *
 * @param classname
 * @returns {jQuery|number}
 */
function get_checkbox_checked_count( classname ) {
    if (classname != "") {
        var check_count = $('input:checkbox[class='+classname+']:checked').length;
    } else {
        var check_count = 0;
    }

    return check_count;
}

// 체크박스 전체 선택
function all_check(targetSelector){
    $(targetSelector).click();
}

// 체크박스 전체선택
function checkbox_all_check(thisChecked, targetSelector) {
    if (thisChecked === true) {
        $(targetSelector).each(function () {
            $(targetSelector).prop("checked", true);		// 체크
        });
    } else {
        $(targetSelector).each(function () {
            $(targetSelector).prop("checked", false);		// 체크가 되어있다면 해제
        });
    }
}

function set_checkbox_null_value(selector) {
    // 체크박스 체크 안된것들을 객체로 저장
    let arr = $(selector).find("input:checkbox:not(:checked)");

    // 모두 체크 시키고 "null" 값으로 저장.
    $.each(arr, function(index, item){
        $(item).css('opacity', 0);
        $(item).prop('checked',true);
        $(item).attr('value','null');
    });
}


/***
 * 특정엘리먼트에 속한 1차 하위 엘리먼트들에 대하여 루프를 돌며 active 클래스를 선언과 해제 반복
 * MJ
 * @param selector
 * @param secound
 * @param timerNum
 */
function loop_active(selector, secound, timerNum = 1)
{
    let max = $(selector).children().length;
    let i = 0;
    let old = 0;
    let time = secound * 1000;

    (function run() {
        $(selector).children().eq(old).removeClass('active');
        $(selector).children().eq(i).addClass('active');

        i = i+1;
        old = i - 1;
        if (i >= max) {
            i = 0;
            clearTimeout(window['timer'+timerNum]);
        }

        window['timer'+timerNum] = setTimeout(run, time);
    }());
}

/***
 * 이메일 정규식 체크
 * @param strValue
 * @returns {boolean}
 */
function emailcheck(strValue)
{
    var regExp = /[0-9a-zA-Z][_0-9a-zA-Z-]*@[_0-9a-zA-Z-]+(\.[_0-9a-zA-Z-]+){1,2}$/;

    if(strValue.length === 0){
        return false;
    }

    if(!strValue.match(regExp)){
        return false;
    }
    return true;
}

//20220421 MJ
function getBrowserSize() {
    var size = {
        width: window.innerWidth || document.body.clientWidth,
        height: window.innerHeight || document.body.clientHeight
    };

    console.log("실시간 해상도(픽셀) 가로: "+size.width+" X 세로: "+size.height);
}

//20220521 MJ
function getScaleSize() {
    let windowScale = (1/window.devicePixelRatio);
    console.log(windowScale);

    if (windowScale === 1) {
        console.log('윈도우 텍스트 배율이 현재 100% 로 권장 설정입니다.');
    }

    if (windowScale < 1) {
        console.log('윈도우 텍스트 배율이 현재 100% 이상으로 사이트가 확대되어 보일수 있습니다.');
    }

    if (windowScale > 1) {
        console.log('윈도우 텍스트 배율이 현재 100% 이하로 사이트가 축소되어 보일수 있습니다.');
    }
}

//20220421 MJ
function transBrowserScale() {
    let windowScale = (1/window.devicePixelRatio);
    console.log(windowScale);

    if (windowScale < 1) {
        console.log('윈도우 텍스트 배율이 현재 100% 이상입니다.');
        document.body.style.zoom =windowScale; // Chrome, Edge
        // document.body.style.MozTransform = "scale("+windowScale+")"; // Firefox
        // document.body.style.webkitTransform  = "scale("+windowScale+")"; // Chrome, Opera, Safari
        // document.body.style.msTransform  = "scale("+windowScale+")"; // IE 9
        // document.body.style.transform = "scale("+windowScale+")"; // General
        document.body.style.MozTransformOrigin = "0 0";
        console.log('스케일을 '+windowScale+'로 조정합니다.');
    }
}

// 네이버 스마트에디터 쿼퉈 인용구 출력 안되는 버그 해결용 mj
function show_smarteditor_quote2(){
    let se2_quote2 = [];
    se2_quote2 = $("#bo_v_con").find(".se2_quote2");

    for (var i = 0; i < se2_quote2.length; i++) {
        var this_target = se2_quote2[i];
        $(this_target).removeAttr("style");
        // $(this_blockquotes).addClass('se2_quote2');
        $(this_target).attr('style', 'margin:0 0 30px 13px;padding:0 8px 0 16px;background:url("/plugin/editor/smarteditor2/img/bg_quote2.gif") 0 3px no-repeat;');
    }
}


// ============================================================================
// CSP 호환 공통 인라인 이벤트 위임 핸들러 (DWEBS)
// 영카트 표준 스킨의 inline on* 속성을 클래스/data 속성으로 대체하기 위한 위임 핸들러
// 모든 테마에서 자동 사용 가능 (head.sub.php 가 dwebs/lib/function.js 를 로드)
// ============================================================================
jQuery(function($){

    // 창닫기: <button onclick="window.close();">  →  class="js-close-window"
    $(document).on('click', '.js-close-window', function(e){
        e.preventDefault();
        window.close();
    });

    // 삭제 확인: <a onclick="del(this.href); return false;">  →  class="js-confirm-del"
    $(document).on('click', '.js-confirm-del', function(e){
        e.preventDefault();
        if (typeof del === 'function') del(this.href);
    });

    // 부모창 이동: <a onclick="opener.document.location.href='URL'; return false;">  →  class="js-opener-redirect"
    $(document).on('click', '.js-opener-redirect', function(e){
        e.preventDefault();
        try {
            if (window.opener && !window.opener.closed) {
                window.opener.document.location.href = this.href;
            }
        } catch(err) {}
    });

    // 우편번호 검색: <button onclick="win_zip(form, zip, addr1, addr2, addr3, jibeon)">  →  class="js-win-zip" + data-*
    $(document).on('click', '.js-win-zip', function(e){
        e.preventDefault();
        if (typeof win_zip !== 'function') return;
        var d = $(this).data();
        win_zip(d.form, d.zip, d.addr1, d.addr2, d.addr3, d.jibeon);
    });

    // 글자수 체크: <textarea onkeyup="check_byte('id', 'target')">  →  class="js-check-byte" + data-count-target
    $(document).on('keyup', '.js-check-byte', function(){
        if (typeof check_byte !== 'function') return;
        check_byte(this.id, $(this).data('count-target'));
    });

    // 언어 변경 select: <select onchange="href('/language.php?lang_code='+this.value)">  →  class="js-lang-change" + data-lang-url
    $(document).on('change', '.js-lang-change', function(){
        var url = $(this).data('lang-url');
        if (!url) return;
        var sep = url.indexOf('?') > -1 ? '&' : '?';
        location.href = url + sep + 'lang_code=' + encodeURIComponent(this.value);
    });

    // 폼 제출 검증 위임: <form data-validate-fn="fwrite_submit">  →  검증 함수가 false 반환 시 제출 차단
    $(document).on('submit', 'form[data-validate-fn]', function(e){
        var fn = window[$(this).data('validate-fn')];
        if (typeof fn === 'function' && fn(this) === false) {
            e.preventDefault();
        }
    });

    // 뒤로가기: <a href="javascript:history.back();">  →  class="js-history-back"
    $(document).on('click', '.js-history-back', function(e){
        e.preventDefault();
        history.back();
    });
});