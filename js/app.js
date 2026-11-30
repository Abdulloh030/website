let bars = document.querySelector(".js-menu-toggle")

let restNav = document.querySelector(".js-mobile-nav")

bars.addEventListener("click", ()=> {
    restNav.classList.toggle('is-open')
})
