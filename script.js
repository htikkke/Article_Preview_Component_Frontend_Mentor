const shareIcon = document.querySelector(".share-icon");
const shareContainer = document.querySelector(".share-icon-container");
const sharePopup = document.querySelector(".share-popup");
const footer = document.querySelector(".footer");
shareIcon.addEventListener("click", () => {
  shareContainer.classList.toggle("active");
  sharePopup.classList.toggle("active");
  footer.classList.toggle("active");
});
