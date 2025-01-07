import { createGrid } from './create_grid.js'
import { startGame } from './start_game.js'

let isGameStarted = false;


function popupwin() {
    let imgsrc = [
        "./img/magic_book.jpg",
        "./img/pacman_reading_book.jpg",
        "./img/ghost_chaising_pac.jpg",
        // "./img/pac_with_power.jpg",
        // "./img/pac_wins.jpg",
        // ".img/pac_looses.jpg",
    ];
    let storyscript = [
        "In ancient times, there existed a magical book called Shams Al-Ma'arif that bestowed mysterious powers.",
        "Pac-Man finds the glowing book in a dark cave. When he touches it, a magical portal appears and pulls him inside.",
        "Pac-Man arrives in a spooky world filled with angry ghosts. They chase him, but he collects Power Bullets to make them flee.",
        // "At a giant gate, Pac-Man fights the Ghost King. With the Power Bullets and the book, he wins and grabs the key.",
        // // "The book leads Pac-Man to a magical key. He crosses dangerous paths and avoids traps to reach it.",
        // "Pac-Man uses the key to escape through the portal. Back in the cave, he places the book back and leaves, happy and safe."
    ];
    const popup = document.getElementById("popup");
    const nextButton = document.getElementById("next");
    const story_img = document.getElementById("story_img");
    const story_description = document.getElementById("description");
    const Previous = document.getElementById("previous");

    let currentIndex = 0;

    function updateUI() {
        story_img.src = imgsrc[currentIndex];
        story_description.textContent = storyscript[currentIndex];
        Previous.style.display = currentIndex === 0 ? "none" : "block";
        nextButton.textContent = currentIndex === imgsrc.length - 1 ? "Play" : "Next";
    }

    nextButton.addEventListener("click", () => {
        if (currentIndex < imgsrc.length - 1 && currentIndex < storyscript.length - 1) {
            currentIndex++;
            updateUI();
        } else {
            popup.style.display = "none";
        }
    });

    Previous.addEventListener("click", () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateUI();
        }
    });

    popup.style.display = "block";
    updateUI();

    const skipButton = document.getElementById("skip-button");
    skipButton.addEventListener("click", () => {
        popup.style.display = "none";
    });
}


function Pac_Man() {

    const startButton = document.getElementById("start-button");
    const intro = document.getElementById("intro");
    const pattern = document.getElementById("pattern");
    const pause = document.getElementById("pause");
    const popup = document.getElementById("popup");

    if (!isGameStarted) {
        popupwin()
        pattern.style.display = "block";
        pause.style.display = "none"

    }
    startButton.addEventListener("click", () => {

        if (!isGameStarted) {
            popup.style.display = "none";
            pause.style.display = "block"
            pattern.style.display = "none";
            intro.play();
            isGameStarted = true;
            startButton.textContent = "Home";
            createGrid();
            startGame();
        } else {
            document.location.reload();
        }
    });
}

window.addEventListener("resize", () => {
    location.reload();
});

Pac_Man()


