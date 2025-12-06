const cardContainer = document.getElementById("card-container");
const summarySection = document.getElementById("summary");
const likeCount = document.getElementById("like-count");
const likedCatsDiv = document.getElementById("liked-cats");

const cats = [
  "https://cataas.com/cat?random=1",
  "https://cataas.com/cat?random=2",
  "https://cataas.com/cat?type=square",
  "https://cataas.com/cat?filter=mono",
  "https://cataas.com/cat?random=3",
  "https://cataas.com/cat?width=300&height=300",
  "https://cataas.com/cat/cute",
  "https://cataas.com/cat/funny",
  "https://cataas.com/cat?random=4",
  "https://cataas.com/cat?random=5",
  "https://cataas.com/cat?random=6",
  "https://cataas.com/cat?random=7"
];

let currentIndex = 0;
let likedCats = [];

function init() {
  renderCards();
}

function renderCards() {
  cats.forEach((url, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.style.backgroundImage = `url(${url})`;
    card.style.zIndex = cats.length - index;

    addSwipeEvents(card, index);
    cardContainer.appendChild(card);
  });
}

function addSwipeEvents(card, index) {
  let startX = 0;
  let currentX = 0;
  let dragging = false;

  card.addEventListener("pointerdown", (e) => {
    dragging = true;
    startX = e.clientX;
    card.setPointerCapture(e.pointerId);
  });

  card.addEventListener("pointermove", (e) => {
    if (!dragging) return;

    currentX = e.clientX - startX;
    card.style.transform = `translateX(${currentX}px) rotate(${currentX / 10}deg)`;

   
    if (currentX > 50) {
      card.classList.add("liked");
      card.classList.remove("disliked");
    } else if (currentX < -50) {
      card.classList.add("disliked");
      card.classList.remove("liked");
    } else {
      card.classList.remove("liked");
      card.classList.remove("disliked");
    }
  });

  card.addEventListener("pointerup", (e) => {
    dragging = false;

    if (currentX > 120) {
      likeCat(index);
      swipeCard(card, "right");
    } else if (currentX < -120) {
      swipeCard(card, "left");
    } else {
      card.style.transform = ""; 
      card.classList.remove("liked");
      card.classList.remove("disliked");
    }

    currentX = 0;
  });
}

function likeCat(index) {
  likedCats.push(cats[index]);
}

function swipeCard(card, direction) {
  card.style.transition = "transform 0.3s ease, opacity 0.3s ease";

  if (direction === "right") {
    card.style.transform = "translateX(500px) rotate(25deg)";
  } else {
    card.style.transform = "translateX(-500px) rotate(-25deg)";
  }

  card.style.opacity = "0";

 
  card.classList.remove("liked");
  card.classList.remove("disliked");

  setTimeout(() => {
    card.remove();
    currentIndex++;
    if (currentIndex >= cats.length) showSummary();
  }, 300);
}

function showSummary() {
  summarySection.classList.remove("hidden");
  likeCount.textContent = likedCats.length;

  likedCatsDiv.innerHTML = ""; 
  likedCats.forEach(url => {
    const img = document.createElement("img");
    img.src = url;
    likedCatsDiv.appendChild(img);
  });
}

init();



