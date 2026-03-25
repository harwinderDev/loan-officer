
jQuery(window).on('load', function(){
        jQuery('.loader-screen').fadeOut();
})
AOS.init();


function hTopDd(){
    if(jQuery(window).width() < 992)
    {
        const navRT =  jQuery('.navRightTop').detach();  
        jQuery('.menu-wraper .navbar-nav').after(navRT);
    }
    else
    {
         const navRT =  jQuery('.navRightTop').prependTo('.navRight');  
        jQuery('.menu-wraper .navbar-nav').detach(navRT);
    }
}
jQuery(document).ready(function(){
     hTopDd();    
})

jQuery(window).on('load resize', function(){
    hTopDd();
  var header = jQuery('header').outerHeight();
  var hP = jQuery('body').css("padding-top", header);  
})


jQuery(document).on("scroll", function () {
    var st = jQuery(window).scrollTop();
    var header = jQuery('header').outerHeight();

	if(st > header)
    {
     jQuery('header').addClass('sticky');
    }
    else
    {
     jQuery('header').removeClass('sticky');
    }
});
//
//jQuery('.dropdown .dropdown-icon').click(function(){
//    jQuery('.dropdown-menu').slideUp(1000).removeClass('active'); 
//    jQuery(this).siblings('.dropdown-menu').slideToggle(1000).addClass('active');
//});

jQuery('.navbar-toggler').click(function(){
    jQuery(this).toggleClass('active');
    jQuery(this).siblings('.menu-wraper').toggleClass('active');
    jQuery(this).siblings('.overlay-manu').toggleClass('active');
})
jQuery('.close-btn').click(function(){
    jQuery(this).toggleClass('active');
    jQuery(this).parents('.menu-wraper').toggleClass('active');  
    jQuery(this).parents('.menu-wraper').siblings('.overlay-manu').toggleClass('active');
}) 
