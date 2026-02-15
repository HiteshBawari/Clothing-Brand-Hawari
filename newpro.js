let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');
menu.onclick = () => {
  menu.classList.toggle('bx-x');
  navbar.classList.toggle('active');

}
window.onscroll =() =>{
    menu.classList.remove('bx-x');
    navbar.classList.remove('active');
}
const sr = ScrollReveal ({
distance: '60px',
duration: 2500,
delay:400,
reset: true
})
sr.reveal('.text',{delay: 200, origin: 'top'})
sr.reveal('.form-container form',{delay: 800, origin: 'left'})
sr.reveal('.heading',{delay: 800, origin: 'top'})
sr.reveal('.ride-container .box',{delay: 600, origin: 'top'})
sr.reveal('.services-container .box',{delay: 600, origin: 'top'})
sr.reveal('.about-container .box',{delay: 600, origin: 'top'})
sr.reveal('.reviews-container',{delay: 600, origin: 'top'})
sr.reveal('.letter .box',{delay: 400, origin: 'top'})

let search = document.querySelector(".search-box");
document.querySelector("#search-icon").onclick = () =>{
  search.classList.toggle('active');
  cart.classList.remove('active');
  user.classList.remove('active');

}
let cart = document.querySelector(".cart");
document.querySelector("#cart-icon").onclick = () =>{
  cart.classList.toggle('active');
  search.classList.remove('active');
  user.classList.remove('active');
}
let user = document.querySelector(".user");
document.querySelector("#user-icon").onclick = () =>{
  user.classList.toggle('active');
  search.classList.remove('active');
  cart.classList.remove('active');
}

  var swiper = new Swiper(".new-arrival", {
      spaceBetween: 30,
      centeredSlides: true,
      autoplay: {
        delay: 2500,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });
  