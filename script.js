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
bunny.addEventListener("animationend", (event) => {
    if (event.animationName === "bunny-wake") {
        bunny.classList.remove("waking");
    }
});


bunny.addEventListener("animationend", (event) => {
    if (event.animationName === "bunny-hop") {
        bunny.classList.remove("hopping");
    }
});

const bunnyMessage = document.querySelector(".bunny-message");

let messageTimer;
let isSleeping = false;
let sleepTimer;
let wakeTimer;

function wakeMochi() {
    if (!isSleeping) return;

    isSleeping = false;

    clearTimeout(sleepTimer);
    clearTimeout(wakeTimer);

    bunny.classList.remove("sleeping");
    bunny.classList.add("waking");

    bunnyMessage.textContent = "Mmm... five more minutes? 💤";
    bunnyMessage.classList.add("show-message");

    clearTimeout(messageTimer);

    messageTimer = setTimeout(() => {
        bunnyMessage.classList.remove("show-message");
    }, 3000);

    scheduleSleep();
}

bunnyClickTarget.addEventListener("click", () => {
        if (isSleeping) {
        wakeMochi();
        return;
    }

    if (bunny.classList.contains("hopping")) return;

    bunny.classList.add("hopping");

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
        if (!isSleeping && !bunny.classList.contains("hopping")) {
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
        if (isSleeping) {
            scheduleEarTwitch();
            return;
        }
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
        if (isSleeping) {
            scheduleIdleMessage();
            return;
        }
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

function scheduleSleep() {
    const randomDelay = Math.floor(Math.random() * 300000) + 300000;

    sleepTimer = setTimeout(() => {
        if (isSleeping) return;

        isSleeping = true;
        bunny.classList.add("sleeping");

        const napDuration = Math.floor(Math.random() * 30000) + 30000;

        wakeTimer = setTimeout(() => {
            wakeMochi();
        }, napDuration);

    }, randomDelay);
}

scheduleSleep();
