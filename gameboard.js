import Ship from "./ship.js";

export default class Gameboard {
  constructor() {
    this.board = this.#generateBoard();
    this.limits = [0, 9];
  }

  // query, message sent to self (must not test)
  #generateBoard() {
    board = new Array(10);
    for (let i = 0; i < board.length; i++) {
      board[i] = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    }

    return board;
  }

  // command, side effect (changes the board)
  placeShip(ship, row, col) {
    // out of bounds check
    if (
      row < this.limits[0] ||
      row > this.limits[1] ||
      col < this.limits[0] ||
      col > this.limits[1]
    ) {
      throw new Error("Chosen coordinates is out of bounds");
    }

    if (ship.isHorizontal && col + ship.length - 1 > this.limits[1]) {
      throw new Error("Ship exceeds out of bounds (column)");
    }
    if (!ship.isHorizontal && row + ship.length - 1 > this.limits[1]) {
      throw new Error("Ship exceeds out of bounds (row)");
    }

    // occupied space check
    if (ship.isHorizontal) {
      for (let i = 0; i < ship.model.length; i++) {
        if (this.board[col][row] !== 0) throw new Error("Occupied Space");
        this.board[col][row] = ship.model.parts[i];
        col++;
      }
    } else {
      for (let i = 0; i < ship.model.length; i++) {
        if (this.board[col][row] !== 0) throw new Error("Occupied Space");
        this.board[col][row] = ship.model.parts[i];
        row++;
      }
    }
  }

  receiveAttack(x, y) {
    // if (
  }
}
