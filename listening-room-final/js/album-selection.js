// look up the record for the turntable and the details
const albumParams = new URLSearchParams(window.location.search);
const records = Object.values(quizMoods).flatMap(function (mood) {
    return Object.values(mood.choices).flatMap(function (branch) {
        return branch.choices;
    });
});
const chosenRecord = records.find(function (record) {
    return record.album === albumParams.get("album");
}) || records.find(function (record) {
    return record.album === "cant-buy-a-thrill";
});

// load the artwork for this record
const coverImage = document.querySelector(".sleeve img");
coverImage.src = chosenRecord.cover;
coverImage.alt = "Cover artwork for " + chosenRecord.title;
document.querySelector(".record").src = "assets/vinyl/" + chosenRecord.album + ".png";
document.title = chosenRecord.title + " | Listening Room";

const mood = albumParams.get("mood");
const sound = albumParams.get("sound");
const backLink = document.querySelector(".back-button");

if (mood && sound) {
    backLink.href = "quiz-3.html?" + new URLSearchParams({ mood, sound });
} else {
    backLink.href = "quiz.html";
    backLink.textContent = "Back to the quiz";
}

// show the selected album below the turntable
document.querySelector("#album-details-title").textContent = chosenRecord.title;
document.querySelector("#album-artist").textContent = chosenRecord.artist;
document.querySelector("#album-note").textContent = chosenRecord.note;
document.querySelector("#sample-tracks").hidden = chosenRecord.album !== "cant-buy-a-thrill";

// measure the mouse against the flat sleeve so the tilt stays steady
const tiltFrame = document.querySelector(".record-reveal");
const tiltSleeve = document.querySelector(".sleeve");
const tiltSurface = tiltSleeve.querySelector(".sleeve-object");
const tiltEnabled = window.matchMedia(
    "(prefers-reduced-motion: no-preference) and (any-hover: hover) and (any-pointer: fine)"
);

// a fixed overhead lamp, measured in cover widths from the center
const sleeveLamp = { x: -0.17, y: -0.26, z: 1.3 };

let reflectionFrame = 0;
let reflectionUntil = 0;

function updateSleeveReflection(time) {
    // read the rendered angle, including the frames between tilt positions
    const transform = window.getComputedStyle(tiltSurface).transform;
    const angle = transform === "none" ? new DOMMatrixReadOnly() : new DOMMatrixReadOnly(transform);
    const normalX = angle.m31;
    const normalY = angle.m32;
    const normalZ = angle.m33;

    // trace the overhead view back to the fixed lamp
    const distance = (sleeveLamp.x * normalX + sleeveLamp.y * normalY +
        sleeveLamp.z * normalZ) / normalZ;
    const lightX = sleeveLamp.x - distance * 2 * normalZ * normalX;
    const lightY = sleeveLamp.y - distance * 2 * normalZ * normalY;
    const lightZ = sleeveLamp.z - distance * (2 * normalZ * normalZ - 1);
    const coverX = lightX * angle.m11 + lightY * angle.m12 + lightZ * angle.m13;
    const coverY = lightX * angle.m21 + lightY * angle.m22 + lightZ * angle.m23;

    tiltSurface.style.setProperty("--sleeve-glare-x", (50 + 100 * coverX) + "%");
    tiltSurface.style.setProperty("--sleeve-glare-y", (50 + 100 * coverY) + "%");

    reflectionFrame = time < reflectionUntil
        ? window.requestAnimationFrame(updateSleeveReflection)
        : 0;
}

function trackSleeveReflection() {
    // give the 180ms tilt transition time to settle
    reflectionUntil = window.performance.now() + 230;
    if (!reflectionFrame) {
        reflectionFrame = window.requestAnimationFrame(updateSleeveReflection);
    }
}

function resetSleeveTilt() {
    tiltSurface.style.removeProperty("--sleeve-tilt-x");
    tiltSurface.style.removeProperty("--sleeve-tilt-y");
    trackSleeveReflection();
}

tiltFrame.addEventListener("pointermove", function (event) {
    if (!tiltEnabled.matches || event.pointerType !== "mouse" ||
        tiltFrame.classList.contains("revealed")) {
        return;
    }

    const box = tiltSleeve.getBoundingClientRect();
    if (!box.width || !box.height) return;

    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;

    if (x < 0 || x > 1 || y < 0 || y > 1) {
        resetSleeveTilt();
        return;
    }

    const tiltX = (y - 0.5) * 22;
    const tiltY = (0.5 - x) * 22;
    tiltSurface.style.setProperty("--sleeve-tilt-x", tiltX + "deg");
    tiltSurface.style.setProperty("--sleeve-tilt-y", tiltY + "deg");
    trackSleeveReflection();
});

tiltFrame.addEventListener("pointerleave", resetSleeveTilt);
document.querySelector("#pull-sleeve")?.addEventListener("click", resetSleeveTilt);
window.addEventListener("pageshow", resetSleeveTilt);
