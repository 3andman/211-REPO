const room = document.querySelector(".living-room");
const lampButton = document.querySelector(".lamp-button");

lampButton.addEventListener("click", function () {
  const lampIsOff = room.classList.toggle("lamp-off");

  if (lampIsOff) {
    lampButton.textContent = "Turn on";
  } else {
    lampButton.textContent = "Turn off";
  }
});
