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

const script = document.createElement("script");
script.src = chrome.runtime.getURL("script.js");
script.onload = () => script.remove();

(document.head || document.documentElement).appendChild(script);