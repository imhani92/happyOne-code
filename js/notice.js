$(document).ready(function(){
    
    /*공지사항 클릭시 컨텐츠 나타나고 arrow 버튼 css변경*/
    $('.notice_list').click(function(){
        $('.notice_content',this).toggleClass('show');
        $('.arrow',this).toggleClass('change');
    });
});