// Get elements
const mainCard = document.getElementById('main-card');
const yayCard = document.getElementById('yay-card');
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const messagePopup = document.getElementById('message-popup');

// Messages for NO button
const noMessages = [
    "Try again 💗",
    "Nope ✨",
    "That's not the right answer 🌸",
    "Are you suuure? 💜",
    "Hehe nice try 🌷"
];

// YES button click handler
yesBtn.addEventListener('click', () => {
    // Hide main card
    mainCard.classList.add('hidden');
    
    // Show yay card with animation
    setTimeout(() => {
        yayCard.classList.remove('hidden');
        yayCard.style.opacity = '1';
        yayCard.style.transform = 'scale(1)';
    }, 500);
});

// NO button behavior
let noBtnScale = 1;
let messageIndex = 0;

function moveNoButton() {
    const cardRect = mainCard.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    
    // Calculate random position within card boundaries
    const maxX = cardRect.width - btnRect.width - 40; // 40px padding
    const maxY = cardRect.height - btnRect.height - 40;
    
    const randomX = Math.random() * maxX + 20;
    const randomY = Math.random() * maxY + 20;
    
    noBtn.style.position = 'absolute';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    
    // Shrink button slightly
    noBtnScale *= 0.95;
    noBtn.style.transform = `scale(${noBtnScale})`;
    
    // Show message
    showMessage(noMessages[messageIndex % noMessages.length]);
    messageIndex++;
}

// Show message popup
function showMessage(text) {
    messagePopup.textContent = text;
    messagePopup.style.opacity = '1';
    
    setTimeout(() => {
        messagePopup.style.opacity = '0';
    }, 2000);
}

// Mouse move handler for desktop
document.addEventListener('mousemove', (e) => {
    const btnRect = noBtn.getBoundingClientRect();
    const distance = Math.sqrt(
        Math.pow(e.clientX - (btnRect.left + btnRect.width / 2), 2) +
        Math.pow(e.clientY - (btnRect.top + btnRect.height / 2), 2)
    );
    
    if (distance < 100) { // If cursor is within 100px
        moveNoButton();
    }
});

// Touch move handler for mobile
document.addEventListener('touchmove', (e) => {
    const touch = e.touches[0];
    const btnRect = noBtn.getBoundingClientRect();
    const distance = Math.sqrt(
        Math.pow(touch.clientX - (btnRect.left + btnRect.width / 2), 2) +
        Math.pow(touch.clientY - (btnRect.top + btnRect.height / 2), 2)
    );
    
    if (distance < 150) { // Slightly larger for touch
        moveNoButton();
    }
});

// Prevent default touch behavior on buttons
yesBtn.addEventListener('touchstart', (e) => e.preventDefault());
noBtn.addEventListener('touchstart', (e) => e.preventDefault());