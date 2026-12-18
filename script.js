// 1. Mobile Menu Toggle
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
}

// 2. Saved Theme Toggle
const themeBtn = document.getElementById("theme-btn");

if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light");
  if (themeBtn) themeBtn.textContent = "Dark Mode";
}

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");
    const isLight = document.body.classList.contains("light");
    localStorage.setItem("theme", isLight ? "light" : "dark");
    themeBtn.textContent = isLight ? "Dark Mode" : "Light Mode";
  });
}

// 3. Form Validation
const joinForm = document.getElementById("join-form");
const feedback = document.getElementById("form-feedback");

if (joinForm) {
  joinForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const gamertag = document.getElementById("gamertag").value.trim();
    const email = document.getElementById("email").value.trim();
    const game = document.getElementById("game").value.trim();

    if (!gamertag || !email.includes("@") || !game) {
      feedback.textContent = "Please enter your gamertag, valid email, and main game.";
      feedback.style.color = "#ff5555";
    } else {
      feedback.textContent = "Welcome to the KNUST Gaming Network!";
      feedback.style.color = "#4ade80";
      joinForm.reset();
    }
  });
}
