// 1. Gameboard Module
const Gameboard = (() => {
    let board = ["", "", "", "", "", "", "", "", ""];
    const getBoard = () => board;
    const setField = (index, sign) => {
        if (index >= board.length || board[index] !== "") return;
        board[index] = sign;
    };
    const reset = () => board.fill("");
    return { getBoard, setField, reset };
})();

// 2. Player Factory
const Player = (sign) => {
    return { getSign: () => sign };
};

// 3. Game Controller Module
const GameController = (() => {
    const playerX = Player("⏃"); 
    const playerO = Player("⍎"); 
    let round = 1;
    let isGameOver = false;

    const getCurrentPlayerName = () => {
        const nameX = document.getElementById("p1-name").value || "ARCHON";
        const nameO = document.getElementById("p2-name").value || "XENOS";
        return round % 2 === 1 ? nameX : nameO;
    };

    const updateStatus = (msg) => {
        const statusElement = document.getElementById("status");
        if (statusElement) statusElement.textContent = msg;
    };

    const checkWinner = () => {
        const winConditions = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], 
            [0, 3, 6], [1, 4, 7], [2, 5, 8], 
            [0, 4, 8], [2, 4, 6]             
        ];
        const board = Gameboard.getBoard();
        return winConditions.some(condition => {
            return condition.every(index => board[index] !== "" && board[index] === board[condition[0]]);
        });
    };

    const render = () => {
        const boardDiv = document.getElementById("board");
        if (!boardDiv) return;
        boardDiv.innerHTML = "";
        Gameboard.getBoard().forEach((val, index) => {
            const cell = document.createElement("div");
            cell.classList.add("cell");
            // Alien Colors
            if (val === "⏃") cell.style.color = "#ff00ff"; 
            if (val === "⍎") cell.style.color = "var(--alien-green)"; 
            
            cell.textContent = val;
            cell.addEventListener("click", () => playRound(index));
            boardDiv.appendChild(cell);
        });
    };

    const playRound = (fieldIndex) => {
        if (isGameOver || Gameboard.getBoard()[fieldIndex] !== "") return;

        const currentSign = round % 2 === 1 ? playerX.getSign() : playerO.getSign();
        Gameboard.setField(fieldIndex, currentSign);
        
        if (checkWinner()) {
            isGameOver = true;
            updateStatus(`${getCurrentPlayerName()} (${currentSign}) DOMINATES!`);
        } else if (round === 9) {
            isGameOver = true;
            updateStatus("⍎ STALEMATE ⏃");
        } else {
            round++;
            updateStatus(`${getCurrentPlayerName()}'S TURN`);
        }
        render();
    };

    const resetGame = () => {
        Gameboard.reset();
        round = 1;
        isGameOver = false;
        render();
        updateStatus(`${getCurrentPlayerName()}'S TURN`);
    };

    // Return everything the outside world needs
    return { render, resetGame, updateStatus }; 
})();

// 4. Initial Global Execution
// These run once when the script loads
GameController.updateStatus("ARCHON'S TURN");
GameController.render();

document.getElementById("reset").addEventListener("click", () => {
    GameController.resetGame();
});