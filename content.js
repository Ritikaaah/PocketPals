console.log("Pocket Pals is ready! 🐰");

const bunnyContainer = document.createElement("div");

bunnyContainer.className = "bunny extension-bunny";

bunnyContainer.innerHTML = `
    <div class="bunny-character">
        <div class="bunny-motion">

            <div class="bunny-ears">
                <div class="bunny-ear left">
                    <div class="bunny-ear-inner"></div>
                </div>

                <div class="bunny-ear right">
                    <div class="bunny-ear-inner"></div>
                </div>
            </div>

            <div class="bunny-tail"></div>

            <div class="bunny-body">
                <div class="bunny-body-inner">
                    <div class="bunny-belly"></div>
                </div>
            </div>

            <div class="bunny-paw left"></div>
            <div class="bunny-paw right"></div>

            <div class="bunny-head">
                <div class="bunny-face">
                    <div class="bunny-eye left"></div>
                    <div class="bunny-eye right"></div>
                    <div class="bunny-nose"></div>
                    <div class="bunny-mouth"></div>
                    <div class="bunny-cheeks left"></div>
                    <div class="bunny-cheeks right"></div>
                </div>
            </div>

        </div>

        <div class="bunny-message"></div>
    </div>
`;

document.body.appendChild(bunnyContainer);

let isDragging = false;
let hasMoved = false;

let startX = 0;
let startY = 0;

let offsetX = 0;
let offsetY = 0;

let isWalking = false;
let walkTimer = null;

bunnyContainer.addEventListener("pointerdown", (event) => {
    clearTimeout(walkTimer);
    isWalking = false;

    bunnyContainer.classList.remove("walking");
    bunnyContainer.classList.remove("facing-left");

    isDragging = true;
    hasMoved = false;

    const rect = bunnyContainer.getBoundingClientRect();

    startX = event.clientX;
    startY = event.clientY;

    offsetX = event.clientX - rect.left;
    offsetY = event.clientY - rect.top;

    bunnyContainer.setPointerCapture(event.pointerId);
});

bunnyContainer.addEventListener("pointermove", (event) => {
    if (!isDragging) return;

    const distanceX = event.clientX - startX;
    const distanceY = event.clientY - startY;

    // Wait until the pointer moves at least 6 pixels
    if (!hasMoved && Math.hypot(distanceX, distanceY) < 6) {
        return;
    }

    // Start dragging only after the threshold is crossed
    if (!hasMoved) {
        hasMoved = true;

        const rect = bunnyContainer.getBoundingClientRect();

        bunnyContainer.style.left = `${rect.left}px`;
        bunnyContainer.style.top = `${rect.top}px`;

        bunnyContainer.style.right = "auto";
        bunnyContainer.style.bottom = "auto";
    }

    bunnyContainer.style.left = `${event.clientX - offsetX}px`;
    bunnyContainer.style.top = `${event.clientY - offsetY}px`;
});

bunnyContainer.addEventListener("pointerup", () => {
    isDragging = false;

    clearTimeout(walkTimer);
    scheduleWandering();
});

bunnyContainer.addEventListener("pointercancel", () => {
    isDragging = false;

    clearTimeout(walkTimer);
    scheduleWandering();
});

function scheduleWandering() {
    const randomDelay = Math.floor(Math.random() * 7000) + 8000;

    walkTimer = setTimeout(() => {
        if (bunnyContainer.querySelector(".bunny-motion").classList.contains("sleeping")) {
            scheduleWandering();
            return;
        }
        if (isDragging) {
            scheduleWandering();
            return;
        }

        isWalking = true;

        const rect = bunnyContainer.getBoundingClientRect();

        const actualWidth = bunnyContainer.offsetWidth;
        const scaleOffset = actualWidth - rect.width;

        // Convert the visible position into the correct CSS position
        const currentLeft = rect.left - scaleOffset;

        bunnyContainer.style.left = `${currentLeft}px`;
        bunnyContainer.style.right = "auto";

        // Allow the browser to register his starting position
        void bunnyContainer.offsetWidth;

        // Keep Mochi inside the visible browser window
        const maxLeft = window.innerWidth - actualWidth - 20;

        const direction = Math.random() < 0.5 ? -1 : 1;
        if (direction === -1) {
            bunnyContainer.classList.add("facing-left");
        } else {
            bunnyContainer.classList.remove("facing-left");
        }
        const distance = Math.floor(Math.random() * 100) + 50;

        const targetLeft = Math.max(
            0,
            Math.min(maxLeft, currentLeft + direction * distance)
        );

        bunnyContainer.classList.add("walking");
        bunnyContainer.style.left = `${targetLeft}px`;
        bunnyContainer.style.right = "auto";

        setTimeout(() => {
            isWalking = false;
            bunnyContainer.classList.remove("walking");
            bunnyContainer.classList.remove("facing-left");
            scheduleWandering();
        }, 1600);

    }, randomDelay);
}

scheduleWandering();

const script = document.createElement("script");
script.src = chrome.runtime.getURL("script.js");
script.onload = () => script.remove();

(document.head || document.documentElement).appendChild(script);