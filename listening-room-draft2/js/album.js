// get the vinyl, sleeve and the two buttons
const recordReveal = document.querySelector(".record-reveal");
const vinyl = document.querySelector(".record");
const sleeve = document.querySelector(".sleeve");
const pullButton = document.querySelector("#pull-sleeve");
const dropButton = document.querySelector("#drop-needle");

// Slide the sleeve away and hide the first button.
pullButton.addEventListener("click", function () {
  recordReveal.classList.add("revealed");
  pullButton.hidden = true;
});

// Lower the vinyl when the sleeve reaches the edge.
sleeve.addEventListener("transitionend", function (event) {
  if (event.propertyName !== "transform") return;

  if (recordReveal.classList.contains("returning")) {
    window.location.assign(sleeve.href);
  } else if (recordReveal.classList.contains("revealed")) {
    sleeve.inert = false;
    recordReveal.classList.add("landed");
  }
});

// Show the needle button after the record has landed.
vinyl.addEventListener("transitionend", function (event) {
  if (event.propertyName === "width" && recordReveal.classList.contains("landed")) {
    dropButton.hidden = false;
    dropButton.focus();
  }
});

// Start spinning the record.
dropButton.addEventListener("click", function () {
  recordReveal.classList.add("playing");
  dropButton.hidden = true;
});

// Restore the dimmed view before opening the matching album details page.
sleeve.addEventListener("click", function (event) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  event.preventDefault();
  sleeve.inert = true;
  dropButton.hidden = true;
  recordReveal.classList.add("returning");
  recordReveal.classList.remove("revealed", "landed", "playing");
});

// show the first bubble again when coming back
window.addEventListener("pageshow", function (event) {
  if (event.persisted && recordReveal.classList.contains("returning")) {
    recordReveal.classList.remove("returning");
    pullButton.hidden = false;
  }
});
