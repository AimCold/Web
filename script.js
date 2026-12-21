const firebaseConfig = {
  apiKey: "AIzaSyCf3qysHtvkarQz66JrBcOhicdJ-xD95j0",
  authDomain: "tree-5e9f5.firebaseapp.com",
  databaseURL: "https://tree-5e9f5-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "tree-5e9f5",
  storageBucket: "tree-5e9f5.firebasestorage.app",
  messagingSenderId: "100842209179",
  appId: "1:100842209179:web:7e3ab76e0b2e46fe836b3e"
};

firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("gifts");

const tree = document.getElementById("tree");
const count = document.getElementById("count");
const hint = document.getElementById("hint");
const hangButton = document.getElementById("hangButton");
const cancelButton = document.getElementById("cancelButton");

const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");
const nameInput = document.getElementById("nameInput");
const messageInput = document.getElementById("messageInput");
const formCancel = document.getElementById("formCancel");

const readBox = document.getElementById("readBox");
const readGift = document.getElementById("readGift");
const readMessage = document.getElementById("readMessage");
const readName = document.getElementById("readName");
const closeButton = document.getElementById("closeButton");

let tapX = 0;
let tapY = 0;
let giftCount = 0;
let placing = false;
const giftAliases = {
    "gift1.png": "gift 1.png",
    "gift2.png": "gift 2.png",
    "gift3.png": "gift 3.png",
    "gift4.png": "gift 4.png"
};

function resolveGiftSrc(picture) {
    return giftAliases[picture] || picture;
}

function showGift(gift) {
    const rot = Math.floor(Math.random() * 11) - 5; // -5 to 5 deg

    const image = document.createElement("img");
    image.src = resolveGiftSrc(gift.picture);
    image.className = "gift";
    image.style.left = gift.x + "%";
    image.style.top = gift.y + "%";
    image.style.setProperty("--rot", rot + "deg");

    image.addEventListener("click", function () {
        readGift.src = resolveGiftSrc(gift.picture);
        readMessage.textContent = gift.message;
        readName.textContent = "from " + gift.name;
        readBox.showModal();
    });

    tree.appendChild(image);

    giftCount = giftCount + 1;
    count.textContent = giftCount + (giftCount === 1 ? " message!" : " messages!");
}

notebook.on("child_added", function (snapshot) {
    showGift(snapshot.val());
});

hangButton.addEventListener("click", function () {
    placing = true;
    tree.classList.add("placing");
    hint.hidden = false;
    hangButton.hidden = true;
    cancelButton.hidden = false;
});

function stopPlacing() {
    placing = false;
    tree.classList.remove("placing");
    hint.hidden = true;
    hangButton.hidden = false;
    cancelButton.hidden = true;
}

cancelButton.addEventListener("click", stopPlacing);

tree.addEventListener("click", function (event) {
    if (!placing) return;

    const box = tree.getBoundingClientRect();
    tapX = Math.round((event.clientX - box.left) / box.width * 100);
    tapY = Math.round((event.clientY - box.top) / box.height * 100);

    stopPlacing();
    writeBox.showModal();
});

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const message = messageInput.value.trim();
    if (!name || !message) return;

    const picture = form.querySelector("input[name='gift']:checked").value;

    notebook.push({
        name: name,
        message: message,
        picture: picture,
        x: tapX,
        y: tapY
    });

    messageInput.value = "";
    writeBox.close();
});

formCancel.addEventListener("click", function () {
    writeBox.close();
});

closeButton.addEventListener("click", function () {
    readBox.close();
});
const snowCanvas = document.getElementById("snowCanvas");
const snowCtx = snowCanvas ? snowCanvas.getContext("2d") : null;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (snowCanvas && snowCtx && !prefersReducedMotion) {
    let flakes = [];

    function resizeSnow() {
        const dpr = window.devicePixelRatio || 1;
        snowCanvas.width = Math.floor(window.innerWidth * dpr);
        snowCanvas.height = Math.floor(window.innerHeight * dpr);
        snowCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const count = Math.min(90, Math.max(35, Math.floor(window.innerWidth / 16)));
        flakes = Array.from({ length: count }, () => ({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            r: 1.2 + Math.random() * 2.6,
            speedY: 0.6 + Math.random() * 1.4,
            drift: (Math.random() - 0.5) * 0.6,
            phase: Math.random() * Math.PI * 2,
            alpha: 0.35 + Math.random() * 0.55
        }));
    }

    function tickSnow() {
        snowCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        for (const f of flakes) {
            f.phase += 0.015;
            f.y += f.speedY;
            f.x += f.drift + Math.sin(f.phase) * 0.35;

            if (f.y > window.innerHeight + 8) {
                f.y = -8;
                f.x = Math.random() * window.innerWidth;
            }
            if (f.x > window.innerWidth + 8) f.x = -8;
            if (f.x < -8) f.x = window.innerWidth + 8;

            snowCtx.beginPath();
            snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            snowCtx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
            snowCtx.fill();
        }

        requestAnimationFrame(tickSnow);
    }

    resizeSnow();
    window.addEventListener("resize", resizeSnow);
    requestAnimationFrame(tickSnow);
}
