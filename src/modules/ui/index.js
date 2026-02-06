export default class Ui {
  static renderPlayerBoard(playerGameboard) {
    const board = document.querySelector("#player-one .board");
    board.textContent = "";
    playerGameboard.forEach((row, rowIndex) => {
      row.forEach((cell, columnIndex) => {
        const cellButton = document.createElement("button");
        cellButton.classList.add("cell");
        cellButton.dataset.column = columnIndex;
        cellButton.dataset.row = rowIndex;
        if (cell !== 0) {
          cellButton.textContent = cell.reference.length;
        }
        if ((cell !== 0 || cell !== 1) && cell.isHit === true) {
          cellButton.textContent = "x";
        }
        board.appendChild(cellButton);
      });
    });
  }

  static renderEnemyBoard(playerGameboard) {
    const board = document.querySelector("#player-two .board");
    board.textContent = "";
    playerGameboard.forEach((row, rowIndex) => {
      row.forEach((cell, columnIndex) => {
        const cellButton = document.createElement("button");
        cellButton.classList.add("cell");
        cellButton.dataset.column = columnIndex;
        cellButton.dataset.row = rowIndex;
        if ((cell !== 0 || cell !== 1) && cell.isHit === true) {
          cellButton.textContent = "x";
        } else if (cell === 1) {
          cellButton.textContent = cell;
        }
        board.appendChild(cellButton);
      });
    });
  }
}
