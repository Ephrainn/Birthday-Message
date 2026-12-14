// Elements
const recipientGreeting = document.getElementById('recipient-greeting');
const messageText = document.getElementById('message-text');
const senderDisplay = document.getElementById('sender-display');
const mainContainer = document.getElementById('main-container');
const successView = document.getElementById('success-view');
const landingPage = document.getElementById('landing-page');
const createPage = document.getElementById('creation-page');
const letsGoBtn = document.getElementById('lets-go-btn');
const copyLinkBtn = document.getElementById('copy-link-btn');
const openCardBtn = document.getElementById('open-card-btn');
const cardFront = document.getElementById('card-front');
const cardInside = document.getElementById('card-inside');
const celebrateMoreBtn = document.getElementById('celebrate-more-btn');

// Data encoding helpers
function encodeData(data) {
    return JSON.stringify(data);
}

function decodeData(str) {
    if (!str) return null;
    try {
        return JSON.parse(str);
    } catch (e) {
        try {
            return JSON.parse(decodeURIComponent(escape(atob(str))));
        } catch (e2) {
            return null;
        }
    }
}

function renderMessage(data) {
    const giftBoxContainer = document.getElementById('gift-box-container');
    const giftBox = document.getElementById('gift-box');
    const insideGreeting = document.getElementById('inside-greeting');

    recipientGreeting.innerText = data.to ? `Special delivery for ${data.to}! 🎈` : 'For the Birthday Star!';
    insideGreeting.innerText = data.to ? `Happy Birthday, ${data.to}!` : 'Happy Birthday!';
    messageText.innerText = data.msg ? `"${data.msg}"` : 'Sending you the warmest birthday wishes for a fantastic year ahead! 🎂';
    senderDisplay.innerText = data.from ? `- ${data.from}` : '- Your Secret Admirer';

    giftBoxContainer.classList.remove('hidden');

    giftBox.addEventListener('click', () => {
        giftBoxContainer.classList.add('hidden');
        mainContainer.classList.remove('hidden');
        startConfetti();
    }, { once: true });
}

// URL Init
window.addEventListener('load', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const encoded = urlParams.get('v');
    const data = encoded ? decodeData(encoded) : null;

    if (data) {
        renderMessage(data);
    } else {
        landingPage.classList.remove('hidden');
        startConfetti();
    }
});

// Navigation
letsGoBtn.addEventListener('click', () => {
    landingPage.classList.add('hidden');
    createPage.classList.remove('hidden');
});

// Card reveal
openCardBtn.addEventListener('click', () => {
    cardFront.classList.add('hidden');
    cardInside.classList.remove('hidden');
    startConfetti();
});

celebrateMoreBtn.addEventListener('click', () => {
    mainContainer.classList.add('hidden');
    successView.classList.remove('hidden');
    startConfetti();
});

// Copy link
copyLinkBtn.addEventListener('click', () => {
    const payload = {
        from: document.getElementById('sender-name').value.trim(),
        to: document.getElementById('recipient-name').value.trim(),
        msg: document.getElementById('custom-message').value.trim(),
    };

    const url = new URL(window.location.href);
    url.searchParams.set('v', encodeData(payload));
    const finalUrl = url.toString();

    function onCopied() {
        const original = copyLinkBtn.innerText;
        copyLinkBtn.innerText = 'Copied! ✅';
        setTimeout(() => copyLinkBtn.innerText = original, 2000);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(finalUrl).then(onCopied).catch(() => fallbackCopy(finalUrl, onCopied));
    } else {
        fallbackCopy(finalUrl, onCopied);
    }
});

function fallbackCopy(text, onSuccess) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    try {
        document.execCommand('copy');
        onSuccess();
    } catch (err) {
        alert('Could not copy automatically. Please copy this link manually:\n\n' + text);
    }
    document.body.removeChild(textarea);
}

// 3D Tilt Effect
document.addEventListener('mousemove', (e) => {
    if (mainContainer.classList.contains('hidden')) return;

    const card = document.querySelector('.premium-card');
    if (!card) return;

    const x = (window.innerWidth / 2 - e.pageX) / 25;
    const y = (window.innerHeight / 2 - e.pageY) / 25;

    card.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
});

// Confetti Engine
function startConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const pieces = [];
    const colors = ['#ff9f43', '#feca57', '#ff6b6b', '#ff9ff3', '#48dbfb', '#1dd1a1'];

    for (let i = 0; i < 150; i++) {
        pieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            size: Math.random() * 10 + 5,
            color: colors[Math.floor(Math.random() * colors.length)],
            speed: Math.random() * 3 + 2,
            rotation: Math.random() * 360,
            rotSpeed: Math.random() * 10 - 5
        });
    }

    function update() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        pieces.forEach((p) => {
            p.y += p.speed;
            p.rotation += p.rotSpeed;
            if (p.y > canvas.height) p.y = -20;

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation * Math.PI / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            ctx.restore();
        });
        requestAnimationFrame(update);
    }

    update();
}
