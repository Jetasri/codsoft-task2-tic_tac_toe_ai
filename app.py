from flask import Flask, render_template, request, jsonify

app = Flask(__name__)
def check_winner(board, player):
    win_positions = [
        [0,1,2], [3,4,5], [6,7,8],
        [0,3,6], [1,4,7], [2,5,8],
        [0,4,8], [2,4,6]
    ]

    for pos in win_positions:
        if all(board[i] == player for i in pos):
            return True

    return False



def is_draw(board):
    return "" not in board



def minimax(board, depth, is_maximizing):

    if check_winner(board, "O"):
        return 1

    if check_winner(board, "X"):
        return -1

    if is_draw(board):
        return 0


    if is_maximizing:

        best_score = -100

        for i in range(9):

            if board[i] == "":

                board[i] = "O"

                score = minimax(board, depth + 1, False)

                board[i] = ""

                best_score = max(score, best_score)

        return best_score

    else:

        best_score = 100

        for i in range(9):

            if board[i] == "":

                board[i] = "X"

                score = minimax(board, depth + 1, True)

                board[i] = ""

                best_score = min(score, best_score)

        return best_score



def best_move(board):

    best_score = -100
    move = 0

    for i in range(9):

        if board[i] == "":

            board[i] = "O"

            score = minimax(board, 0, False)

            board[i] = ""

            if score > best_score:

                best_score = score
                move = i

    return move


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/ai-move", methods=["POST"])
def ai_move():

    data = request.json

    board = data["board"]

    move = best_move(board)

    return jsonify({"move": move})


if __name__ == "__main__":
    app.run(debug=True)