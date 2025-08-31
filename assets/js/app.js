let searching = document.querySelector(`.mobile_searching`)
let searchBody = document.querySelector(`#mobile`)

searching.addEventListener('click', function () {

   searchBody.classList.add('mobile_search_active')
});

let cross = document.querySelector('.close')

cross.addEventListener('click', function () {

   searchBody.classList.remove('mobile_search_active')
});

//BANNER STARTS

$('.parent_slider').slick({
   dots: true,
   infinite: true,
   autoplay: true,
   autoplaySpeed: 2000,
   nextArrow: `<span class="right"><iconify-icon icon="solar:arrow-right-linear" width="24" height="24"></iconify-icon></span>`,
   prevArrow: `<span class="left"><iconify-icon icon="solar:arrow-left-linear" width="24" height="24"></iconify-icon></span>`,
});

// BANNER ENDS
