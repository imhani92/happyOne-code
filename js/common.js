$(document).ready(function(){
    
    /*메인메뉴 클릭시*/
    $('.btn_menu').click(function(){
        $('.main_menu').addClass('show');
        
        if ($('.main_menu').hasClass('show')) {
            $('html, body').css({
                overflow:"hidden"
            });
        } else {
            $('html, body').css({
                overflow:"auto"
            });
        }
    });
    
    $('.btn_close').click(function(){
        $('.main_menu').removeClass('show');
        
        if ($('.main_menu').hasClass('show')) {
            $('html, body').css({
                overflow:"hidden"
            });
        } else {
            $('html, body').css({
                overflow:"auto"
            });
        }
    });
    
    /*알람 아이콘 클릭시*/
    $('.btn_alarm').click(function(){
        $('.alarm_modal').addClass('show');
        $('.alarm_black').addClass('show');
        
        if ($('.alarm_modal').hasClass('show')) {
            $('html, body').css({
                overflow:"hidden"
            });
        } else {
            $('html, body').css({
                overflow:"auto"
            });
        }
    });
    
    $('.alarm_close').click(function(){
        $('.alarm_modal').removeClass('show');
        $('.alarm_black').removeClass('show');
        
        if ($('.alarm_modal').hasClass('show')) {
            $('html, body').css({
                overflow:"hidden"
            });
        } else {
            $('html, body').css({
                overflow:"auto"
            });
        }
    });
    
    /*'.loading_wrap'가 show를 갖고있을때*/
    if ($('.loading_wrap').hasClass('show')) {
        $('html, body').css({
            overflow:"hidden"
        });
        
        $('.alarm_black').addClass('show');
    } else {
        $('html, body').css({
            overflow:"auto"
        });
        
        $('.alarm_black').removeClass('show');
    }
    
});