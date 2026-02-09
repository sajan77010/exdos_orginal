(function($){
    "use strict";

    var windowOn = $(window);

    windowOn.on('load',function () {
      wowAnimation();
    });

  windowOn.on('load',function() {
    //$("#loading").delay(2000).fadeOut(500);
    $("#loading").fadeOut(500);
  })

  // back_to_top
  var btn = $('#back_to_top');
  windowOn.scroll(function() {
  if (windowOn.scrollTop() > 300) {
    btn.addClass('show');
  } else {
    btn.removeClass('show');
  }
});

btn.on('click', function(e) {
  $('html, body').animate({scrollTop:0}, '300');
});




    //Sticky__header
      windowOn.on('scroll', function() {
      var scroll = windowOn.scrollTop();
        if (scroll < 100){  
          $('#tp-header-sticky').removeClass("tpheader-sticky");
          }
          else{ 
            $('#tp-header-sticky').addClass("tpheader-sticky");
          }
      });

 
      // mobile menu 
      var tpMenuWrap = $('.tp-mobile-menu-active nav > ul').clone();
      var tpSideMenu = $('.tp-offcanvas-menu nav');
      
      tpSideMenu.append(tpMenuWrap);
      if ($(tpSideMenu).find('.sub-menu, .tp-mega-menu').length != 0) {
        $(tpSideMenu).find('.sub-menu, .tp-mega-menu').parent().append('<button class="tp-menu-close"><i class="fas fa-chevron-right"></i></button>');
      }
  
      var sideMenuList = $('.tp-offcanvas-menu nav > ul > li button.tp-menu-close, .tp-offcanvas-menu nav > ul li.has-dropdown > a');
      $(sideMenuList).on('click', function (e) {
        console.log(e);
        e.preventDefault();
        if (!($(this).parent().hasClass('active'))) {
          $(this).parent().addClass('active');
          $(this).siblings('.sub-menu, .tp-mega-menu').slideDown();
        } else {
          $(this).siblings('.sub-menu, .tp-mega-menu').slideUp();
          $(this).parent().removeClass('active');
        }
      });
  


    // tp-offcanvas
    $(".tp-offcanvas-toggle").on('click', function(){
      $(".tp-offcanvas").addClass("tp-offcanvas-open");
      $(".tp-offcanvas-overlay").addClass("tp-offcanvas-overlay-open");
    });

    $(".tp-offcanvas-close-toggle,.tp-offcanvas-overlay").on('click', function(){
      $(".tp-offcanvas").removeClass("tp-offcanvas-open");
      $(".tp-offcanvas-overlay").removeClass("tp-offcanvas-overlay-open");
    });

    //tp-header-search-bar
    $(".tp-search-toggle").on('click', function(){
      $(".tp-header-search-bars").addClass("tp-search-open");
      $(".tp-offcanvas-overlay").addClass("tp-offcanvas-overlay-open");
    });

    $(".tp-search-bar-close,.tp-offcanvas-overlay").on('click', function(){
      $(".tp-header-search-bars").removeClass("tp-search-open");
      $(".tp-offcanvas-overlay").removeClass("tp-offcanvas-overlay-open");
    });

    
   


    // background-bg data CSS JS
          $("[data-background]").each(function(){
              $(this).css("background-image", "url( " + $(this).attr("data-background") + " )");
          })


          // data-bg-color data CSS JS
          $("[data-bg-color]").each(function(){
            $(this).css("background-color",$(this).attr("data-bg-color"));
          })

          $("[data-color]").each(function(){
            $(this).css("color",$(this).attr("data-color"));
          })

          $('.pupop__image').magnificPopup({
            type: 'image'
            // other options
          });

          $('.pupop-video').magnificPopup({
            type: 'iframe'
            // other options
});



    // tp-testimonial-slider
    var swiper = new Swiper(".tp-testimonial-active", {
        slidesPerView: 1,
        spaceBetween: 30,
        keyboard: {
          enabled: true,
        },
        // pagination: {
        //   el: ".swiper-pagination",
        //   clickable: true,
        // },
        navigation: {
          nextEl: ".tp-swiper-test-button-next",
          prevEl: ".tp-swiper-test-button-prev",
        },
      });

          // tp-test-active slider
    var swiper = new Swiper(".tp-test-active", {
      slidesPerView: 4,
      spaceBetween: 30,
      keyboard: {
        enabled: true,
      },
      // pagination: {
      //   el: ".swiper-pagination",
      //   clickable: true,
      // },
      navigation: {
        nextEl: ".tp-swiper-test-button-next",
        prevEl: ".tp-swiper-test-button-prev",
      },


    });


    var swiper = new Swiper(".tp-test-active", {
      slidesPerView: 4,
      spaceBetween: 30,
      keyboard: {
        enabled: true,
      },
      // pagination: {
      //   el: ".swiper-pagination",
      //   clickable: true,
      // },
      navigation: {
        nextEl: ".tp-test-button-next",
        prevEl: ".tp-test-button-prev",
      },

      breakpoints: {
        0: {
          slidesPerView: 1,
          
        },
        768: {
          slidesPerView: 2,
          
        },
        992: {
          slidesPerView: 3,
        },
        1200: {
          slidesPerView: 4,
        },
      },


    });




      // tp-testimonial with thumb slider
      var swiper__thumb = new Swiper(".tp-testimonial-thumb-active", {
        loop: true,
        spaceBetween: 10,
        slidesPerView: 3,
        loopedSlider: 3,
        centeredSlides: true,
        watchSlidesProgress: true,
      });
      var swiper__content = new Swiper(".tp-testimonial-content-active", {
        loop: true,
        spaceBetween: 10,
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        },
   
      });
      
      // var slider = new Swiper ('.tp-testimonial-content-active', {
      //   slidesPerView: 1,
      //   centeredSlides: true,
      //   loop: true,
      //   loopedSlides: 3,
      //   navigation: {
      //       nextEl: '.tp-room-details-slide-next',
      //       prevEl: '.tp-room-details-slide-prev',
      //   },
      // });

      // var thumbs = new Swiper ('.tp-testimonial-thumb-active', {
      //   slidesPerView: 3,
      //   spaceBetween: 10,
      //   centeredSlides: false,
      //   centeredSlides: true,
      //   loop: true,
      //   slideToClickedSlide: true,
      // });
      
      // slider.controller.control = thumbs;
      // thumbs.controller.control = swiper__content;





      // tp-brand-top-active
      var swiper = new Swiper(".tp-brand-top-active", {
        slidesPerView: 'auto',
        spaceBetween: 30,
        freemode: true,
        centeredSlides: true,
        loop: true,
        speed: 2000,
        allowTouchMove: false,
        autoplay: {
               delay: 1,
                disableOnInteraction: true,
             },

      });


      var swiper = new Swiper(".tp-brand-bottom-active", {
        slidesPerView: 'auto',
        spaceBetween: 30,
        freemode: true,
        centeredSlides: true,
        loop: true,
        speed: 2000,
        allowTouchMove: false,
        autoplay: {
               delay: 1,
                disableOnInteraction: true,
             },

      });


        // tp-project-slider
    var swiper = new Swiper(".tp-project-active", {
      slidesPerView: 1,
      spaceBetween: 30,
      keyboard: {
        enabled: true,
      },
      // pagination: {
      //   el: ".swiper-pagination",
      //   clickable: true,
      // },
      navigation: {
        nextEl: ".tp-swiper-test-button-next",
        prevEl: ".tp-swiper-test-button-prev",
      },
    });




    var swiper = new Swiper(".tp-brand-top-active", {
      slidesPerView: 'auto',
      spaceBetween: 30,
      freemode: true,
      centeredSlides: true,
      loop: true,
      speed: 2000,
      allowTouchMove: false,
      autoplay: {
             delay: 1,
              disableOnInteraction: true,
           },

    });


    var swiper = new Swiper(".tp-brand-bottom-active", {
      slidesPerView: 'auto',
      spaceBetween: 30,
      freemode: true,
      centeredSlides: true,
      loop: true,
      speed: 2000,
      allowTouchMove: false,
      autoplay: {
             delay: 1,
              disableOnInteraction: true,
           },

    });


      // tp-Brand-title-slider
      var swiper = new Swiper(".tp-brand-title-active", {
        slidesPerView: 'auto',
        spaceBetween: 40,
        freemode: true,
        centeredSlides: true,
        loop: true,
        speed: 2000,
        allowTouchMove: false,
        autoplay: {
               delay: 1,
                disableOnInteraction: true,
             },

      });

              // tp-brand-normal-slider
              var swiper = new Swiper(".tp-brand-normal-active", {
                slidesPerView: 5,
                spaceBetween: 20,
                keyboard: {
                  enabled: true,
                },
               
                navigation: {
                  nextEl: ".tp-swiper-team-button-next",
                  prevEl: ".tp-swiper-team-button-prev",
                },
        
        
                breakpoints: {
                  0: {
                    slidesPerView: 1,
                    
                  },
                  768: {
                    slidesPerView: 2,
                    
                  },
                  992: {
                    slidesPerView: 3,
                  },
                  1200: {
                    slidesPerView: 5,
                  },
                },
        
              });
        



      // tp-team-slider
      var swiper = new Swiper(".tp-team-active", {
        slidesPerView: 4,
        spaceBetween: 20,
        keyboard: {
          enabled: true,
        },
       
        navigation: {
          nextEl: ".tp-swiper-team-button-next",
          prevEl: ".tp-swiper-team-button-prev",
        },


        breakpoints: {
          0: {
            slidesPerView: 1,
            
          },
          768: {
            slidesPerView: 2,
            
          },
          992: {
            slidesPerView: 3,
          },
          1200: {
            slidesPerView: 4,
          },
        },

      });

          // tp-Brand-title-slider
          var swiper = new Swiper(".tp-brand-title-active", {
            slidesPerView: 'auto',
            spaceBetween: 40,
            freemode: true,
            centeredSlides: true,
            loop: true,
            speed: 2000,
            allowTouchMove: false,
            autoplay: {
                   delay: 1,
                    disableOnInteraction: true,
                 },
    
          });


        //Isotope item 
        var $grid = $('.grid').imagesLoaded( function() {
          $('.grid').isotope({
            itemSelector: '.grid-item',
            percentPosition: true,
            masonry: {
              // use outer width of grid-sizer for columnWidth
              columnWidth: 1
            }
          })

            //filter items on button click
        $('.tp-portfolio-filter').on( 'click', 'button', function() {
          var filterValue = $(this).attr('data-filter');
          $grid.isotope({ filter: filterValue });
        });

    //for menu active click
        $('.tp-portfolio-filter button').on('click', function(event) {
          $(this).siblings('.active').removeClass('active');
          $(this).addClass('active');   
          event.preventDefault();   

        });

  });


    //wow animation
      function wowAnimation(){
        var wow = new WOW ({
            boxClass: 'wow',      
            animateClass: 'animated', 
            offset:       0,          
            mobile:       false,       
            live:         true   
        });
        wow.init();
      }
      
    
  
     
    if($('.jarallax').length){
      $('.jarallax').jarallax({
        speed: 0.2,
      });
    }

  
   

    
    
})(jQuery);






// (function($){
//   "use strict";


// })(jQuery);