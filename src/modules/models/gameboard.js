export default class Gameboard {
  constructor() {
    this.board = this.#generateBoard();
    this.limits = [0, 9];
    this.ships = [];
  }

  // query, message sent to self (must not test)
  #generateBoard() {
    const board = new Array(10);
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

    if (ship.isHorizontal && col + ship.model.length - 1 > this.limits[1]) {
      throw new Error("Ship exceeds out of bounds (column)");
    }
    if (!ship.isHorizontal && row + ship.model.length - 1 > this.limits[1]) {
      throw new Error("Ship exceeds out of bounds (row)");
    }

    if (this.board[col][row] !== 0) throw new Error("Occupied Space");
    // occupied space check
    if (ship.isHorizontal) {
      for (let i = 0; i < ship.model.length; i++) {
        this.board[col][row] = ship.model.parts[i];
        row++;
      }
    } else {
      for (let i = 0; i < ship.model.length; i++) {
        this.board[col][row] = ship.model.parts[i];
        col++;
      }
    }
    this.ships.push(ship);
  }

  receiveAttack(x, y) {
    if (this.board[y][x] === 1 || this.board[y][x].isHit === true)
      throw new Error("u already made that move twin");

    if (this.board[y][x] === 0) {
      this.board[y][x] = 1;
      return;
    }

    this.board[y][x].reference.hit(this.board[y][x]);
  }

  allShipsAreSunk() {
    return this.ships.every((ship) => ship.model.isSunk() === true);
  }
}
