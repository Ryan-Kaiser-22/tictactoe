// 1. The Gameboard Module (IIFE - we only need one)
const Gameboard = (() => {
    let board = ["", "", "", "", "", "", "", "", ""];

    const getBoard = () => board;

    const setField = (index, sign) => {
        if (index > board.length || board[index] !== "") return;
        board[index] = sign;
    };

    const reset = () => {
        for (let i = 0; i < board.length; i++) {
            board[i] = "";
        }
    };

    return { getBoard, setField, reset };
})();

// 2. Player Factory
const Player = (sign) => {
    this.sign = sign;
    const getSign = () => sign;
    return { getSign };
};

// 3. Game Controller Module
const GameController = (() => {
    const playerX = Player("⏃"); 
const playerO = Player("⍎"); 
    let round = 1;
    let isGameOver = false;

    const playRound = (fieldIndex) => {
        if (isGameOver || Gameboard.getBoard()[fieldIndex] !== "") return;

        const currentSign = round % 2 === 1 ? playerX.getSign() : playerO.getSign();
        Gameboard.setField(fieldIndex, currentSign);
        
        if (checkWinner()) {
            isGameOver = true;
            updateStatus(`Player ${currentSign} Wins!`);
        } else if (round === 9) {
            isGameOver = true;
            updateStatus("It's a Draw!");
        } else {
            round++;
            updateStatus(`Player ${round % 2 === 1 ? "X" : "O"}'s Turn`);
        }
        render();
    };

    const checkWinner = () => {
        const winConditions = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
            [0, 4, 8], [2, 4, 6]             // Diagonals
        ];
        const board = Gameboard.getBoard();
        return winConditions.some(condition => {
            return condition.every(index => board[index] !== "" && board[index] === board[condition[0]]);
        });
    };

    const updateStatus = (msg) => document.getElementById("status").textContent = msg;

    const render = () => {
        const boardDiv = document.getElementById("board");
        boardDiv.innerHTML = "";
        Gameboard.getBoard().forEach((val, index) => {
            const cell = document.createElement("div");
            cell.classList.add("cell");
            cell.textContent = val;
            cell.addEventListener("click", () => playRound(index));
            boardDiv.appendChild(cell);
        });
    };

    const resetGame = () => {
        Gameboard.reset();
        round = 1;
        isGameOver = false;
        updateStatus("Player X's Turn");
        render();
    };

    return { render, resetGame };
})();

// Initialize
GameController.render();
document.getElementById("reset").addEventListener("click", GameController.resetGame);