const modalButton = document.querySelector("#modal-button");
const modalWindow = document.querySelector("#modal-user");
const span = document.getElementsByClassName("close")[0];

modalButton.addEventListener("click", function (event) {
  event.preventDefault();
  modalWindow.style.display = "block";
});

span.onclick = function () {
  modalWindow.style.display = "none";
};
