

  // Initialize the owl-carousel
  $(document).ready(function(){
    $('.owl-carousel').owlCarousel({
      loop:true,
      margin:20,
      responsiveClass:true,
      nav:false,
      dots:true,
      responsive:{
          0:{
              items:1,
              nav:true
          },
          600:{
              items:3,
          },
          1000:{
              items:4,
          }
      }
  })
  });