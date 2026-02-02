const GAME_SETTINGS = {
    imageThresholds: [10, 20], 
    
    images: [
        "./images/png-clipart-sound-particles-graphic-dynamic-music-background-light-abstract-black-energy.png",
        "./images/png-clipart-sound-particles-graphic-dynamic-music-background-light-abstract-black-energy.png"  // Вторая картинка
    ],

    imageNames: [
        "Пестик1",
        "Пестик2"  
    ]
};

let score = 0;
let currentIndex = 0;
let isAnimating = false;

const scoreElement = document.getElementById('score');
const mainImageElement = document.getElementById('main-image');
const staticImageElement = document.getElementById('static-image');
const imageNumberElement = document.getElementById('image-number');
const clickButton = document.getElementById('click-button');
const progressFill = document.getElementById('progress-fill');
const progressText = document.getElementById('progress-text');

function handleClick() {
    score += 1;
    updateScoreUI();
    updateProgress();
    animateMainImage();
}

function animateMainImage() {
    if (isAnimating) return;
    
    isAnimating = true;
    
    mainImageElement.classList.add('image-scale', 'image-rotate');
    
    setTimeout(() => {
        mainImageElement.classList.remove('image-scale', 'image-rotate');
        isAnimating = false;
    }, 600);
}

function updateScoreUI() {
    scoreElement.textContent = score;
}

function updateProgress() {
    let progressPercent;
    
    if (score >= GAME_SETTINGS.imageThresholds[GAME_SETTINGS.imageThresholds.length - 1]) {
        progressPercent = 100;
        currentIndex = GAME_SETTINGS.imageThresholds.length;
    } else {
        let prevThreshold = 0;
        let nextThreshold = GAME_SETTINGS.imageThresholds[0];
        
        for (let i = 0; i < GAME_SETTINGS.imageThresholds.length; i++) {
            if (score < GAME_SETTINGS.imageThresholds[i]) {
                nextThreshold = GAME_SETTINGS.imageThresholds[i];
                prevThreshold = i === 0 ? 0 : GAME_SETTINGS.imageThresholds[i - 1];
                currentIndex = i;
                break;
            }
        }
        
        const range = nextThreshold - prevThreshold;
        const progressInRange = score - prevThreshold;
        progressPercent = (progressInRange / range) * 100;
    }

    if (currentIndex < GAME_SETTINGS.images.length) {
        if (currentIndex === 0) {
            changeImage(0);
        } else if (currentIndex > 0 && score >= GAME_SETTINGS.imageThresholds[currentIndex - 1]) {
            changeImage(currentIndex);
        }
    }

    progressPercent = Math.min(Math.max(progressPercent, 0), 100);
    
    progressFill.style.width = `${progressPercent}%`;
    progressText.textContent = `${Math.round(progressPercent)}%`;
}

function changeImage(imageIndex) {
    if (imageIndex < GAME_SETTINGS.images.length) {

        mainImageElement.style.opacity = '0.7';
        
        setTimeout(() => {
            mainImageElement.src = GAME_SETTINGS.images[imageIndex];
            imageNumberElement.textContent = GAME_SETTINGS.imageNames[imageIndex];
            mainImageElement.style.opacity = '1';

            mainImageElement.classList.add('image-scale');
            setTimeout(() => {
                mainImageElement.classList.remove('image-scale');
            }, 300);
        }, 200);
    }
}

function initGame() {
    console.log('GET STARTED!');
    updateScoreUI();
    updateProgress();
    changeImage(0);

    staticImageElement.src = "./images/images1.png";
    
    clickButton.addEventListener('click', handleClick);

    mainImageElement.addEventListener('click', function() {
        score += 1;
        updateScoreUI();
        updateProgress();
        animateMainImage();
    });

    staticImageElement.style.pointerEvents = 'auto'; 
    staticImageElement.addEventListener('click', function() {
        staticImageElement.style.transform = 'scale(0.95)';
        setTimeout(() => {
            staticImageElement.style.transform = 'scale(1)';
        }, 200);
    });
}

window.addEventListener('load', initGame);