// vaiables
let provinces = document.querySelectorAll('#features path')
let headerText = document.querySelector('h1')
let detail = document.querySelector('.detail')
provinces.forEach(element => {
    element.addEventListener('mouseenter', provincesEnter)
    element.addEventListener('mouseleave', provincesLeave)
});

function provincesEnter() {
    this.style.fill = 'red'
    let provinceName = this.getAttribute("name")
    headerText.textContent = provinceName
    detail.style.height = '100%'
}

function provincesLeave() {
    this.style.fill = '#0084b8'
}