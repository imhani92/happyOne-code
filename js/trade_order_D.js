$(document).ready(function(){
    
    /*셋팅아이콘 클릭시 모달창 열림*/
    $('.icon_setting').click(function(){
        $('.timer_modal').addClass('show');
        $('.timer_black').addClass('show');
        
        if ($('.timer_modal').hasClass('show')) {
            $('html, body').css({
                overflow:"hidden"
            });
        } else {
            $('html, body').css({
                overflow:"auto"
            });
        }
    });
    
    /*닫기버튼 클릭시 모달창 닫힘*/
    $('.timer_close').click(function(){
        $('.timer_modal').removeClass('show');
        $('.timer_black').removeClass('show');
        
        if ($('.timer_modal').hasClass('show')) {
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