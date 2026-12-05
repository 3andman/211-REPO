// get the vinyl, sleeve and the two buttons
const recordReveal = document.querySelector(".record-reveal");
const vinyl = document.querySelector(".record");
const sleeve = document.querySelector(".sleeve");
const pullButton = document.querySelector("#pull-sleeve");
const dropButton = document.querySelector("#drop-needle");
const needleAudio = document.querySelector("#needle-audio");
const recordAudio = document.querySelector("#record-audio");
const crackleAudio = document.querySelector("#crackle-audio");
const vinylStopAudio = document.querySelector("#vinyl-stop-audio");
vinylStopAudio.volume = 0.65;
const quizBackLink = document.querySelector(".back-button");
const audioStatus = document.querySelector("#record-audio-status");
recordAudio.src = "assets/audio/" + chosenRecord.album + ".mp3";

// slide the sleeve away and hide the first button
pullButton.addEventListener("click", function () {
  recordReveal.classList.add("revealed");
  pullButton.hidden = true;
});

// lower the vinyl when the sleeve reaches the edge
sleeve.addEventListener("transitionend", function (event) {
  if (event.target !== sleeve || event.propertyName !== "transform") return;

  if (recordReveal.classList.contains("revealed")) {
    recordReveal.classList.add("landed");
  }
});

// show the needle button after the record has landed
vinyl.addEventListener("transitionend", function (event) {
  if (event.propertyName === "width" && recordReveal.classList.contains("landed")) {
    dropButton.hidden = false;
    dropButton.focus({ preventScroll: true });
  }
});

let playbackActive = false;
let playbackAttempt = 0;
let needleCuePending = false;
let needleCueTimer;
let skipNeedleCue = false;
// song fade and crackle level
const clipFadeSeconds = 0.2;
const crackleVolume = 0.1995;
let clipFadeFrame;

// ease the song in and out using its playback position
function updateClipVolume() {
  const elapsed = recordAudio.currentTime;
  const remaining = Number.isFinite(recordAudio.duration)
    ? recordAudio.duration - elapsed
    : Infinity;
  const fade = Math.max(0, Math.min(1, elapsed / clipFadeSeconds, remaining / clipFadeSeconds));
  const playbackVolume = fade * 0.40;
  recordAudio.volume = playbackVolume;
  crackleAudio.volume = playbackVolume * crackleVolume;
}

function updateClipFade() {
  updateClipVolume();
  if (!recordAudio.paused && !recordAudio.ended) {
    clipFadeFrame = requestAnimationFrame(updateClipFade);
  }
}

function playRecordClip() {
  if (recordAudio.ended) recordAudio.currentTime = 0;
  updateClipVolume();
  const attempt = playbackAttempt;
  recordAudio.play().catch(function (error) {
    if (attempt !== playbackAttempt) {
      return;
    }

    stopPlayback();
    if (error.name === "NotAllowedError") {
      skipNeedleCue = true;
      dropButton.textContent = "Play record";
    } else {
      audioStatus.textContent = "Audio is unavailable for this record.";
      audioStatus.hidden = false;
    }
  });
}

function stopNeedleCue() {
  needleCuePending = false;
  window.clearTimeout(needleCueTimer);
  needleAudio.pause();
}

function finishNeedleCue() {
  if (!needleCuePending) return;
  stopNeedleCue();
  playRecordClip();
}

function playVinylStop() {
  vinylStopAudio.currentTime = 0;
  return vinylStopAudio.play();
}

function tellRoom(message) {
  if (window.parent !== window) {
    window.parent.postMessage(message, location.protocol === "file:" ? "*" : location.origin);
  }
}

function stopPlayback() {
  if (playbackActive) tellRoom("record-stopped");
  playbackActive = false;
  playbackAttempt++;
  stopNeedleCue();
  recordAudio.pause();
  crackleAudio.pause();
  cancelAnimationFrame(clipFadeFrame);
  recordReveal.classList.remove("playing");
  dropButton.textContent = "Drop the needle";
}

// the same button starts and stops the record
dropButton.addEventListener("click", function () {
  if (playbackActive) {
    stopPlayback();
    playVinylStop().catch(function () {});
    return;
  }

  vinylStopAudio.pause();
  tellRoom("drop-the-needle");
  playbackActive = true;
  const attempt = ++playbackAttempt;
  dropButton.textContent = "Stop spinning";
  audioStatus.hidden = true;
  recordAudio.currentTime = 0;
  crackleAudio.currentTime = 0;

  if (skipNeedleCue) {
    skipNeedleCue = false;
    playRecordClip();
    return;
  }

  needleCuePending = true;
  needleAudio.currentTime = 0;
  needleAudio.play().then(function () {
    if (attempt === playbackAttempt && needleCuePending) {
      recordReveal.classList.add("has-spun", "playing");
      needleCueTimer = window.setTimeout(finishNeedleCue, 2000);
    }
  }).catch(function () {
    if (attempt === playbackAttempt) finishNeedleCue();
  });
});

needleAudio.addEventListener("ended", finishNeedleCue);

// spin once the audio starts, and hold the record still if it buffers
recordAudio.addEventListener("timeupdate", updateClipVolume);
recordAudio.addEventListener("pause", function () {
  cancelAnimationFrame(clipFadeFrame);
  crackleAudio.pause();
  if (playbackActive && !recordAudio.ended && recordAudio.paused) {
    stopPlayback();
    playVinylStop().catch(function () {});
  }
});

recordAudio.addEventListener("playing", function () {
  if (!playbackActive) return;
  tellRoom("drop-the-needle");
  cancelAnimationFrame(clipFadeFrame);
  updateClipFade();
  // keep the background crackle under the song, after the needle cue
  crackleAudio.play().catch(function () {});
  if (recordReveal.classList.contains("landed")) {
    recordReveal.classList.add("has-spun", "playing");
  }
});

recordAudio.addEventListener("waiting", function () {
  if (playbackActive) tellRoom("record-stopped");
  cancelAnimationFrame(clipFadeFrame);
  crackleAudio.pause();
  recordReveal.classList.remove("playing");
});

recordAudio.addEventListener("error", function () {
  if (playbackActive) stopPlayback();
});

// the needle can be dropped again once the clip ends
recordAudio.addEventListener("ended", function () {
  if (!playbackActive) return;
  stopPlayback();
  playVinylStop().catch(function () {});
});

let returningToQuiz = false;
quizBackLink.addEventListener("click", function (event) {
  if (event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  if (returningToQuiz) {
    event.preventDefault();
    return;
  }
  if (!recordReveal.classList.contains("playing")) return;

  event.preventDefault();
  returningToQuiz = true;
  stopPlayback();

  // let the sound finish before leaving, with a fallback if audio is blocked
  function goBack() {
    window.clearTimeout(fallback);
    vinylStopAudio.removeEventListener("ended", goBack);
    window.location.assign(quizBackLink.href);
  }

  const fallback = window.setTimeout(goBack, 750);
  vinylStopAudio.addEventListener("ended", goBack, { once: true });
  playVinylStop().catch(goBack);
});

// stop the audio when leaving the album
window.addEventListener("pagehide", function () {
  returningToQuiz = false;
  stopPlayback();
  vinylStopAudio.pause();
});
