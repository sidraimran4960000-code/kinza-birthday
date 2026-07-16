const button = document.getElementById("openBtn");
const surprise = document.getElementById("surprise");
const typing = document.getElementById("typing");
const music = document.getElementById("music");

const message = `Happy Birthday to my dearest little sister, Kinza! ❤️

You have always been one of the most precious people in my life.

Since your childhood, I loved taking you everywhere with me, caring for you, and doing everything I could to make you happy.

I always tried my best to fulfill your wishes and see a smile on your face.

No matter how far apart we are, you will always have a special place in my heart.

I miss you so much, and I pray that Allah blesses you with happiness, good health, success, and endless joy.

May every dream in your heart come true.

May Allah always keep you smiling and surrounded by love.

Ameen.

❤️ Happy Birthday Once Again ❤️

Forever your loving sister,

Sidra`;

button.addEventListener("click", () => {

    // Start music
    music.play().catch(() => {});

    // Hide welcome screen
    document.querySelector(".container").style.display = "none";

    // Show surprise
    surprise.style.display = "block";

    // Typewriter effect
    typing.innerHTML = "";
    let i = 0;

    function typeWriter() {
        if (i < message.length) {
            typing.innerHTML += message.charAt(i);
            i++;
            setTimeout(typeWriter, 35);
        }
    }

    typeWriter();

    // Create balloons
    createBalloons();

    // Simple fireworks
    fireworks();
});

function createBalloons() {

    const holder = document.getElementById("balloons");

    const emojis = ["🎈", "✨", "💛", "🎉", "❤️"];

    for (let i = 0; i < 40; i++) {

        const b = document.createElement("div");

        b.className = "balloon";

        b.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];

        b.style.left = Math.random() * 100 + "%";

        b.style.animationDuration = (5 + Math.random() * 6) + "s";

        b.style.animationDelay = Math.random() * 4 + "s";

        b.style.fontSize = (25 + Math.random() * 20
