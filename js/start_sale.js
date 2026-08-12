$(document).ready(function(){
    $('.method_box').click(function(){
        $('.method_box').removeClass('on');
        $(this).addClass('on');
    });
    
    /*직접종목을 선택할경우 다음버튼의 링크변경*/
    $('.method_box2').click(function(){
        $('.btn_next > a').attr('href','http://consiste.dothome.co.kr/happy/direct.html');
    });
});