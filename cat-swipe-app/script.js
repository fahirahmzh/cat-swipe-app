const totalCats = 10;
let currentIndex = 0;
let likedCats = [];

const catImage = document.getElementById("cat-image");
const likeBtn = document.getElementById("like");
const dislikeBtn = document.getElementById("dislike");
const result = document.getElementById("result");
const likeCount = document.getElementById("like-count");
const likedCatsDiv = document.getElementById("liked-cats");

// Load Cat Image from Cataas
function loadCat() {
    if (currentIndex >= totalCats) {
        showResult();
        return;
    }

    catImage.src = `https://cataas.com/cat?random=${currentIndex}`;
}

// Like / Dislike Logic
likeBtn.addEventListener("click", () => {
    likedCats.push(catImage.src);
    currentIndex++;
    loadCat();
});

dislikeBtn.addEventListener("click", () => {
    currentIndex++;
    loadCat();
});

// show Result
function showResult() {
    document.getElementById("card-container").style.display = "none";
    document.querySelector(".buttons").style.display = "none";

    result.classList.remove("hidden");
    likeCount.textContent = likedCats.length;

    likedCats.forEach(cat => {
        const img = document.createElement("img");
        img.src = cat;
        likedCatsDiv.appendChild(img);
    });
}


// start the app
loadCat();
