// mouse blur hover
let slide = document.querySelector('.slide')
let items = document.querySelectorAll('.items')
slide.addEventListener('mouseover', () => {
    for (let i = 0; i < items.length; i++) {
        items[i].style.filter = 'blur(3px)'
    }
})
slide.addEventListener('mouseout', () => {
    for (let i = 0; i < items.length; i++) {
        items[i].style.filter = 'none'
    }
})

// mouse button click
let btns = document.querySelectorAll('.slide-item')
for (let i = 0; i < btns.length; i++) {
    btns[i].addEventListener('click', btnClick)
}

function btnClick() {
    let name = this.getAttribute("name")
    for (let i = 0; i<items.length; i++) {
        items[i].classList.remove('active')
    }
    document.getElementById(name).classList.toggle('active')
    
    for (let i = 0; i<btns.length; i++) {
        btns[i].classList.remove('slide-item-active')
    }
    this.classList.add('slide-item-active')

}

// for (let i = 0; i<items.length; i++) {}