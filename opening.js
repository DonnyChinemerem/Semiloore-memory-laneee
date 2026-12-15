document.addEventListener("DOMContentLoaded", () => {
  const opening = document.getElementById("birthday-opening");
  const button = document.getElementById("open-surprise");
  if (!opening || !button) return;
  document.body.classList.add("opening-active");
  button.addEventListener("click", () => {
    opening.classList.add("is-closing");
    document.body.classList.remove("opening-active");
    window.setTimeout(() => opening.remove(), 900);
  });
});
