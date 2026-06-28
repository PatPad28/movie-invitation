const title = document.querySelector("h1");
const paragraphs = document.querySelectorAll("p");
const button = document.getElementById("questionButton");

let scene = 0;

button.addEventListener("click", () => {

    scene++;

    switch(scene){

       case 1:
    title.textContent = "Okay...";
    paragraphs[0].textContent = "I wanted to ask you something.";
    paragraphs[1].textContent = "But first, hear me out.";
    button.textContent = "Continue";

    const img = document.createElement("img");
    img.id             = "sceneImage";
    img.src            = "images/cute-and-happy-funny-cat.jpg";
    img.style.width        = "100%";
    img.style.maxWidth     = "300px";
    img.style.borderRadius = "15px";
    img.style.marginTop    = "20px";
    img.style.display      = "block";
    img.style.marginLeft   = "auto";
    img.style.marginRight  = "auto";

    document.querySelector(".container").appendChild(img);
    break;

        case 2:
            title.textContent = "Here's the thing...";
            paragraphs[0].textContent = "I think Coraline is an amazing movie.";
            paragraphs[1].textContent = "And I think it'd be even better with good company.";
            button.textContent = "Go on...";
            break;

        case 3:
    title.textContent = "So, I wanted to ask...";

    paragraphs[0].innerHTML = "Would you like to watch <strong>Coraline</strong> with me? 🍿🐈‍⬛";

    paragraphs[1].innerHTML = `
        <button id="yesButton">Yes ❤️</button>
        <button id="noButton">No 😔</button>
    `;

    button.style.display = "none";

    setupButtons();

    break;
            title.textContent = "So...";
            paragraphs[0].textContent = "Would you like to watch Coraline with me?";
            paragraphs[1].textContent = "🍿🐈‍⬛";
            button.textContent = "👀";
            break;
    }

function setupButtons() {
    const noButton  = document.getElementById("noButton");
    const yesButton = document.getElementById("yesButton");
    const container = document.querySelector(".container");

    container.style.position = "relative";

    noButton.style.position  = "absolute";
    noButton.style.left      = "50%";
    noButton.style.top       = "50%";
    noButton.style.transform = "translate(-50%, -50%)";

    let noClicks = 0;

    const noImages = [
        "images/SadCat1.gif",
        "images/SadCat2.jpg",
        "images/AngryCat1.jpeg",
        "images/AngryCat2.gif",
        "images/MadCat3.gif",
    ];

    document.addEventListener("mousemove", (e) => {
        const noRect  = noButton.getBoundingClientRect();
        const boxRect = container.getBoundingClientRect();

        const cx = noRect.left + noRect.width  / 2;
        const cy = noRect.top  + noRect.height / 2;

        let dx = cx - e.clientX;
        let dy = cy - e.clientY;

        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        if (dist > 150) return;

        dx /= dist;
        dy /= dist;

        const curX = cx - boxRect.left;
        const curY = cy - boxRect.top;

        let newX = curX + dx * 80;
        let newY = curY + dy * 80;

        newX = Math.max(noRect.width  / 2, Math.min(boxRect.width  - noRect.width  / 2, newX));
        newY = Math.max(noRect.height / 2, Math.min(boxRect.height - noRect.height / 2, newY));

        noButton.style.left      = newX + "px";
        noButton.style.top       = newY + "px";
        noButton.style.transform = "translate(-50%, -50%)";
    });

    noButton.addEventListener("click", () => {
        noClicks++;

        const img = document.getElementById("sceneImage");
        if (img && noClicks <= noImages.length) {
            img.src = noImages[noClicks - 1];
        }

        switch (noClicks) {
            case 1:
                noButton.textContent = "Are you sure?";
                break;
            case 2:
                noButton.textContent = "Think about it...";
                break;
            case 3:
                noButton.textContent = "Wrong answer.";
                break;
            case 4:
                noButton.textContent = "This button seems broken.";
                break;
            case 5:
                noButton.textContent = "No 😔";
                noButton.style.transition = "font-size 0.3s ease, padding 0.3s ease";
                noButton.style.fontSize   = "0.4rem";
                noButton.style.padding    = "4px 8px";
                break;
        }
    });

yesButton.addEventListener("click", () => {
    title.textContent         = "Yay!! ❤️";
    paragraphs[0].textContent = "I can't wait!";
    paragraphs[1].textContent = "Let's watch Coraline together! 🍿🐈‍⬛";

    const img = document.getElementById("sceneImage");
    if (img) img.src = "images/cute-and-happy-funny-cat.jpg";

    new Audio("sounds/yipee.mp3").play();

    confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#ff6fae", "#ff9ac7", "#ffd6e7", "#ff4f9a", "#ffffff"]
    });
});
}
});