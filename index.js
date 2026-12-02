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
const uploadBtn = document.getElementById('upload-btn');
const photoUpload = document.getElementById('photo-upload');
const fileName = document.getElementById('file-name');
const imagePreviewContainer = document.getElementById('image-preview-container');
const imagePreviewList = document.getElementById('image-preview-list');
const removeImageBtn = document.getElementById('remove-image');
const photoUrlInput = document.getElementById('photo-url');

let selectedPhotoData = [];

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

function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(file);
    });
}

function showPhotoPreview(sources, label = 'Images ready') {
    imagePreviewList.innerHTML = '';

    if (sources.length > 0) {
        sources.forEach((src) => {
            const img = document.createElement('img');
            img.src = src;
            img.alt = 'Selected preview';
            imagePreviewList.appendChild(img);
        });
        imagePreviewContainer.classList.remove('hidden');
    } else {
        imagePreviewContainer.classList.add('hidden');
    }

    fileName.textContent = label;
}

function clearPhotoSelection() {
    selectedPhotoData = [];
    imagePreviewList.innerHTML = '';
    imagePreviewContainer.classList.add('hidden');
    fileName.textContent = 'No file chosen';
    photoUpload.value = '';
}

function renderFloatingPhotos(photoSources) {
    const layer = document.getElementById('photo-float-layer');
    if (!layer) return;

    layer.innerHTML = '';

    if (!photoSources.length) return;

    photoSources.forEach((src, index) => {
        const photo = document.createElement('img');
        photo.className = 'floating-photo';
        photo.src = src;
        photo.alt = 'Floating memory';

        const size = 90 + Math.random() * 80;
        const left = 5 + Math.random() * 90;
        const duration = 10 + Math.random() * 6;
        const delay = (index % 4) * 0.4 + Math.random() * 1.2;
        const rotation = Math.random() * 24 - 12;

        photo.style.left = `${left}%`;
        photo.style.width = `${size}px`;
        photo.style.height = `${size}px`;
        photo.style.animationDuration = `${duration}s`;
        photo.style.animationDelay = `${delay}s`;
        photo.style.transform = `rotate(${rotation}deg)`;

        layer.appendChild(photo);
    });
}

function renderMessage(data) {
    const giftBoxContainer = document.getElementById('gift-box-container');
    const giftBox = document.getElementById('gift-box');
    const memoryPhoto = document.getElementById('memory-photo');
    const insideGreeting = document.getElementById('inside-greeting');
    const photoSources = Array.isArray(data.photo) ? data.photo : data.photo ? [data.photo] : [];

    recipientGreeting.innerText = data.to ? `Special delivery for ${data.to}! 🎈` : 'For the Birthday Star!';
    insideGreeting.innerText = data.to ? `Happy Birthday, ${data.to}!` : 'Happy Birthday!';
    messageText.innerText = data.msg ? `"${data.msg}"` : 'Sending you the warmest birthday wishes for a fantastic year ahead! 🎂';
    senderDisplay.innerText = data.from ? `- ${data.from}` : '- Your Secret Admirer';

    if (photoSources.length > 0) {
        memoryPhoto.src = photoSources[0];
        memoryPhoto.style.display = 'block';
        renderFloatingPhotos(photoSources);
    } else {
        memoryPhoto.style.display = 'none';
        renderFloatingPhotos([]);
    }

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

// Heartfelt reveal logic - Open Card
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

// Image upload handling
uploadBtn.addEventListener('click', () => {
    photoUpload.click();
});

photoUpload.addEventListener('change', async (event) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;

    try {
        const loadedPhotos = [];
        for (const file of files) {
            loadedPhotos.push(await readFileAsDataUrl(file));
        }

        selectedPhotoData = loadedPhotos;
        showPhotoPreview(selectedPhotoData, files.length === 1 ? files[0].name : `${files.length} images selected`);
    } catch (error) {
        console.error('Unable to read image:', error);
        clearPhotoSelection();
    }
});

removeImageBtn.addEventListener('click', () => {
    clearPhotoSelection();
});

// Link Generation
copyLinkBtn.addEventListener('click', () => {
    const payload = {
        from: document.getElementById('sender-name').value.trim(),
        to: document.getElementById('recipient-name').value.trim(),
        photo: selectedPhotoData.length ? selectedPhotoData : (photoUrlInput.value.trim() ? photoUrlInput.value.trim() : []),
        msg: document.getElementById('custom-message').value.trim(),
    };

    const url = new URL(window.location.href);
    url.searchParams.set('v', encodeData(payload));

    navigator.clipboard.writeText(url.toString()).then(() => {
        const original = copyLinkBtn.innerText;
        copyLinkBtn.innerText = 'Copied! ✅';
        setTimeout(() => copyLinkBtn.innerText = original, 2000);
    });
});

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
