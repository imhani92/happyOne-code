$(document).ready(function(){
    
    /*이용약관 클릭시 모달 및 css변경*/
    $('.chk_list3').click(function(){
        $('.terms_modal').addClass('on');
        $('.modal_black').addClass('on');
        
        if ($('.terms_modal').hasClass('on')) {
            $('html, body').css({
                overflow:"hidden"
            });
        } else {
            $('html, body').css({
                overflow:"auto"
            });
        }
    });
    
    /*모달 닫기 버튼 클릭시*/
    $('.btn_close, .btn_ok').click(function(){
        $('.terms_modal').removeClass('on');
        $('.modal_black').removeClass('on');
        
        if ($('.terms_modal').hasClass('on')) {
            $('html, body').css({
                overflow:"hidden"
            });
        } else {
            $('html, body').css({
                overflow:"auto"
            });
        }
    });
    
     
});