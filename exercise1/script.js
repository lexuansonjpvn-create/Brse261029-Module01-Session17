const targetText = document.getElementById("targetText");
const hideBtn = document.getElementById("hideBtn");
const showBtn = document.getElementById("showBtn");

hideBtn.addEventListener("click", () => {
  targetText.style.display = "none";
});

showBtn.addEventListener("click", () => {
  targetText.style.display = "block";
});