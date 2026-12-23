$(function(){
  var page=location.pathname.split('/').pop()||'index.html';
  $('nav a').each(function(){ if($(this).attr('href')===page) $(this).addClass('active'); });
  $('.card').hide().each(function(i){ $(this).delay(150*i).fadeIn(500); });
  $('.bar span').each(function(){ var w=$(this).data('w'); $(this).css('width',0).animate({width:w+'%'},1000); });
  try{ if(localStorage.getItem('dark')==='1') $('body').addClass('dark'); }catch(e){}
  $('#themeBtn').click(function(){
    $('body').toggleClass('dark');
    try{ localStorage.setItem('dark',$('body').hasClass('dark')?'1':'0'); }catch(e){}
  });
  $('#contactForm').on('submit',function(e){
    e.preventDefault();
    $('#msg').text('Thank you, '+$('#cname').val()+'! Your message has been noted.').hide().fadeIn();
    this.reset();
  });
});
