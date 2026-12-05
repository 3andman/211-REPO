(function () {
    const AudioEngine = window.AudioContext || window.webkitAudioContext;
    if (!AudioEngine) return;

    const controls = "a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), summary, [role='button']";
    // use the spin sound for the quiz records
    const quizRecord = ".quiz-page .answers a";
    const recordSpin = document.querySelector(".quiz-page")
        ? new Audio("assets/audio/record-spin.mp3")
        : null;

    if (recordSpin) {
        recordSpin.preload = "auto";
        recordSpin.volume = 0.62;
    }

    let audio;
    let lastSound = -Infinity;

    // browsers may hold audio until the visitor interacts with the page
    function enableSound() {
        audio ??= new AudioEngine();
        if (audio.state === "suspended") {
            return audio.resume().catch(function () {});
        }
    }

    function playHover() {
        if (audio?.state !== "running") return;
        const now = audio.currentTime;
        if (now - lastSound < 0.09) return;
        lastSound = now;
        playTone("sine", 580, 360, 0.11, 0.08);
    }

    // shape the little hover and click sounds
    function playTone(type, startPitch, endPitch, gain, duration) {
        if (audio?.state !== "running") return;
        const now = audio.currentTime;
        const tone = audio.createOscillator();
        const volume = audio.createGain();
        tone.type = type;
        tone.frequency.setValueAtTime(startPitch, now);
        tone.frequency.exponentialRampToValueAtTime(endPitch, now + duration * 0.8);
        volume.gain.setValueAtTime(0.001, now);
        volume.gain.exponentialRampToValueAtTime(gain, now + 0.006);
        volume.gain.exponentialRampToValueAtTime(0.001, now + duration - 0.005);

        tone.connect(volume);
        volume.connect(audio.destination);
        tone.start(now);
        tone.stop(now + duration);
        tone.addEventListener("ended", function () {
            tone.disconnect();
            volume.disconnect();
        });
    }

    document.addEventListener("pointerdown", enableSound, { capture: true, passive: true });
    document.addEventListener("pointerup", enableSound, { capture: true, passive: true });
    document.addEventListener("keydown", enableSound, { capture: true });

    // delegation includes quiz answers and controls that appear later
    document.addEventListener("pointerover", function (event) {
        if (event.pointerType === "touch" || event.buttons) return;
        const control = event.target.closest(controls);
        if (!control || control.contains(event.relatedTarget)) return;
        if (recordSpin && control.matches(quizRecord)) {
            recordSpin.currentTime = 0;
            recordSpin.play().catch(function () {});
            return;
        }
        if (!audio && navigator.userActivation?.hasBeenActive) enableSound();
        playHover();
    });

    document.addEventListener("pointerout", function (event) {
        if (!recordSpin) return;
        const record = event.target.closest(quizRecord);
        if (record && !record.contains(event.relatedTarget)) recordSpin.pause();
    });

    document.addEventListener("click", function (event) {
        const control = event.target.closest(controls);
        if (!control) return;

        if (control.matches(quizRecord)) recordSpin?.pause();
        const ready = enableSound();
        function clickSound() {
            playTone("triangle", 380, 180, 0.055, 0.055);
        }

        if (audio.state === "running") clickSound();
        else ready?.then(clickSound);

        // give the click time to finish before a same-tab page change
        const link = control.closest("a[href]");
        if (!link || event.defaultPrevented || event.button !== 0 ||
            event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
            link.hasAttribute("download") || (link.target && link.target !== "_self")) return;

        const destination = new URL(link.href);
        if (destination.origin !== location.origin ||
            (destination.pathname === location.pathname && destination.search === location.search)) return;

        event.preventDefault();
        setTimeout(function () { location.assign(destination.href); }, 75);
    });

    document.addEventListener("focusin", function (event) {
        if (event.target.matches(controls) && event.target.matches(":focus-visible")) {
            playHover();
        }
    });
}());
