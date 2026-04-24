const startScreen = document.getElementById('start-screen');
const playButton = document.getElementById('play-button');

// Logika untuk menghilangkan Start Screen
playButton.addEventListener('click', () => {
    startScreen.classList.add('hidden');
});

// Tambahkan logika game Tic Tac Toe kamu di bawah ini...
// Contoh: handle cell clicks, check winner, dll.

let playerO = 'O';
let playerX = 'X';
let currPlayer = playerO;

//                0   1   2   3   4   5   6   7   8
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let gamwCells;

let winningCombinations = [
    [0, 1, 2], 
    [3, 4, 5], 
    [6, 7, 8], 
    [0, 3, 6], 
    [1, 4, 7], 
    [2, 5, 8], 
    [0, 4, 8], 
    [2, 4, 6]  
];

let gameOver = false;
let restartGameButton;

window.onload = function() {
    gamwCells = document.getElementsByClassName("game-cell");
    for (let cell of gamwCells) {
        cell.addEventListener('click',placeCell); 
       }
        restartGameButton = document.getElementById('reset-button');
        restartGameButton.addEventListener('click', restartGame);
    }


    function placeCell() {
        if (gameOver) {
            return; 
        }

        const index = parseInt(this.getAttribute('data-cell-index'));
        if (gameBoard[index] !== '') {
            return; 
        }

        this.innerText = currPlayer;
        gameBoard[index] = currPlayer;

        //change players
        currPlayer = (currPlayer == playerO) ? playerX : playerO;  

        //check winner
        checkWinner();
    }

function checkWinner() {
    for (let winCombination of winningCombinations) {
        let a = gameBoard[winCombination[0]];
        let b = gameBoard[winCombination[1]];
        let c = gameBoard[winCombination[2]];

        if (a == b && b == c && a != '') {
            //upadate styling for winning cells
            for (let i = 0; i < gameBoard.length; i++) {
                if (winCombination.includes(i)) {
                    gamwCells[i].classList.add('winning-game-cell');
            }

            }
            gameOver = true;
            return;

        }
    }


}

function restartGame() {
    gameOver = false;
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    for (let cell of gamwCells) {
        cell.innerText = '';
        cell.classList.remove('winning-game-cell');
    }
} 

