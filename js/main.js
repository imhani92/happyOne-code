$(document).ready(function(){
    
    /*main 상단 공지사항 애니메이션 영역*/
    var WIDTH = $('.notice_slide_wrap').height();
    console.log(WIDTH); 
    
    if (WIDTH === 80) {
        /*아이패드*/
        setInterval(function(){
            $('.notice_slide ').animate({
                marginTop: "-=80px"
            },800,function(){
                $('.notice_slide li:first').appendTo('.notice_slide');
                $('.notice_slide').css('margin-top','0px');
            })
        },3000);
    } else {
        /*모바일*/
        setInterval(function(){
            $('.notice_slide ').animate({
                marginTop: "-=40px"
            },800,function(){
                $('.notice_slide li:first').appendTo('.notice_slide');
                $('.notice_slide').css('margin-top','0px');
            })
        },3000);
    }
    
    var swiper = new Swiper(".mySwiper", {
        pagination: {
          el: ".swiper-pagination",
          type: "fraction",
        }
    });
    
    
});