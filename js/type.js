$(document).ready(function(){
    /*타입 선택시 css 변경*/
    $('.type_box').click(function(){
        $('.type_box').removeClass('on');
        $(this).addClass('on');
    });
    $('.type_event').click(function(){
        $('.type_event').removeClass('on');
        $(this).addClass('on');
    });
    
    /*슬라이드 js 영역*/
    var swiper = new Swiper(".mySwiper", {
        /*수정!*/spaceBetween: 140, /*40*/
        pagination: {
          el: ".swiper-pagination",
        },
    });
    
    /*D타입 선택시 다음버튼 링크 변경*/
    $('.type_box4').click(function(){
        $('.btn_next > a').attr('href','http://consiste.dothome.co.kr/happy/trade_order_D.html')
    });
    
});