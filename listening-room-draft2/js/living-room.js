// get the room and the lamp button
const room = document.querySelector(".living-room");
const lampButton = document.querySelector(".lamp-button");

// switch backgrounds and update the button text
lampButton.addEventListener("click", function () {
  const lampIsOff = room.classList.toggle("lamp-off");

  if (lampIsOff) {
    lampButton.textContent = "Turn on";
  } else {
    lampButton.textContent = "Turn off";
  }
});
