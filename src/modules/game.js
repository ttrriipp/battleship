import View from "./ui/index.js";
import Ship from "./models/ship.js";
import Player from "./models/player.js";

const shipSizeLabel = document.querySelector(".ship-size");
const players = [new Player(), new Player()];
const ships = [];

let isHorizontal = Math.random() < 0.5;
ships.push({ model: new Ship(4), isHorizontal: isHorizontal });
isHorizontal = Math.random() < 0.5;
ships.push({ model: new Ship(3), isHorizontal: isHorizontal });
isHorizontal = Math.random() < 0.5;
ships.push({ model: new Ship(3), isHorizontal: isHorizontal });
isHorizontal = Math.random() < 0.5;
ships.push({ model: new Ship(2), isHorizontal: isHorizontal });
isHorizontal = Math.random() < 0.5;
ships.push({ model: new Ship(2), isHorizontal: isHorizontal });
isHorizontal = Math.random() < 0.5;
ships.push({ model: new Ship(2), isHorizontal: isHorizontal });
isHorizontal = Math.random() < 0.5;
ships.push({ model: new Ship(1), isHorizontal: isHorizontal });
isHorizontal = Math.random() < 0.5;
ships.push({ model: new Ship(1), isHorizontal: isHorizontal });
isHorizontal = Math.random() < 0.5;
ships.push({ model: new Ship(1), isHorizontal: isHorizontal });
isHorizontal = Math.random() < 0.5;
ships.push({ model: new Ship(1), isHorizontal: isHorizontal });
isHorizontal = Math.random() < 0.5;
ships.push({ model: new Ship(1), isHorizontal: isHorizontal });
View.renderPlayerBoard(players[0].gameboard.board);

shipSizeLabel.textContent = "Ship size= " + ships[0].model.length;

const placeButton = document.querySelector(".place-button");
placeButton.addEventListener("click", () => {
  if (!ships.length) {
    initGame();
    return;
  }
  let randomX = Math.floor(Math.random() * 9);
  let randomY = Math.floor(Math.random() * 9);

  while (
    players[0].gameboard.board[randomY][randomX] === 1 ||
    players[0].gameboard.board[randomY][randomX].isHit === true ||
    (ships[0].isHorizontal && randomY + ships[0].model.length - 1 > 9) ||
    (!ships[0].isHorizontal && randomX + ships[0].model.length - 1 > 9)
  ) {
    randomX = Math.floor(Math.random() * 9);
    randomY = Math.floor(Math.random() * 9);
  }

  players[0].gameboard.placeShip(ships[0], randomX, randomY);
  ships.shift();
  View.renderPlayerBoard(players[0].gameboard.board);
});

function clickHandlerBoard(e) {
  console.log("wow");
  const selectedColumn = e.target.dataset.column;
  const selectedRow = e.target.dataset.row;

  players[1].gameboard.receiveAttack(selectedColumn, selectedRow);
  console.log("w2w");
  View.renderEnemyBoard(players[1].gameboard.board);
  if (gameOver(players)) return;
  players[0].computerTurn();
  View.renderPlayerBoard(players[0].gameboard.board);
}

function initGame() {
  shipSizeLabel.textContent = "game start";
  View.renderPlayerBoard(players[0].gameboard.board);
  View.renderEnemyBoard(players[1].gameboard.board);
  const board = document.querySelector("#player-two .board");
  board.addEventListener("click", clickHandlerBoard);
}

function gameOver(players) {
  return players[0].gameboard.allShipsAreSunk()
    ? true
    : players[1].gameboard.allShipsAreSunk()
      ? true
      : false;
}
