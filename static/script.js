const cells = document.querySelectorAll(".cell");

const statusText = document.getElementById("status");

let board = ["", "", "", "", "", "", "", "", ""];

let gameOver = false;


const winPatterns = [

    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]
];



cells.forEach(cell => {

    cell.addEventListener("click", playerMove);

});



function playerMove(){

    const index = this.dataset.index;


    if(board[index] !== "" || gameOver){

        return;
    }


    board[index] = "X";

    this.innerText = "X";


    if(checkWinner("X")){

        statusText.innerText = "You Win!";

        gameOver = true;

        return;
    }


    if(board.every(cell => cell !== "")){

        statusText.innerText = "Draw!";

        return;
    }


    statusText.innerText = "AI Thinking...";


    fetch("/ai-move", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            board: board
        })

    })

    .then(response => response.json())

    .then(data => {

        const aiIndex = data.move;


        board[aiIndex] = "O";

        cells[aiIndex].innerText = "O";


        if(checkWinner("O")){

            statusText.innerText = "AI Wins!";

            gameOver = true;

            return;
        }


        if(board.every(cell => cell !== "")){

            statusText.innerText = "Draw!";

            return;
        }


        statusText.innerText = "Your Turn";

    });

}



function checkWinner(player){

    return winPatterns.some(pattern => {

        return pattern.every(index => {

            return board[index] === player;

        });

    });

}



function resetGame(){

    board = ["", "", "", "", "", "", "", "", ""];

    gameOver = false;


    cells.forEach(cell => {

        cell.innerText = "";

    });


    statusText.innerText = "Your Turn";
}