const button = document.getElementById("openBtn");
const letter = document.getElementById("letter");
const typing = document.getElementById("typing");

const message = `Happy Birthday to my dearest little sister, Kinza! ❤️

You have always been one of the most precious people in my life. Since your childhood, I loved taking you everywhere with me, caring for you, and doing everything I could to make you happy.

I always tried my best to fulfill your wishes and see a smile on your face.

No matter how far apart we are, you will always have a special place in my heart.

I miss you so much, and I pray that Allah blesses you with happiness, good health, success, and endless joy.

May all your dreams come true and may your life always be filled with love and peace.

Happy Birthday once again, my beautiful sister.

With all my love,

❤️ Your Loving Sister,
Sidra`;

button.addEventListener("click", () => {
    letter.style.display = "block";
    button.style.display = "none";

    let i = 0;
    typing.innerHTML = "";

    function typeWriter() {
        if (i < message.length) {
            typing.innerHTML += message.charAt(i);
            i++;
            setTimeout(typeWriter, 35);
        }
    }

    typeWriter();
});

// Floating balloons
const balloons = document.getElementById("balloons");
const emojis = ["🎈","💜","🎉","✨","❤️"];

for (let i = 0; i < 40; i++) {
    const b = document.createElement("div");
    b.className = "balloon";
    b.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];

    b.style.left = Math.random() * 100 + "%";
    b.style.animationDuration = (5 + Math.random() * 5) + "s";
    b.style.animationDelay = Math.random() * 5 + "s";
    b.style.fontSize = (25 + Math.random() * 25) + "px";

    balloons.appendChild(b);
  }
