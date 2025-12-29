/* =====================================================
   CARD REVEAL ANIMATION ON SCROLL
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const animatedCards = document.querySelectorAll(".animate");

  function revealCards() {
    animatedCards.forEach(card => {
      const rect = card.getBoundingClientRect();
      if (rect.top < window.innerHeight - 60) {
        card.classList.add("show");
      }
    });
  }

  window.addEventListener("scroll", revealCards);
  revealCards(); // run on load
});


/* =====================================================
   COMMENTS SYSTEM (LOCAL STORAGE)
   ===================================================== */

let comments = [];
const commentsContainer = document.getElementById("comments");

// Load comments safely
try {
  const savedComments = localStorage.getItem("comments");
  comments = savedComments ? JSON.parse(savedComments) : [];
} catch (error) {
  comments = [];
}

function renderComments() {
  if (!commentsContainer) return;

  commentsContainer.innerHTML = "";

  if (comments.length === 0) {
    commentsContainer.innerHTML =
      "<p>No comments yet. Be the first to share your thoughts.</p>";
    return;
  }

  comments.forEach(item => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <strong>${escapeHTML(item.name)}</strong>
      <p>${escapeHTML(item.text)}</p>
    `;
    commentsContainer.appendChild(div);
  });
}

function addComment() {
  const nameInput = document.getElementById("name");
  const commentInput = document.getElementById("comment");

  if (!nameInput || !commentInput) return;

  const name = nameInput.value.trim();
  const text = commentInput.value.trim();

  if (name === "" || text === "") {
    alert("Please enter both your name and comment.");
    return;
  }

  comments.push({
    name,
    text,
    date: new Date().toISOString()
  });

  localStorage.setItem("comments", JSON.stringify(comments));

  nameInput.value = "";
  commentInput.value = "";

  renderComments();
}

// Escape HTML to prevent script injection
function escapeHTML(str) {
  return str.replace(/[&<>"']/g, function (match) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    }[match];
  });
}

// Render comments on page load
document.addEventListener("DOMContentLoaded", renderComments);


/* =====================================================
   SHARE FUNCTIONS
   ===================================================== */

function shareWhatsApp() {
  const message = `${document.title}\n${window.location.href}`;
  const url = "https://wa.me/?text=" + encodeURIComponent(message);
  window.open(url, "_blank");
}

function shareFacebook() {
  const url =
    "https://www.facebook.com/sharer/sharer.php?u=" +
    encodeURIComponent(window.location.href);
  window.open(url, "_blank");
}

function shareTwitter() {
  const text = document.title;
  const url =
    "https://twitter.com/intent/tweet?text=" +
    encodeURIComponent(text) +
    "&url=" +
    encodeURIComponent(window.location.href);
  window.open(url, "_blank");
}

function copyLink() {
  if (!navigator.clipboard) {
    alert("Clipboard not supported on this browser.");
    return;
  }

  navigator.clipboard
    .writeText(window.location.href)
    .then(() => alert("Link copied to clipboard"))
    .catch(() => alert("Unable to copy link"));
}
