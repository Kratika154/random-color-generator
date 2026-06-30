const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const favBtn = document.getElementById("favBtn");
const themeBtn = document.getElementById("themeBtn");

const colorBox = document.getElementById("colorBox");
const rgbText = document.getElementById("rgbText");
const hexText = document.getElementById("hexText");
const brightness = document.getElementById("brightness");

const historyContainer = document.getElementById("history");
const favoriteContainer = document.getElementById("favorites");
const toast = document.getElementById("toast");

let currentRGB = "";
let currentHEX = "";

let history = [];

let favorites =
    JSON.parse(localStorage.getItem("favorites")) || [];

function generateColor() {

    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);

    currentRGB = `rgb(${r}, ${g}, ${b})`;

    currentHEX = rgbToHex(r, g, b);

    colorBox.style.background = currentRGB;

    rgbText.innerText = `RGB : ${currentRGB}`;
    hexText.innerText = `HEX : ${currentHEX}`;

    let total = r + g + b;

    brightness.innerText =
        total > 382
            ? "Brightness : Light ☀️"
            : "Brightness : Dark 🌙";

    
    colorBox.style.borderRadius =
        Math.floor(Math.random() * 50) + "px";

  
    document.body.style.background =
        `linear-gradient(135deg, ${currentHEX}, #ffffff)`;

    addHistory(currentRGB);
}

function rgbToHex(r, g, b) {

    return (
        "#" +
        [r, g, b]
            .map(num =>
                num
                    .toString(16)
                    .padStart(2, "0"))
            .join("")
            .toUpperCase()
    );

}

function addHistory(color) {

    history.unshift(color);

    if (history.length > 8) {

        history.pop();

    }

    renderHistory();

}

function renderHistory() {

    historyContainer.innerHTML = "";

    history.forEach(color => {

        let box = document.createElement("div");

        box.classList.add("color-item");

        box.style.background = color;

        box.title = color;

        box.onclick = () => {

            colorBox.style.background = color;

            rgbText.innerText = `RGB : ${color}`;

        };

        historyContainer.appendChild(box);

    });

}


function renderFavorites() {

    favoriteContainer.innerHTML = "";

    favorites.forEach(color => {

        let box = document.createElement("div");

        box.classList.add("color-item");

        box.style.background = color;

        box.title = color;

        box.onclick = () => {

            colorBox.style.background = color;

        };

        favoriteContainer.appendChild(box);

    });

}

favBtn.addEventListener("click", () => {

    if (!favorites.includes(currentHEX)) {

        favorites.push(currentHEX);

        localStorage.setItem(
            "favorites",
            JSON.stringify(favorites)
        );

        renderFavorites();

        showToast("❤️ Added to Favorites");

    }
    else {

        showToast("Already Exists");

    }

});

copyBtn.addEventListener("click", () => {

    navigator.clipboard.writeText(currentHEX);

    showToast("📋 HEX Copied");

});


themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");

        themeBtn.innerText = "☀️";

    }
    else {

        localStorage.setItem("theme", "light");

        themeBtn.innerText = "🌙";

    }

});

if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark");

    themeBtn.innerText = "☀️";

}


function showToast(message) {

    toast.innerText = message;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 2000);

}

document.addEventListener("keydown", (e) => {

    if (e.code === "Space") {

        e.preventDefault();

        generateColor();

    }

});

generateBtn.addEventListener("click", generateColor);

generateColor();

renderFavorites();