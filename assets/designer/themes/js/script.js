// Capture phase on document so image errors that fire before DOM ready are still caught
document.addEventListener('error', function (e) {
	var img = e.target;
	if (img.tagName === 'IMG' && img.closest('.banner_container.inside')) {
		img.classList.add('banner-img-missing');
	}
}, true);

$(document).ready(function() {


/*$('.owl-carousel.home').owlCarousel({
    loop:true,
    margin:0,
    nav:true,
	autoplay:true,
    responsive:{
        0:{
            items:1
        },
        600:{
            items:1
        },
        1000:{
            items:1
        }
    }
})*/


	
$('.counter').counterUp({
		delay: 10,
		time: 1000
	});


$('.owl-carousel.linkedin').owlCarousel({
    loop:true,
    margin:0,
    nav:true,
	autoplay:true,
	autoplayTimeout:5000,
	 smartSpeed: 1000,
	
    responsive:{
        0:{
            items:1
        },
        600:{
            items:1
        },
        1000:{
            items:1
        }
    }
})

 
$('.owl-carousel.foo-logo').owlCarousel({
    loop:true,
    margin:20,
    nav:true,
	autoplay:true,
	autoWidth:true,
	autoplayTimeout:6000,
	 smartSpeed: 3000,
	
    responsive:{
        0:{
            items:1
        },
        600:{
            items:3
        },
        1000:{
            items:5
        }
    }
}) 
 
 


$('.owl-carousel.Fleet').owlCarousel({
    loop:true,
	center: true,
	autoWidth:true,
	autoplay:true,
    margin:0,
    nav:true,
    responsive:{
        0:{
            items:1
        },
        600:{
            items:3
        },
        1000:{
            items:3
        }
    }
})












var hdr = $('.header-container').height();
	$(window).scroll(function () {	
	var pos = $(this).scrollTop();	
	if( pos >= hdr ) {		
	$('.header-container').addClass('active-hdr');
	}			
	if( pos <= hdr ) {
	$('.header-container').removeClass('active-hdr');	
	}	
});


  
$('.tab-menu li a').on('click', function(){
		   	var target = $(this).attr('data-rel');
			$('.tab-menu li a').removeClass('active');
		   	$(this).addClass('active');
		   	$("#"+target).fadeIn('slow').siblings(".tab-box").hide();
		   	return false;
  });



$(".mobile-trigger").click(function(){
  $(".nav-sec").addClass("active");
});

$(".close-menu").click(function(){
  $(".nav-sec").removeClass("active");
});



$('.cntnt').css({'display':'none'});
		//$('.cntnt').slideUp();
		$('.divRow.first .cntnt').css({'display':'block'});
		$('.divRow.first .top').addClass('actv');
		$('.top').click(function(){
			$('.top').removeClass('actv');
			$(this).addClass('actv');
			//$('.cntnt').slideUp();
			if($(this).next('.cntnt').css('display')=='block'){
				
				$('.cntnt').slideUp();
				$('.top').removeClass('actv');
			}
			else{
				$('.cntnt').slideUp();
				$(this).next('.cntnt').slideDown('.cntnt');
			}
		});


$('#slide-testimonal').owlCarousel({
	margin: 0,
	center: true,
	autoplay:true,
	loop: true,
	nav: true,
	//autoplayTimeout:5000,
	 smartSpeed: 1000,
	responsive: {
	0: {
	   items: 1
	},
	768: {
	   items: 2,
	margin: 15,
	},
	1000: {
	   items: 3,
	}
    }
});


$('#slide-testimonal01').owlCarousel({
	margin: 0,
	center: true,
	autoplay:true,
	loop: true,
	nav: true,
	//autoplayTimeout:5000,
	 smartSpeed: 1000,
	responsive: {
	0: {
	   items: 1
	},
	768: {
	   items: 2,
	margin: 15,
	},
	1000: {
	   items: 3,
	}
    }
});



});


