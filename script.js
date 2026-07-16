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

May all your dreams come true.

Ameen.

❤️ Happy Birthday Once Again ❤️

Forever your loving sister,

Sidra`;

button.addEventListener("click", openGift);

function openGift() {

    music.play().catch(() => {});

    document.querySelector(".container").style.display = "none";

    surprise.style.display = "block";

    startTyping();

    createBalloons();
    
}

function startTyping() {

    typing.innerHTML = "";

    let index = 0;

    function type() {

        if (index < message.length) {

            typing.innerHTML += message.charAt(index);

            index++;

            setTimeout(type, 35);

        }

    }

    type();

}

function createBalloons() {

    const holder = document.getElementById("balloons");

    holder.innerHTML = "";

    const emojis = ["🎈","🎉","✨","💛","❤️"];

    for (let i = 0; i < 35; i++) {

        const balloon = document.createElement("div");

        balloon.className = "balloon";

        balloon.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];

        balloon.style.left = Math.random() * 100 + "%";

        balloon.style.fontSize = (25 + Math.random() * 20) + "px";

        balloon.style.animationDuration = (5 + Math.random() * 6) + "s";

        balloon.style.animationDelay = Math.random() * 5 + "s";

        holder.appendChild(balloon);


    }

}

function celebration() {
    const symbols = ["✨", "🎉", "💛", "❤️", "🌸"];

    setInterval(() => {

        const item = document.createElement("div");

        item.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];

        item.style.position = "fixed";
        item.style.left = Math.random() * window.innerWidth + "px";
        item.style.top = "-30px";
        item.style.fontSize = (20 + Math.random() * 20) + "px";
        item.style.pointerEvents = "none";
        item.style.transition = "transform 5s linear, opacity 5s linear";
        item.style.zIndex = "9999";

        document.body.appendChild(item);

        setTimeout(() => {
            item.style.transform = "translateY(" + (window.innerHeight + 100) + "px)";
            item.style.opacity = "0";
        }, 50);

        setTimeout(() => {
            item.remove();
        }, 5000);

    }, 500);
}

// Start celebration after opening the gift
button.addEventListener("click", celebration);
