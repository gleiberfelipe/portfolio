$('.owl-carousel').owlCarousel({
    loop:window.innerWidth >= 600,
    margin:10,
    nav:false,
    responsive:{
        0:{
            items:2.4
        },
        600:{
            items:3
        },
        1000:{
            items:5
        }
    }
})