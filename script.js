const messages = [
    "Hewwooo! 💗",
    "You called?",
    "Can I have a snack? 🥕",
    "I'm just a lil bun.",
    "Sending bunny hugs!",
    "Psst... take a break!",
    "You're doing great!",
    "Boop! 🐰",
    "Drink Some Water! 💧"
];

const bunny = document.querySelector(".bunny-motion");
const bunnyClickTarget = document.querySelector(".extension-bunny") || bunny;

bunnyClickTarget.addEventListener("click", () => {
    if (bunny.classList.contains("hopping")) return;

    bunny.classList.add("hopping");
});

bunny.addEventListener("animationend", (event) => {
    if (event.animationName === "bunny-hop") {
        bunny.classList.remove("hopping");
    }
});

const bunnyMessage = document.querySelector(".bunny-message");

let messageTimer;

bunnyClickTarget.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * messages.length);

    bunnyMessage.textContent = messages[randomIndex];
    bunnyMessage.classList.add("show-message");

    clearTimeout(messageTimer);

    messageTimer = setTimeout(() => {
        bunnyMessage.classList.remove("show-message");
    }, 3000);
});

function scheduleIdleHop() {
    const randomDelay = Math.floor(Math.random() * 10000) + 10000;

    setTimeout(() => {
        if (!bunny.classList.contains("hopping")) {
            bunny.classList.add("hopping");
        }

        scheduleIdleHop();
    }, randomDelay);
}

scheduleIdleHop();

const leftEar = document.querySelector(".bunny-ear.left");

function scheduleEarTwitch() {
    const randomDelay = Math.floor(Math.random() * 10000) + 10000;

    setTimeout(() => {
        leftEar.classList.remove("twitching");

        // Restart the animation
        void leftEar.offsetWidth;

        leftEar.classList.add("twitching");

        scheduleEarTwitch();
    }, randomDelay);
}

scheduleEarTwitch();

leftEar.addEventListener("animationend", () => {
    leftEar.classList.remove("twitching");
});

function scheduleIdleMessage() {
    const randomDelay = Math.floor(Math.random() * 10000) + 10000;

    setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * messages.length);

        bunnyMessage.textContent = messages[randomIndex];
        bunnyMessage.classList.add("show-message");

        clearTimeout(messageTimer);

        messageTimer = setTimeout(() => {
            bunnyMessage.classList.remove("show-message");
        }, 3000);

        scheduleIdleMessage();
    }, randomDelay);
}

scheduleIdleMessage();