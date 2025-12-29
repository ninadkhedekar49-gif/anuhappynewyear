let noClickCount = 0;
let catMusicPlaying = false; // Track if music is playing

// --- Utility Functions ---

function createHeart(x, y) {
    const heart = document.createElement('span');
    heart.className = 'heart';
    heart.innerHTML = '💖'; // Heart emoji
    document.getElementById('heart-explosion-container').appendChild(heart);

    const startX = x || Math.random() * window.innerWidth;
    const startY = y || Math.random() * window.innerHeight;

    heart.style.left = `${startX}px`;
    heart.style.top = `${startY}px`;

    // Randomize direction and distance for a more organic explosion
    const angle = Math.random() * Math.PI * 2; // Full circle
    const distance = Math.random() * 100 + 50; // 50 to 150px
    const endX = startX + distance * Math.cos(angle) - (heart.offsetWidth / 2);
    const endY = startY + distance * Math.sin(angle) - (heart.offsetHeight / 2);

    heart.style.setProperty('--x', `${endX - startX}px`);
    heart.style.setProperty('--y', `${endY - startY}px`);
    heart.style.setProperty('--end-x', `${(Math.random() - 0.5) * 200}px`); // More random float
    heart.style.setProperty('--end-y', `${(Math.random() - 0.5) * 200 - 150}px`); // Float upwards

    heart.style.animation = `heart-float-fade 2s forwards`;

    heart.addEventListener('animationend', () => {
        heart.remove();
    });
}

function triggerHeartExplosion(count = 10, startX, startY) {
    const container = document.getElementById('heart-explosion-container');
    container.classList.remove('hidden');
    // Determine a central point for the explosion if not provided
    const centerX = startX || window.innerWidth / 2;
    const centerY = startY || window.innerHeight / 2;

    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            // Slight variation around the center
            const randomX = centerX + (Math.random() - 0.5) * 50;
            const randomY = centerY + (Math.random() - 0.5) * 50;
            createHeart(randomX, randomY);
        }, i * 50); // Stagger appearance
    }
    setTimeout(() => {
        container.classList.add('hidden');
    }, count * 50 + 2000); // Hide container after all hearts have faded
}

function createFirework(x, y) {
    const firework = document.createElement('div');
    firework.className = 'firework';
    firework.style.left = `${x}px`;
    firework.style.top = `${y}px`;
    document.getElementById('fireworks-container').appendChild(firework);

    firework.addEventListener('animationend', () => {
        firework.remove();
    });
}

function triggerFireworks(count = 10) {
    const container = document.getElementById('fireworks-container');
    container.classList.remove('hidden');
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight * 0.7; // Focus on upper part
            createFirework(x, y);
        }, i * 200);
    }
    setTimeout(() => {
        container.classList.add('hidden');
    }, count * 200 + 1000); // Hide container after last firework
}


// --- Page 1: Countdown Logic (index.html) ---

const targetDate = new Date('January 1, 2026 00:00:00').getTime();
let countdownInterval;

function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const formatTime = (time) => String(time).padStart(2, '0');

    if (document.getElementById('days')) document.getElementById('days').innerText = formatTime(days);
    if (document.getElementById('hours')) document.getElementById('hours').innerText = formatTime(hours);
    if (document.getElementById('minutes')) document.getElementById('minutes').innerText = formatTime(minutes);
    if (document.getElementById('seconds')) document.getElementById('seconds').innerText = formatTime(seconds);

    if (distance < 0) {
        clearInterval(countdownInterval);
        if (document.getElementById('countdown')) document.getElementById('countdown').classList.add('hidden');
        const newYearMessage = document.getElementById('new-year-message');
        if (newYearMessage) {
            newYearMessage.classList.remove('hidden');
            // Animate message in
            setTimeout(() => {
                newYearMessage.style.transform = 'scale(1)';
                newYearMessage.style.opacity = '1';
            }, 50); // Small delay for CSS transition to apply

            const nextButton = document.getElementById('next-button');
            if (nextButton) {
                nextButton.classList.remove('scale-0', 'opacity-0');
                nextButton.classList.add('scale-100', 'opacity-100');
            }
        }
        triggerFireworks(15); // Trigger a bigger firework display
    }
}

function initializeCountdown() {
    if (document.getElementById('countdown')) { // Only run if on countdown page
        updateCountdown();
        countdownInterval = setInterval(updateCountdown, 1000);
    }
}


// --- Page 2: Cat Talk Logic (cat-talk.html) ---

let catTalkInterval;

function startCatTalkingAnimation() {
    const catMouth = document.querySelector('.cat-mouth');
    if (!catMouth) return;
    catMouth.classList.add('open');
    catTalkInterval = setInterval(() => {
        catMouth.classList.toggle('open');
    }, 500); // Toggle mouth every 0.5 seconds
}

function stopCatTalkingAnimation() {
    clearInterval(catTalkInterval);
    const catMouth = document.querySelector('.cat-mouth');
    if (catMouth) {
        catMouth.classList.remove('open');
        catMouth.style.opacity = '0'; // Ensure mouth is fully hidden when not talking
    }
}

function playCatMusic() {
    const audio = document.getElementById('cat-music');
    if (audio && !catMusicPlaying) {
        audio.volume = 0.6; // Adjust volume as needed
        audio.play().then(() => {
            catMusicPlaying = true;
            console.log("Cat music started.");
        }).catch(error => {
            console.error("Failed to play cat music:", error);
            // This often happens if user hasn't interacted with the page yet.
            // A common workaround is to play after the first user interaction.
        });
    }
}

