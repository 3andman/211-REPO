// get the popup, title and room links
const doneButton = document.getElementById("done-button");
const welcomeOverlay = document.getElementById("welcome-overlay");
const welcomeTitle = document.getElementById("welcome-title");
const seatPrompt = document.getElementById("seat-prompt");
const kitchenPrompt = document.getElementById("kitchen-prompt");
const popupDismissedKey = "listening-room-popup-dismissed";

// keep the music in the entrance window while the visitor explores
let roomFrame;
let roomAudio;
let roomGain;
let roomLoop;
let roomCrackle;
let crackleFadeFrame;
const crackleLevel = 0.17;
let loadingLoop;
let pauseTimer;
const roomVolume = 0.22;

async function readRoomSong() {
    if (location.protocol !== "file:") {
        const response = await fetch("assets/audio/background-song.mp3");
        if (!response.ok) throw new Error("background song unavailable");
        return response.arrayBuffer();
    }

    // local html previews cannot fetch an mp3 from disk
    await new Promise(function (resolve, reject) {
        const script = document.createElement("script");
        script.src = "assets/audio/background-song-local.js";
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
    });
    return Uint8Array.from(atob(window.localRoomSong), c => c.charCodeAt(0)).buffer;
}

function startRoomMusic() {
    if (!roomFrame) return;
    if (!roomAudio) {
        roomAudio = new AudioContext();
        roomGain = roomAudio.createGain();
        roomGain.gain.value = roomVolume;
        roomGain.connect(roomAudio.destination);

        // use the same slow crackle as the turntable
        roomCrackle = new Audio("assets/audio/vinyl-crackle-loop.wav");
        roomCrackle.loop = true;
    }
    roomCrackle.volume = roomGain.gain.value * crackleLevel;
    if (roomCrackle.paused) roomCrackle.play().catch(function () {});
    roomAudio.resume().catch(function () {});
    if (loadingLoop) return;

    // decode once and wrap directly from the last sample to the first
    loadingLoop = readRoomSong()
        .then(bytes => roomAudio.decodeAudioData(bytes))
        .then(function (buffer) {
            roomLoop = roomAudio.createBufferSource();
            roomLoop.buffer = buffer;
            roomLoop.loop = true;
            roomLoop.connect(roomGain);
            roomLoop.start();
        }).catch(function () { loadingLoop = null; });
}

function prepareRoom() {
    if (window !== window.top || roomFrame) return;
    roomFrame = document.createElement("iframe");
    roomFrame.name = "listening-room";
    roomFrame.title = "Welcome to My Listening Room";
    roomFrame.allow = "autoplay";
    roomFrame.hidden = true;

    for (const link of [seatPrompt, kitchenPrompt]) {
        link.addEventListener("click", function (event) {
            if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            startRoomMusic();
            event.preventDefault();

            // keep the entrance visible until the next room has loaded
            roomFrame.addEventListener("load", function () {
                roomFrame.hidden = false;
                document.querySelector("main").hidden = true;
            }, { once: true });
            roomFrame.src = link.href;
            if (!roomFrame.isConnected) document.body.appendChild(roomFrame);
        });
    }
}

window.addEventListener("message", function (event) {
    if (!roomFrame || event.source !== roomFrame.contentWindow ||
        !["drop-the-needle", "record-stopped"].includes(event.data)) return;
    if (location.protocol !== "file:" && event.origin !== location.origin) return;

    if (!roomAudio) return;
    clearTimeout(pauseTimer);
    cancelAnimationFrame(crackleFadeFrame);
    const target = event.data === "record-stopped" ? roomVolume : 0;
    if (target) startRoomMusic();
    const now = roomAudio.currentTime;
    const gain = roomGain.gain;
    const current = gain.value;
    gain.cancelScheduledValues(now);
    gain.setValueAtTime(current, now);
    gain.linearRampToValueAtTime(target, now + 0.2);
    function fadeCrackle() {
        roomCrackle.volume = roomGain.gain.value * crackleLevel;
        if (roomAudio.currentTime < now + 0.2 && roomAudio.state === "running") {
            crackleFadeFrame = requestAnimationFrame(fadeCrackle);
        } else {
            roomCrackle.volume = target * crackleLevel;
        }
    }
    crackleFadeFrame = requestAnimationFrame(fadeCrackle);
    // suspending this player keeps its place until the record stops
    if (!target) pauseTimer = setTimeout(function () {
        roomCrackle.pause();
        roomAudio.suspend();
    }, 220);
});

function showRoomLinks() {
    seatPrompt.classList.add("show");
    kitchenPrompt.classList.add("show");
}

// skip the intro when returning to the entrance in the same tab
if (sessionStorage.getItem(popupDismissedKey) === "yes") {
    welcomeOverlay.style.display = "none";
    prepareRoom();
    showRoomLinks();
}

doneButton.addEventListener("click", function () {
    welcomeOverlay.style.display = "none";
    sessionStorage.setItem(popupDismissedKey, "yes");
    prepareRoom();
    startRoomMusic();
    welcomeTitle.classList.add("show");

    setTimeout(function () {
        welcomeTitle.classList.remove("show");
    }, 3000);

    setTimeout(showRoomLinks, 4000);
});
