
const dial = document.getElementById("dial");
const frequency = document.getElementById("frequency");
const tuneButton = document.getElementById("tuneButton");
const transmission = document.getElementById("transmission");

// Change frequency when slider moves
dial.addEventListener("input", function () {

    let value = (40 + Number(dial.value) / 100).toFixed(2);

    frequency.innerHTML = value + " <span>MHz</span>";

    transmission.textContent = "Searching for a signal...";
});

// Search for hidden transmission
tuneButton.addEventListener("click", function () {
    const secretClue = document.getElementById("secretClue");
const finalSecret = document.getElementById("finalSecret");

secretClue.addEventListener("click", function () {
    finalSecret.hidden = false;
    secretClue.textContent = "SECRET UNLOCKED!";
});

    let value = parseFloat(frequency.textContent);

    if (value >= 40.39 && value <= 40.41) {

        transmission.textContent =
            "SIGNAL FOUND! The last message: Follow the light. Find your way home.";
            document.getElementById("secretClue").hidden = false;

    } else {

        transmission.textContent =
            "Static noise... No transmission found. Keep searching.";

    }
});
const cursorGlow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {
    cursorGlow.style.left = e.clientX - 9 + "px";
    cursorGlow.style.top = e.clientY - 9 + "px";
});

