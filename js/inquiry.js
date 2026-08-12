$(document).ready(function(){
    $('.inquiry_list').click(function(){
        $('.list_detail',this).toggleClass('show');
        $('.arrow',this).toggleClass('change');
    });
});