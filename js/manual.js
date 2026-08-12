$(document).ready(function(){
    /*상단에 키워드 클릭시 css변경*/
    $('.keyword').click(function(){
        $('.keyword').removeClass('select');
        $(this).addClass('select');
    });
    
    /*검색아이콘 클릭시 모달*/
    $('.search').click(function(){
        $('.manual_modal, .search_black').addClass('show');
        
        if ($('.manual_modal, .search_black').hasClass('show')) {
            $('html, body').css({
                overflow:"hidden"
            });
        } else {
            $('html, body').css({
                overflow:"auto"
            });
        }
    });
    
    /*모달 닫기버튼 클릭시*/
    $('.manual_close').click(function(){
        $('.manual_modal, .search_black').removeClass('show');
        
        if ($('.manual_modal, .search_black').hasClass('show')) {
            $('html, body').css({
                overflow:"hidden"
            });
        } else {
            $('html, body').css({
                overflow:"auto"
            });
        }
    });
    
    /* -추가- 탭*/
    $('.api').click(function(){
        var HAS = $(this).hasClass('select');
        if (HAS) {
            $('.manual').css({display:"none"});
            $('.manual1').css({display:"block"});
        }
    });
    $('.way').click(function(){
        var HAS = $(this).hasClass('select');
        if (HAS) {
            $('.manual').css({display:"none"});
            $('.manual2').css({display:"block"});
        }
    });
    $('.cancel').click(function(){
        var HAS = $(this).hasClass('select');
        if (HAS) {
            $('.manual').css({display:"none"});
            $('.manual3').css({display:"block"});
        }
    });
});