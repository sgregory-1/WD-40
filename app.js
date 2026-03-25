let h = document.querySelector(".intro_right h1")
let btn = document.querySelector(".intro_right button")
let about = document.querySelector(".about_block h2")

let modal = document.querySelector(".modal")
let Close = document.querySelector(".close")
let close_two = document.querySelector(".close_two")
let modal_content = document.querySelector(".modal_content")

let btn_menu = document.querySelector(".menu_image")
let block_menu = document.querySelector(".mobile_menu")
let active_menu = false

btn_menu.addEventListener('click', () => {
    if(active_menu == false){
        block_menu.style.left = "0%"
        active_menu = true
    }
    else{
        block_menu.style.left = "100%"
        active_menu = false
    }
})


Close.addEventListener("click", () => {
    modal_content.style.opacity = "0"
    setTimeout(() => {modal.style.display = "none"}, 300)
    

})

btn.addEventListener("click", () => {
    modal.style.display = "flex"
    setTimeout(() => {modal_content.style.opacity = "1"}, 100)
    

})

h.addEventListener("click", () => {
    h.style.color = "black"
})

about.addEventListener("click", () => {about.style.color = "purple"})
