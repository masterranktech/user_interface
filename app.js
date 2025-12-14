// show the time
function timeShow() {
    let time = document.querySelector('.time')

    let now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();

    time.textContent = `${hours}:${minutes}`
}

// random messaage from AI
function aiWelcome() {
    const textElement = document.getElementById('ai-welcome');
    const fullText = "Hi, need any help?";
    let index = 0;

    // Function to simulate typing effect
    const typeText = () => {
        textElement.style.display = 'inline-block'
        if (index < fullText.length) {
            textElement.textContent += fullText[index];
            index++;
            setTimeout(typeText, 50); // Adjust typing speed
        } else {
            setTimeout(startRemoving, 4000); // Wait 2 seconds before starting to remove
        }
    };

    // Function to remove text character by character
    const startRemoving = () => {
        const interval = setInterval(() => {
            if (textElement.textContent.length > 0) {
                textElement.textContent = textElement.textContent.slice(0, -1); // Remove last character
            } else {
                textElement.classList.add('ai-hidden-welcome')
                textElement.style.display = 'none'
                clearInterval(interval); // Stop when all text is removed
            }
        }, 50); // Adjust removal speed
    };

    setTimeout(typeText, 2000)
}

// call funcs
aiWelcome()
timeShow()
// ---------------------

// open app
let appBtn = document.querySelectorAll('.app-library-items')
appBtn.forEach(element => {
    element.addEventListener('click', openApp)
});
let taskbar = document.querySelector('.taskbar')
let active = ''

function openApp() {
    let appLoc = this.getAttribute('name')
    let appOpened = document.getElementById(appLoc)
    appOpened.classList.toggle('application-container-active')
    active = appLoc

    let button = document.createElement('button')
    button.classList.add('taskbar-items')
    button.classList.add(appLoc)
    button.addEventListener('click', () => {
        appOpened.classList.toggle('application-container-active')
        active = button.classList[1]
    })
    button.addEventListener('mousedown', () => button.style.scale = '0.8')
    button.addEventListener('mouseup', () => button.style.scale = '1')

    let icon = document.createElement('img')
    icon.setAttribute('src', `images/icons/${appLoc}.png`)
    button.appendChild(icon)

    taskbar.appendChild(button)
}
// ---------------------
// close app
let closeBtn = document.querySelectorAll('.close-btn')
closeBtn.forEach(element => {
    element.addEventListener('click', closeApp)
});

function closeApp() {
    let appOpened = document.getElementById(active)
    appOpened.classList.remove('application-container-active')
    document.getElementsByClassName(active)[0].remove()
}
// ---------------------

// minimize app
let mini = document.querySelectorAll('.minimize-btn')
mini.forEach(element => {
    element.addEventListener('click', miniApp)
});
function miniApp() {
    let appOpened = document.getElementById(active)
    appOpened.classList.toggle('application-container-active')
}
// ---------------------

// power button
let powerBtn = document.querySelector('.power-btn')
let powerMenu = document.querySelector('.power-container')
powerBtn.addEventListener('click', showPowerOptions)

function showPowerOptions() {
    powerMenu.classList.toggle('power-container-show')
}
// ---------------------

// powers
let offBtn = document.querySelector('.off-btn')
let refreshBtn = document.querySelector('.refresh-btn')
let closePage = document.querySelector('.close-app')

offBtn.addEventListener('click', () => {
    closePage.style.visibility = 'visible'
    closePage.style.opacity = '1'
})
refreshBtn.addEventListener('click', () => location.reload())
// ---------------------

// right click on page
document.addEventListener('DOMContentLoaded', (event) => {
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
    });
});
// ---------------------

// setting click open page
let settingBtn = document.querySelector('.setting-btn')
let settingApp = document.querySelector('.setting-app')

settingBtn.addEventListener('click', settingOpen)

function settingOpen() {
    settingApp.style.transform = 'translateX(0)'
    settingBtn.style.background = 'white'
    settingBtn.addEventListener('click', settingClose)
    settingBtn.removeEventListener('click', settingOpen)
}

function settingClose() {
    settingApp.style.transform = 'translateX(200%)'
    settingBtn.style.background = 'unset'
    settingBtn.removeEventListener('click', settingClose)
    settingBtn.addEventListener('click', settingOpen)
}

// setting background page
let bgBtn = document.querySelector('#setting-bg')
let bgSelectContainer = document.querySelector('.background-select-container')
bgBtn.addEventListener('click', () => bgSelectContainer.style.display = 'flex')

let bgBack = document.querySelector('#bg-back')
bgBack.addEventListener('click', () => bgSelectContainer.style.display = 'none')

// select background
let bgSelect = document.querySelectorAll('.bg-select-btn')
bgSelect.forEach(element => {
    element.addEventListener('click', bgChanger)
});

function bgChanger() {
    this.classList.add('thisBg')
    let imgSrc = document.querySelector('.thisBg img').getAttribute('src')
    document.body.style.backgroundImage = `url(${imgSrc})`
    this.classList.remove('thisBg')
}
