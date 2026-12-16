const boxes = document.querySelectorAll(".color-box");

boxes.forEach((box) => {
  box.addEventListener("mouseenter", () => {
    const color = box.dataset.color;
    document.body.style.backgroundColor = color;
  });
});