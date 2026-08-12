$(document).ready(function(){
    $('.keyword').click(function(){
        $('.keyword').removeClass('select');
        $(this).addClass('select');
    });
    
    $('.search').click(function(){
        $('.search_modal, .search_black').addClass('show');
        
        if ($('.search_modal, .search_black').hasClass('show')) {
            $('html, body').css({
                overflow:"hidden"
            });
        } else {
            $('html, body').css({
                overflow:"auto"
            });
        }
    });
    
    $('.close').click(function(){
        $('.search_modal, .search_black').removeClass('show');
        
        if ($('.search_modal, .search_black').hasClass('show')) {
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