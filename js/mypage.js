$(document).ready(function(){
    
    /*API Key 등록 버튼 클릭시*/
    $('.btn_api').click(function(){
        $('.api_regi').addClass('show');
        $('.alarm_black').addClass('show');
        
        if ($('.api_regi').hasClass('show')) {
            $('html, body').css({
                overflow:"hidden"
            });
        } else {
            $('html, body').css({
                overflow:"auto"
            });
        }
    });
    
    $('.api_close').click(function(){
        $('.api_regi').removeClass('show');
        $('.alarm_black').removeClass('show');
        
        if ($('.api_regi').hasClass('show')) {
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