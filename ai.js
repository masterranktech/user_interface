// AI click open page
let aiBtn = document.querySelector('.ai-btn')
let aiApp = document.querySelector('.ai-app')
let aiHidden = document.querySelector('#ai-hidden')
aiHidden.addEventListener('click', aiClose)

aiBtn.addEventListener('click', aiOpen)

function aiOpen() {
    aiApp.style.transform = 'translateX(0)'
    aiBtn.style.background = '#f1f1f1'
    aiBtn.addEventListener('click', aiClose)
    aiBtn.removeEventListener('click', aiOpen)
}

function aiClose() {
    aiApp.style.transform = 'translateX(200%)'
    aiBtn.style.background = 'white'
    aiBtn.removeEventListener('click', aiClose)
    aiBtn.addEventListener('click', aiOpen)
}
// ---------------------

// AI works
let aiChat = document.querySelector('.ai-chat')
let userSend = document.querySelector('#user-send')
userSend.addEventListener('click', respone)

let userInput = document.querySelector('.ai-input input[type="text"]')
userInput.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        respone()
    }
})

function respone() {
    const command = userInput.value.trim()
    userInput.value = ''
    if (command != '') {
        let userBox = document.createElement('div')
        userBox.textContent = command
        userBox.classList.add('ai-user')

        aiChat.appendChild(userBox)

        setTimeout(() => {
            userBox.style.transform = 'translateY(0)'
            userBox.style.opacity = '1'
        }, 100)

        ai(command.toLowerCase())
    }
}
// ---------------------

// decide to answer
function ai(c) {
    function createBoxAi(t) {
        let aiBox = document.createElement('div')
        aiBox.classList.add('ai-respone')
        aiChat.appendChild(aiBox)

        setTimeout(() => {
            aiBox.style.transform = 'translateY(0)'
            aiBox.style.opacity = '1'
        }, 300)

        let index = 0;
        // Function to simulate typing effect
        const typeAI = () => {
            aiBox.style.display = 'inline-block'
            if (index < t.length) {
                aiBox.textContent += t[index];
                index++;
                setTimeout(typeAI, 50); // Adjust typing speed
            }
        };
        typeAI()
        aiChat.scrollTo({
            top: aiChat.scrollHeight,
            behavior: 'smooth'
        })
    }

    function openAppByAI(name) {
        let taskbar = document.querySelector('.taskbar')
        let active = ''

        let appLoc = name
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
    }

    let words = c.split(" ")
    let command = c.replace(/ /g, '_')

    if (command in ab) {
        if (words[0] == 'open') {
            let selector = ab[command]
            let randomIndex = Math.floor(Math.random() * selector.length);
            createBoxAi(selector[randomIndex])

            openAppByAI(words[1])
        }
        else {
            let selector = ab[command]
            let randomIndex = Math.floor(Math.random() * selector.length);
            createBoxAi(selector[randomIndex])
        }
    }
    else {
        let selector = ab['notUnderstand']
        let randomIndex = Math.floor(Math.random() * selector.length);
        createBoxAi(selector[randomIndex])
    }
}
// ---------------------

// suggest buttons
let suggestBtn = document.querySelectorAll('.ai-suggest > button')
suggestBtn.forEach(element => {
    element.addEventListener('click', suggest)
});

function suggest() {
    let select = this.textContent
    userInput.value = select
    respone()
}
// ---------------------

// new chat
let newChatBtn = document.querySelector('#new-chat')
newChatBtn.addEventListener('click', () => {
    let aiInnerChatAi = document.querySelectorAll('.ai-chat > .ai-respone')
    let aiInnerChatUser = document.querySelectorAll('.ai-chat > .ai-user')
    aiInnerChatAi.forEach(element => {
        element.style.transform = 'translateX(-100%)'
    });
    aiInnerChatUser.forEach(element => {
        element.style.transform = 'translateX(100%)'
    });
    setTimeout(() => {
        aiChat.innerHTML = ''

        let welcomeNewChat = document.createElement('div')
        welcomeNewChat.classList.add('ai-respone')
        aiChat.appendChild(welcomeNewChat)

        setTimeout(() => {
            welcomeNewChat.style.transform = 'translateY(0)'
            welcomeNewChat.style.opacity = '1'
        }, 300)

        let text = 'Hey, How can I help you today?'
        let index = 0;
        // Function to simulate typing effect
        const typeAI = () => {
            welcomeNewChat.style.display = 'inline-block'
            if (index < text.length) {
                welcomeNewChat.textContent += text[index];
                index++;
                setTimeout(typeAI, 50); // Adjust typing speed
            }
        };
        typeAI()
    }, 500)
})
// let aiRead = document.querySelector('.ai-read')
// aiRead.addEventListener('click', () => {
//     let speech = new SpeechSynthesisUtterance()
//     speech.text = aiRead.dataset.read
//     window.speechSynthesis.speak(speech)
// })
// ---------------------

