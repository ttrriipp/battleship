import Driver from "./driver.js";
import Gameboard from "./gameboard.js";

class Ui {
  constructor() {
    this.game = new Driver();
  }

  renderBoard() {
    const boardOne = document.querySelector("#player > .board");
    const boardTwo = document.querySelector("#opponent > .board");
    const board = new Gameboard();

    board.board.forEach((row) => {
      row.forEach((cell, index) => {
        const cellButton = document.createElement("button");
        cellButton.classList.add("cell");
        cellButton.dataset.column = index;
        cellButton.textContent = "e";
        boardOne.appendChild(cellButton);
      });
    });

    board.board.forEach((row) => {
      row.forEach((cell, index) => {
        const cellButton = document.createElement("button");
        cellButton.classList.add("cell");
        cellButton.dataset.column = index;
        cellButton.textContent = "l";
        boardTwo.appendChild(cellButton);
      });
    });
  }
}

const wew = new Ui();
wew.renderBoard();
