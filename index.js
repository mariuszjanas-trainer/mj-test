const readline = require('node:readline/promises');
const { stdin, stdout } = require('node:process');

const rl = readline.createInterface({ input: stdin, output: stdout });
const board = Array(9).fill(' ');
const winningLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function printBoard() {
  const cells = board.map((mark, index) => mark === ' ' ? String(index + 1) : mark);
  console.log(`\n ${cells[0]} | ${cells[1]} | ${cells[2]}\n---+---+---\n ${cells[3]} | ${cells[4]} | ${cells[5]}\n---+---+---\n ${cells[6]} | ${cells[7]} | ${cells[8]}\n`);
}

function hasWon(mark) {
  return winningLines.some((line) => line.every((index) => board[index] === mark));
}

async function play() {
  let currentPlayer = 'X';
  console.log('Welcome to Tic-Tac-Toe! Choose a square by entering its number.');

  while (true) {
    printBoard();
    const answer = await rl.question(`Player ${currentPlayer}, choose a square (1-9): `);
    const position = Number(answer) - 1;

    if (!Number.isInteger(position) || position < 0 || position > 8) {
      console.log('Please enter a number from 1 to 9.');
      continue;
    }
    if (board[position] !== ' ') {
      console.log('That square is already taken. Try again.');
      continue;
    }

    board[position] = currentPlayer;
    if (hasWon(currentPlayer)) {
      printBoard();
      console.log(`Player ${currentPlayer} wins!`);
      break;
    }
    if (board.every((square) => square !== ' ')) {
      printBoard();
      console.log("It's a draw!");
      break;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  }
}

play()
  .catch((error) => {
    console.error('The game ended unexpectedly:', error.message);
    process.exitCode = 1;
  })
  .finally(() => rl.close());
