// get the popup, title and seat bubble
const doneButton = document.getElementById("done-button");
const welcomeOverlay = document.getElementById("welcome-overlay");
const welcomeTitle = document.getElementById("welcome-title");
const seatPrompt = document.getElementById("seat-prompt");

doneButton.addEventListener("click", function () {
  // close surveillance popup
  welcomeOverlay.style.display = "none";

  // fade in the welcome title
  welcomeTitle.classList.add("show");

// fade out welcome title
setTimeout(function() {
    welcomeTitle.classList.remove("show");
}, 3000);
    
    // show seat prompt
setTimeout(function() {
    seatPrompt.classList.add("show");
}, 4000);
    
});
