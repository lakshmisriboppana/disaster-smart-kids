// Wait until the page is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  createToastContainer();
  addCardHoverSoundEffect();
  updateFooterYear();
});

// Create a small toast message box
function createToastContainer() {
  const toast = document.createElement("div");
  toast.id = "toast-message";
  toast.style.position = "fixed";
  toast.style.bottom = "20px";
  toast.style.right = "20px";
  toast.style.background = "#0288d1";
  toast.style.color = "white";
  toast.style.padding = "12px 18px";
  toast.style.borderRadius = "12px";
  toast.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.2)";
  toast.style.fontSize = "1rem";
  toast.style.fontWeight = "bold";
  toast.style.opacity = "0";
  toast.style.transform = "translateY(20px)";
  toast.style.transition = "all 0.3s ease";
  toast.style.zIndex = "9999";
  toast.style.pointerEvents = "none";
  document.body.appendChild(toast);
}

// Show safety tip message
function showMessage(message) {
  const toast = document.getElementById("toast-message");

  if (!toast) {
    alert(message);
    return;
  }

  toast.textContent = message;
  toast.style.opacity = "1";
  toast.style.transform = "translateY(0)";

  clearTimeout(toast.hideTimeout);
  toast.hideTimeout = setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(20px)";
  }, 2500);
}

// Quiz answer checker
function checkAnswer(answer) {
  const result = document.getElementById("quiz-result");

  if (!result) return;

  if (answer === "b") {
    result.textContent = "Correct! Great job 🎉";
    result.style.color = "green";
  } else {
    result.textContent = "Oops! That is not correct. Try again!";
    result.style.color = "red";
  }
}

// Add a tiny click effect to cards
function addCardHoverSoundEffect() {
  const cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      card.style.transform = "scale(0.98)";

      setTimeout(() => {
        card.style.transform = "";
      }, 150);
    });
  });
}

// Update footer year automatically
function updateFooterYear() {
  const footerText = document.querySelector(".footer p");

  if (footerText) {
    const currentYear = new Date().getFullYear();
    footerText.innerHTML = `&copy; ${currentYear} Disaster Smart Kids | Learn, Prepare, Stay Safe`;
  }
}
