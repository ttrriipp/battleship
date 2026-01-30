import Ship from "../../ship.js";
import Player from "./player.js";

export default class Driver {
  constructor() {
    this.players = [new Player(), new Player()];
    this.players[0].gameboard.placeShip(
      { model: new Ship(1), isHorizontal: false },
      9,
      9,
    );

    this.players[1].gameboard.placeShip(
      { model: new Ship(1), isHorizontal: false },
      0,
      0,
    );
  }
}