function stopCatMusic() {
    const audio = document.getElementById('cat-music');
    if (audio && catMusicPlaying) {
        audio.pause();
        audio.currentTime = 0; // Reset to start
        catMusicPlaying = false;
        console.log("Cat music stopped.");
    }
}


function initializeCatPage() {
    const yesButton = document.getElementById('yes-button');
    const noButton = document.getElementById('no-button');
    const catMessage = document.getElementById('cat-message');
    const catOptions = document.getElementById('cat-options');
    const audio = document.getElementById('cat-music');

    // Autoplay music with interaction fallback
    const playMusicOnInteraction = () => {
        playCatMusic();
        document.removeEventListener('click', playMusicOnInteraction);
        document.removeEventListener('keydown', playMusicOnInteraction);
    };
    document.addEventListener('click', playMusicOnInteraction, { once: true });
    document.addEventListener('keydown', playMusicOnInteraction, { once: true });


    startCatTalkingAnimation();

    if (yesButton) {
        yesButton.addEventListener('click', () => {
            stopCatTalkingAnimation();
            stopCatMusic();
            catOptions.classList.add('opacity-0'); // Fade out buttons
            catMessage.innerText = "Aww, you're the best! I knew you'd say yes! You melt my heart! ❤️";
            triggerHeartExplosion(20, catOptions.getBoundingClientRect().left + catOptions.offsetWidth / 2, catOptions.getBoundingClientRect().top + catOptions.offsetHeight / 2); // Explode hearts from buttons area

            // Create "Continue to Proposal!" button
            const continueButton = document.createElement('a');
            continueButton.href = 'proposal.html';
            continueButton.className = 'mt-8 px-8 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white font-bold rounded-full shadow-lg transform hover:scale-105 active:scale-95 transition-transform duration-300 button-pulse block mx-auto w-fit';
            continueButton.innerText = 'Continue to Proposal! 💍';
            continueButton.style.opacity = '0'; // Start hidden
            setTimeout(() => {
                catOptions.replaceWith(continueButton); // Replace options with new button
                setTimeout(() => {
                    continueButton.style.opacity = '1'; // Fade in
                }, 50); // Small delay to apply transition
            }, 500); // Wait for options to fade out
        });
    }

    if (noButton) {
        noButton.addEventListener('click', () => {
            noClickCount++;
            stopCatTalkingAnimation(); // Stop talking temporarily
            catOptions.classList.add('opacity-0'); // Fade out buttons briefly

            setTimeout(() => {
                catOptions.classList.remove('opacity-0'); // Fade back in

                if (noClickCount === 1) {
                    catMessage.innerText = "How you dare?! Meow, are you serious? Please reconsider! 🥺";
                    startCatTalkingAnimation(); // Resume talking
                } else {
                    catMessage.innerText = "No more 'no's! My heart can't take it! Let's just say YES! 💕";
                    // Forcibly set options to only 'Yes' or simulate click
                    if (yesButton) {
                        noButton.style.display = 'none'; // Hide the 'No' button
                        yesButton.click(); // Programmatically click 'Yes'
                    }
                }
            }, 500); // Wait for fade out, then update message and fade back in
        });
    }
}


// --- Page 3: Proposal Logic (proposal.html) ---

function initializeProposalPage() {
    const yesProposalButton = document.getElementById('yes-proposal');
    const noProposalButton = document.getElementById('no-proposal');
    const proposalQuestion = document.getElementById('proposal-question');
    const proposalOptions = document.getElementById('proposal-options');
    const proposalResponse = document.getElementById('proposal-response');
    const firecrackerVideo = document.getElementById('firecracker-video');

    if (firecrackerVideo) {
        firecrackerVideo.play().catch(e => console.error("Video autoplay failed:", e));
    }


    if (yesProposalButton) {
        yesProposalButton.addEventListener('click', () => {
            proposalOptions.classList.add('hidden'); // Hide buttons
            proposalQuestion.classList.add('hidden'); // Hide question
            
            // Show the special message
            proposalResponse.classList.remove('hidden');
            setTimeout(() => {
                proposalResponse.style.transform = 'scale(1)';
                proposalResponse.style.opacity = '1';
            }, 50); // Small delay for CSS transition to apply

            if (firecrackerVideo) {
                firecrackerVideo.muted = false; // Unmute video on interaction
                firecrackerVideo.play();
            }
            triggerHeartExplosion(30, window.innerWidth / 2, window.innerHeight / 2); // Grand heart explosion
        });
    }

    if (noProposalButton) {
        noProposalButton.addEventListener('click', () => {
            proposalOptions.classList.add('hidden'); // Hide buttons
            proposalQuestion.classList.add('hidden'); // Hide question
            
            proposalResponse.classList.remove('hidden');
            proposalResponse.innerText = "Oh... My heart is truly broken. 💔 But I'll never give up on us.";
            proposalResponse.style.transform = 'scale(1)';
            proposalResponse.style.opacity = '1';
            proposalResponse.classList.add('text-red-300'); // Make text red for sadness

            if (firecrackerVideo) {
                firecrackerVideo.pause();
            }
        });
    }
}