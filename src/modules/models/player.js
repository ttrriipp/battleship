import Gameboard from "./gameboard.js";

export default class Player {
  constructor() {
    this.gameboard = new Gameboard();
  }

  computerTurn() {
    let randomX = Math.floor(Math.random() * 9);
    let randomY = Math.floor(Math.random() * 9);

    while (
      this.gameboard.board[randomY][randomX] === 1 ||
      this.gameboard.board[randomY][randomX].isHit === true
    ) {
      randomX = Math.floor(Math.random() * 9);
      randomY = Math.floor(Math.random() * 9);
    }
    this.gameboard.receiveAttack(randomX, randomY);
  }
}
