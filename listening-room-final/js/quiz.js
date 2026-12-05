// read the choices from the previous quiz pages
const params = new URLSearchParams(window.location.search);
const moods = Object.keys(quizMoods);
const mood = moods.includes(params.get("mood")) ? params.get("mood") : moods[0];
const moodData = quizMoods[mood];
const choices = Object.keys(moodData.choices);
const sound = choices.includes(params.get("sound")) ? params.get("sound") : choices[0];
const page = document.querySelector(".quiz-page");
const heading = page.querySelector("h1");
const answers = page.querySelector(".answers");
const back = page.querySelector(".back-button");

// make a clickable record for each choice
function addAnswer(label, href) {
    const answer = document.createElement("a");
    const recordLabel = document.createElement("span");
    recordLabel.textContent = label;
    answer.appendChild(recordLabel);
    answer.href = href;
    answers.appendChild(answer);
}

if (page.dataset.step === "2") {
    heading.textContent = moodData.question;
    for (const choice of choices) {
        const next = new URLSearchParams({ mood, sound: choice });
        addAnswer(moodData.choices[choice].label, "quiz-3.html?" + next);
    }
} else {
    const branch = moodData.choices[sound];
    heading.textContent = branch.question;
    back.href = "quiz-2.html?" + new URLSearchParams({ mood });
    for (const choice of branch.choices) {
        const result = new URLSearchParams({ mood, sound, album: choice.album });
        addAnswer(choice.label, "album.html?" + result);
    }
}
