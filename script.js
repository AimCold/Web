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

function showGift(gift) {
    const giftSrc = resolveGiftSrc(gift.picture);
    const rot = Math.floor(Math.random() * 11) - 5; // -5 to 5 deg

    const image = document.createElement("img");
    image.src = giftSrc;
    image.className = "gift";
    image.style.left = gift.x + "%";
    image.style.top = gift.y + "%";
    image.style.setProperty("--rot", rot + "deg");
}
function resolveGiftSrc(picture) {
    return giftAliases[picture] || picture;
}
    const image = document.createElement("img");
    image.src = resolveGiftSrc(gift.picture);
    image.className = "gift";
    image.style.left = gift.x + "%";
    image.style.top = gift.y + "%";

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