// Hamburger menu
function toggleMenu() {
  document.querySelector(".nav-links").classList.toggle("active");
}

// Rotating quotes
const quotes = [
  "It is our choices that show what we truly are.",
  "Not all those who wander are lost.",
  "So many books, so little time."
];

let quoteIndex = 0;

function rotateQuote() {
  const quoteElement = document.getElementById("quoteText");
  if (quoteElement) {
    quoteElement.textContent = quotes[quoteIndex];
    quoteIndex = (quoteIndex + 1) % quotes.length;
  }
}

setInterval(rotateQuote, 3000);
rotateQuote();

// Author of the day
function authorOfTheDay() {
  const element = document.getElementById("authorOfDay");
  if (element) {
    const today = new Date().getDate();
    element.textContent =
      "Author of the Day: " + authors[today % authors.length];
  }
}

authorOfTheDay();

// Newsletter
function saveNewsletter() {
  const email = document.getElementById("newsletterEmail").value;

  if (!email.includes("@")) {
    alert("Enter valid email");
    return;
  }

  localStorage.setItem("newsletterEmail", email);
  alert("Subscribed successfully!");
}
// Display books
function displayBooks(bookArray) {
  const container = document.getElementById("bookContainer");
  if (!container) return;

  container.innerHTML = "";

  bookArray.forEach(book => {
    const card = document.createElement("div");
    card.classList.add("book-card");

    card.innerHTML = `
      <h3>${book.title}</h3>
      <p>${book.author}</p>
      <p>${book.genre}</p>
    `;

    card.addEventListener("click", () => openModal(book));

    container.appendChild(card);
  });
}

// Filter books
function filterBooks() {
  const searchValue = document.getElementById("searchInput").value.toLowerCase();
  const genreValue = document.getElementById("genreFilter").value;

  const filtered = books.filter(book => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchValue) ||
      book.author.toLowerCase().includes(searchValue);

    const matchesGenre =
      genreValue === "" || book.genre === genreValue;

    return matchesSearch && matchesGenre;
  });

  displayBooks(filtered);
}

// Modal
function openModal(book) {
  document.getElementById("modalTitle").textContent = book.title;
  document.getElementById("modalSynopsis").textContent = book.synopsis;
  document.getElementById("modalRating").textContent = book.rating;

  const sequelList = document.getElementById("modalSequels");
  sequelList.innerHTML = "";

  if (book.sequels.length === 0) {
    sequelList.innerHTML = "<li>No sequels</li>";
  } else {
    book.sequels.forEach(seq => {
      const li = document.createElement("li");
      li.textContent = seq;
      sequelList.appendChild(li);
    });
  }

  document.getElementById("bookModal").style.display = "block";
}

function closeModal() {
  document.getElementById("bookModal").style.display = "none";
}

// Auto load books when page opens
document.addEventListener("DOMContentLoaded", () => {
  displayBooks(books);
});
function calculateProgress(event) {
  event.preventDefault();

  const total = parseInt(document.getElementById("totalPages").value);
  const read = parseInt(document.getElementById("pagesRead").value);
  const speed = parseInt(document.getElementById("readingSpeed").value);

  if (read > total) {
    alert("Pages read cannot exceed total pages");
    return;
  }

  const percent = ((read / total) * 100).toFixed(1);
  const daysLeft = Math.ceil((total - read) / speed);

  document.getElementById("percentageText").textContent =
    "Completed: " + percent + "%";

  document.getElementById("daysText").textContent =
    "Estimated days to finish: " + daysLeft;

  document.getElementById("progressFill").style.width = percent + "%";

  document.getElementById("resultSection").style.display = "block";
}

function saveProgress() {
  const percent = document.getElementById("percentageText").textContent;
  localStorage.setItem("readingProgress", percent);
  alert("Progress saved!");
}
let currentRecommendation = null;

function recommendBook() {
  const genre = document.getElementById("genreSelect").value;
  const length = document.getElementById("lengthSelect").value;

  let filtered = books.filter(book => {

    const genreMatch = genre === "" || book.genre === genre;

    let lengthMatch = true;

    if (length === "short") {
      lengthMatch = book.pages < 200;
    } else if (length === "medium") {
      lengthMatch = book.pages >= 200 && book.pages <= 350;
    } else if (length === "long") {
      lengthMatch = book.pages > 350;
    }

    return genreMatch && lengthMatch;
  });

  if (filtered.length === 0) {
    alert("No books match your selection.");
    return;
  }

  const randomIndex = Math.floor(Math.random() * filtered.length);
  currentRecommendation = filtered[randomIndex];

  const resultBox = document.getElementById("recommendationResult");

  resultBox.innerHTML = `
    <h3>${currentRecommendation.title}</h3>
    <p>Author: ${currentRecommendation.author}</p>
    <p>Genre: ${currentRecommendation.genre}</p>
    <p>Pages: ${currentRecommendation.pages}</p>
  `;

  resultBox.classList.add("animate");

  setTimeout(() => {
    resultBox.classList.remove("animate");
  }, 300);
}

function saveToReadingList() {
  if (!currentRecommendation) {
    alert("No recommendation selected.");
    return;
  }

  let list = JSON.parse(localStorage.getItem("readingList")) || [];

  list.push(currentRecommendation.title);

  localStorage.setItem("readingList", JSON.stringify(list));

  displayReadingList();
}

function displayReadingList() {
  const listElement = document.getElementById("readingList");
  if (!listElement) return;

  listElement.innerHTML = "";

  let list = JSON.parse(localStorage.getItem("readingList")) || [];

  list.forEach(title => {
    const li = document.createElement("li");
    li.textContent = title;
    listElement.appendChild(li);
  });
}

document.addEventListener("DOMContentLoaded", displayReadingList);
// Toggle Sound
function toggleSound() {
  const audio = document.getElementById("cozyAudio");
  if (!audio) return;

  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
}

// Completed Books
function addCompletedBook() {
  const input = document.getElementById("completedBookInput");
  const title = input.value.trim();

  if (title === "") {
    alert("Enter a book title");
    return;
  }

  let completed = JSON.parse(localStorage.getItem("completedBooks")) || [];

  completed.push(title);

  localStorage.setItem("completedBooks", JSON.stringify(completed));

  input.value = "";
  displayCompletedBooks();
}

function displayCompletedBooks() {
  const list = document.getElementById("completedBooksList");
  if (!list) return;

  list.innerHTML = "";

  let completed = JSON.parse(localStorage.getItem("completedBooks")) || [];

  completed.forEach(book => {
    const li = document.createElement("li");
    li.textContent = book;
    list.appendChild(li);
  });
}

document.addEventListener("DOMContentLoaded", displayCompletedBooks);
function submitFeedback(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!email.includes("@")) {
    alert("Enter valid email");
    return;
  }

  const feedback = { name, email, message };

  let feedbackList = JSON.parse(localStorage.getItem("feedbackList")) || [];
  feedbackList.push(feedback);

  localStorage.setItem("feedbackList", JSON.stringify(feedbackList));

  document.getElementById("confirmationMessage").textContent =
    "Thank you for your feedback!";

  event.target.reset();
}

function toggleFAQ(element) {
  const answer = element.nextElementSibling;

  if (answer.style.display === "block") {
    answer.style.display = "none";
  } else {
    answer.style.display = "block";
  }
}
// Register Service Worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .then(() => console.log("Service Worker Registered"))
      .catch(err => console.log("Service Worker Failed", err));
  });
}
