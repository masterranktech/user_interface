let welcome = document.getElementById('welcome-text')
let text = 'Welcome to Moddox AI! Discover commands and tips to unlock the full potential of your AI assistant :)'
let index = 0;
// Function to simulate typing effect
const typeAI = () => {
    welcome.style.display = 'inline-block'
    if (index < text.length) {
        welcome.textContent += text[index];
        index++;
        setTimeout(typeAI, 100); // Adjust typing speed
    }
    if (welcome.textContent == text) {
        // Run the check when the window is fully loaded
        checkAndScroll()
    }
};
typeAI()

// This function checks and scrolls the page if necessary
function checkAndScroll() {
    // Get the current scroll position
    const currentScroll = window.scrollY || document.documentElement.scrollTop;

    // Check if the scroll position is less than 790
    if (currentScroll < 790) {
      window.scrollTo({
        top: 790,
        behavior: 'smooth'  // Smooth scrolling
      });
    } else {
      console.log("Already scrolled beyond 790px. No scroll action.");
    }
  }