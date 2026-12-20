const words = [
    "PYTHON FULL STACK DEVELOPER"
];

let wordIndex = 0;
let charIndex = 0;

function typeEffect() {

    const currentWord = words[wordIndex];

    document.getElementById("typing").textContent =
        currentWord.substring(0, charIndex);

    charIndex++;

    if (charIndex > currentWord.length) {

        charIndex = 0;
        wordIndex++;

        if (wordIndex >= words.length) {
            wordIndex = 0;
        }
    }

    setTimeout(typeEffect, 200);
}

typeEffect();