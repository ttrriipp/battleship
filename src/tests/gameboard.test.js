import Gameboard from "../modules/models/gameboard.js";
import Ship from "../modules/models/ship.js";

const gameboard = new Gameboard();

describe("placeship function", () => {
  test("place a length 1 ship on the bottom right of the board", () => {
    gameboard.placeShip({ model: new Ship(1), isHorizontal: false }, 9, 9);
    expect(gameboard.board[9][9]).toHaveProperty("reference");
  });

  test("place a length 2 horizontal ship on the bottom left of the board", () => {
    const ship = new Ship(2);
    gameboard.placeShip({ model: ship, isHorizontal: true }, 8, 1);
    expect(gameboard.board[1][8]).toHaveProperty("reference", ship);
    expect(gameboard.board[1][9]).toHaveProperty("reference", ship);
  });

  test("do not allow to place out of bounds", () => {
    expect(() =>
      gameboard.placeShip({ model: new Ship(4), isHorizontal: false }, 10, 8),
    ).toThrow();
  });

  test("do not allow to the ship to exceed out of bound (row)", () => {
    expect(() =>
      gameboard.placeShip({ model: new Ship(4), isHorizontal: false }, 9, 8),
    ).toThrow("Ship exceeds out of bounds (row)");
  });

  test("do not allow to the ship to exceed out of bound (column)", () => {
    expect(() =>
      gameboard.placeShip({ model: new Ship(4), isHorizontal: true }, 9, 8),
    ).toThrow("Ship exceeds out of bounds (column)");
  });

  test("two ships placed are recognized", () => {
    expect(gameboard.ships.length).toEqual(2);
  });
});

describe("receive attack function", () => {
  test("an attack hit a ship", () => {
    gameboard.receiveAttack(9, 9);
    expect(gameboard.board[9][9]).toHaveProperty("isHit", true);
  });

  test("the spot has already been attacked", () => {
    expect(() => gameboard.receiveAttack(9, 9)).toThrow();
  });

  test("the attack did not hit a ship", () => {
    gameboard.receiveAttack(9, 8);
    expect(gameboard.board[8][9]).toEqual(1);
  });
});

describe("report whether or not all of their ships have been sunk", () => {
  test("expect 2 ships in the board in total", () => {
    expect(gameboard.ships.length).toEqual(2);
  });

  test("some ships of the gameboard are still not sunken", () => {
    expect(gameboard.allShipsAreSunk()).toBeFalsy();
  });

  test("all ships of the gameboard are sunken", () => {
    gameboard.receiveAttack(8, 1);
    gameboard.receiveAttack(9, 1);
    expect(gameboard.allShipsAreSunk()).toBeTruthy();
  });
});
