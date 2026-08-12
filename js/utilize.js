$(document).ready(function(){
    
    /*충전버튼 클릭시*/
    $('.btn_charge').click(function(){
        $('.charge_modal').addClass('show');
        $('.charge_black').addClass('show');
        
        if ($('.charge_modal').hasClass('show')) {
            $('html, body').css({
                overflow:"hidden"
            });
        } else {
            $('html, body').css({
                overflow:"auto"
            });
        }
    });
    
    $('.charge_close').click(function(){
        $('.charge_modal').removeClass('show');
        $('.charge_black').removeClass('show');
        
        if ($('.charge_modal').hasClass('show')) {
            $('html, body').css({
                overflow:"hidden"
            });
        } else {
            $('html, body').css({
                overflow:"auto"
            });
        }
    });
    
    /*구매내역-[전체,달력] 클릭시*/
    $('.all_date').click(function(){
        $('.period_wrap').addClass('show');
        $('.charge_black').addClass('show');
        
        if ($('.period_wrap').hasClass('show')) {
            $('html, body').css({
                overflow:"hidden"
            });
        } else {
            $('html, body').css({
                overflow:"auto"
            });
        }
    });
    
    $('.period_close').click(function(){
        $('.period_wrap').removeClass('show');
        $('.charge_black').removeClass('show');
        
        if ($('.period_wrap').hasClass('show')) {
            $('html, body').css({
                overflow:"hidden"
            });
        } else {
            $('html, body').css({
                overflow:"auto"
            });
        }
    });
    
    /*조회기간에서 모달에서 1개월 3개월 6개월 클릭시 css변경*/
    $('.month').click(function(){
        $('.month').removeClass('on');
        $(this).addClass('on');
    });
});