const boxes = document.querySelectorAll(".box");
const resetBtn = document.querySelector("#reset-btn");
const statusText = document.querySelector("#status");

let turnX = true; // Track whose turn it is
let gameActive = true;

const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6]             // Diagonals
];

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (box.innerText === "" && gameActive) {
            if (turnX) {
                box.innerText = "X";
                box.style.color = "#f899b6"; // X is pink-ish
                statusText.innerText = "Player O's Turn";
            } else {
                box.innerText = "O";
                box.style.color = "#555"; // O is dark grey
                statusText.innerText = "Player X's Turn";
            }
            turnX = !turnX; // Switch turn
            checkWinner();
        }
    });
});

const checkWinner = () => {
    let winFound = false;

    for (let pattern of winPatterns) {
        let [a, b, c] = pattern;
        let val1 = boxes[a].innerText;
        let val2 = boxes[b].innerText;
        let val3 = boxes[c].innerText;

        if (val1 !== "" && val1 === val2 && val2 === val3) {
            statusText.innerText = `Winner: Player ${val1}! 🎉`;
            gameActive = false;
            winFound = true;
            return;
        }
    }

    // Draw logic: if all boxes are full and no winner found
    let allFilled = Array.from(boxes).every(box => box.innerText !== "");
    if (allFilled && !winFound) {
        statusText.innerText = "It's a Draw! 🤝";
        gameActive = false;
    }
};

resetBtn.addEventListener("click", () => {
    turnX = true;
    gameActive = true;
    statusText.innerText = "Player X's Turn";
    boxes.forEach(box => {
        box.innerText = "";
    });
});