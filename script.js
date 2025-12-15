function openModal() {
  document.getElementById("modal").style.display = "flex";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

function buy() {
  closeModal();
  document.getElementById("success").style.display = "flex";
}

function closeSuccess() {
  document.getElementById("success").style.display = "none";
}