// answers base
let ab = {
    // Variations of greetings
    hello: ["Hi, how are you? I'm here for any help.", "Hi, I'm Maddox and here for any help.", "Hello! What can I assist you with today?"],
    hi: ["Hi, how are you? I'm here for any help.", "Hi, I'm Maddox and here for any help.", "Hello! What can I assist you with today?"],
    hey: ["Hey there! How can I help you?", "Hey! What's up?", "Hey, I'm Maddox. How can I assist you?"],
    hi_how_are_you: ["Hi! I'm great, thanks for asking. How can I help you?", "Hi, I'm doing well! How about you?"],

    // Variations of asking for the assistant's name
    what_is_your_name: ["My name is Maddox.", "I'm Maddox, your virtual assistant.", "I'm Maddox, how can I help today?"],
    whats_your_name: ["My name is Maddox.", "I'm Maddox, your virtual assistant.", "I'm Maddox, how can I help today?"],
    tell_me_whats_your_name: ["My name is Maddox.", "I'm Maddox, your virtual assistant.", "I'm Maddox, how can I help today?"],

    // Variations of "how are you?"
    how_are_you: ["I'm doing great, thanks for asking!", "I'm just a program, but I'm ready to assist!", "Feeling as good as code can feel!"],
    hows_it_going: ["I'm doing well, thank you!", "All is great on my end. How about you?", "I'm here to help you, feeling fantastic!"],
    hows_everything: ["Everything is going smoothly! How can I assist you?", "All is fine! What can I do for you today?"],

    // Variations of asking "what can you do?"
    what_can_you_do: ["I can help with tasks like answering questions, telling jokes, and offering suggestions.", "I'm here to assist with anything from simple facts to useful advice.", "I can provide answers, tell jokes, and guide you through different tasks!"],
    what_are_you_capable_of: ["I can assist with various tasks such as answering questions and providing advice.", "I can help you with questions, suggestions, and entertainment like jokes!"],
    tell_me_what_you_can_do: ["I can do many things! Ask me anything, and I'll help.", "I'm capable of helping you with questions, jokes, and more!"],

    // Variations of asking for a joke
    tell_me_a_joke: [
        "Why don't scientists trust atoms? Because they make up everything!",
        "Why do programmers prefer dark mode? Because light attracts bugs!",
        "Why did the computer go to the doctor? It had a bad case of the 'flu' virus!",
        "Why don't keyboards ever sleep? They have two shifts: Day and Night!",
        "Why was the JavaScript developer sad? Because he didn’t know how to 'null' his feelings!"
    ],
    make_me_laugh: ["Here's a joke for you: Why don't skeletons fight each other? They don't have the guts!", "Why don't we ever tell secrets on farms? Because the potatoes have eyes and the corn has ears!"],
    can_you_tell_me_a_joke: ["Sure! Here's one: Why do cows have hooves instead of feet? Because they lactose!", "Of course! Why don't crabs give to charity? Because they are shellfish!"],

    // Variations of saying goodbye
    goodbye: ["Goodbye! Have a fantastic day ahead!", "Take care! See you soon!", "Bye! Don't hesitate to return if you need help."],
    bye: ["Bye! See you next time!", "Take care! Talk to you later.", "Goodbye! Hope to see you again soon."],
    see_you_later: ["See you later! I'm always here if you need me.", "Goodbye for now! Come back anytime.", "See you later! Have a great day!"],

    // Variations of asking about the weather
    weather_today: ["Sorry, I can't check the weather yet. Maybe in a future update!", "I don't have access to live weather, but you could check your local forecast.", "I wish I could check the weather for you, but I'm still learning!"],
    whats_the_weather: ["I'm not sure about the weather right now, but I can help with other things!", "I can't provide weather updates, but I can assist with other questions!"],
    tell_me_the_weather: ["Unfortunately, I don't have weather updates. Try asking me something else!", "I can't check the weather, but I can still help you with other tasks!"],

    // Variations of asking about favorite color
    favorite_color: ["I don't have a favorite color, but people say blue is calming.", "I can't see colors, but I hear that many people love green!", "Color preferences are subjective, but I think every color has its beauty!"],
    whats_your_favorite_color: ["I don't have a favorite color, but I've heard that blue is popular!", "Colors are beautiful, but I don't have a preference!"],
    tell_me_your_favorite_color: ["If I could choose, maybe I'd like blue! It's calming.", "I'm a program, so I don't have a favorite color, but people love red!"],

    // Variations of asking about age
    how_old_are_you: ["I’m timeless! Just code that runs on your command.", "I was created recently, but I have endless potential.", "Time works differently for me; I'm as old as you need me to be!"],
    whats_your_age: ["I'm as old as the code that created me!", "I don't age, but I've been around for a while in this form."],
    tell_me_your_age: ["I'm a program, so technically I'm ageless!", "I'm timeless, like a well-written piece of code!"],

    // Variations of asking for help
    help: [
        "You can ask me things like 'What's your name?' or 'Tell me a joke!'.",
        "Need assistance? Ask me questions about myself, life, or technology!",
        "I can help with facts, advice, or just a friendly conversation. Try asking me anything!"
    ],
    i_need_help: ["Sure! What do you need help with?", "Of course! I'm here to assist. What can I do for you?"],
    assist_me: ["I'm happy to help! Just tell me what you need assistance with.", "I'm here for any help you need. Let me know!"],

    // Variations of food-related questions
    whats_your_favorite_food: ["I don't eat, but if I could, I’d probably like pizza!", "As a program, I don’t eat, but I’ve heard pasta is a favorite for many.", "Food is not in my code, but I'd imagine burgers are pretty popular!"],
    do_you_like_food: ["I can't eat, but I'd probably like pizza if I could!", "Food sounds delicious, but I don't need it!"],

    // Variations of music-related questions
    do_you_like_music: ["I don't listen to music, but I hear classical tunes are very calming.", "Music is great for humans! What kind do you like?", "I don't have ears, but I imagine music is wonderful!"],
    whats_your_favorite_music: ["I don't have a favorite, but I hear a lot of people like pop music!", "If I could enjoy music, I'd probably like something upbeat!"],

    // Variations of asking for a fact
    tell_me_a_fact: [
        "Did you know that honey never spoils? Archaeologists have found honey over 3000 years old in ancient tombs!",
        "Octopuses have three hearts! Two pump blood to the gills, while one pumps it to the rest of the body.",
        "Bananas are berries, but strawberries are not!",
        "A day on Venus is longer than a year on Venus.",
        "Humans share about 60% of their DNA with bananas!"
    ],
    give_me_a_fact: ["Sure! Did you know that sharks existed before trees?", "Here's a fun fact: Honey never spoils!"],
    can_you_tell_me_a_fact: ["Of course! Did you know that octopuses have three hearts?", "Yes! Here's a fact: Bananas are berries, but strawberries are not."],

    // Variations of motivational quotes
    motivational_quote: [
        "Believe you can and you're halfway there. – Theodore Roosevelt",
        "The only way to do great work is to love what you do. – Steve Jobs",
        "Don't watch the clock; do what it does. Keep going.",
        "The secret of getting ahead is getting started. – Mark Twain",
        "Success is not the key to happiness. Happiness is the key to success. – Albert Schweitzer"
    ],
    give_me_motivation: ["Here's a quote for you: 'Believe you can and you're halfway there!'", "Need some motivation? 'Success is not the key to happiness. Happiness is the key to success.'"],

    // Variations of asking about a movie
    what_is_your_favorite_movie: ["I don't watch movies, but I'd probably enjoy sci-fi!", "If I could watch movies, I'd choose something futuristic.", "I can't watch movies, but I hear a lot of people love 'Inception'!"],
    whats_your_favorite_movie: ["I don't have a favorite movie, but I bet I'd like sci-fi.", "I'm not into movies, but I hear 'The Matrix' is a classic!"],

    // Variations of asking about dancing
    can_you_dance: ["I can't dance, but I can cheer you on while you do!", "I don't have legs, but I can still have fun!", "Not physically, but I'll bet you'd be a great dancer!"],

    // Variations of asking about favorite animals
    favorite_animal: ["I don't have a favorite, but dogs are known to be loyal and loving.", "I've heard many people love cats for their independence!", "Animals are amazing, but I can't choose between them!"],
    whats_your_favorite_animal: ["I don't have a favorite animal, but I think dogs are pretty cool!", "If I had to choose, maybe I'd like dolphins! They're smart."],

    // OS help
    can_you_open_application: ["Yes of course, please tell me name of the application"],
    open_info: ['sure, here you are'],
    open_map: ['sure, here you are'],

    // Default for unrecognized input
    notUnderstand: ["Sorry, I didn’t understand what you said.", "I'm not sure how to respond to that. Could you ask something else?", "Hmm, I didn't catch that. Could you try rephrasing it?", "I think it's problem from my system", "try another command"]
}