import Gameboard from "./gameboard.js";

const gameboard = new Gameboard();

describe("placeship function", () => {
  test("place a size 1 ship on the bottom right of the board", () => {
    const expected = [0, 0, 0, 0, 0, 0, 0, 0, 0, 1];

    // place ship expects a ship with its size, then it expects row, col to start
    gameboard.placeShip({ size: 1 }, 9, 9);
    expect(gameboard.board[9]).toEqual(expected);
  });

  test("do not allow to place ship on an occupied space", () => {
    expect(() => gameboard.placeShip({ size: 1 }, 9, 9)).toThrow();
  });

  test("place a size 4 vertical ship on the middle of the board", () => {
    const expected = [0, 0, 0, 0, 1, 1, 1, 1, 0, 0];

    gameboard.placeShip({ size: 4, isHorizontal: false }, 4, 3);
    expect(gameboard.board[3]).toEqual(expected);
  });

  test("don't allow to place out of bounds", () => {
    expect(() => gameboard.placeShip({ size: 4 }, -1, 9)).toThrow(
      "Chosen coordinates is out of bounds",
    );
  });

  test("don't allow to place out of bounds", () => {
    expect(() => gameboard.placeShip({ size: 4 }, 6, 10)).toThrow(
      "Chosen coordinates is out of bounds",
    );
  });

  test("must not let the ship exceed out of bounds by row", () => {
    expect(() => gameboard.placeShip({ size: 4 }, 7, 9)).toThrow(
      "Ship exceeds out of bounds (row)",
    );
  });

  test("do not allow to place ship on an occupied space", () => {
    expect(() => gameboard.placeShip({ size: 4 }, 6, 9)).toThrow();
  });

  test("must not let the ship exceed out of bounds by column", () => {
    expect(() =>
      gameboard.placeShip({ size: 4, isHorizontal: true }, 7, 9),
    ).toThrow("Ship exceeds out of bounds (column)");
  });

  test("place a size 3 horizontal ship on the bottom left of the board", () => {
    gameboard.placeShip({ size: 3, isHorizontal: true }, 9, 0);

    const expected = [1, 1, 1, 0, 0, 0, 0, 0, 0, 1];
    const rowShip = [];
    for (let i = 0; i < gameboard.limits[1] + 1; i++) {
      rowShip.push(gameboard.board[i][9]);
    }

    expect(rowShip).toEqual(expected);
  });

  test("place a size 3 horizontal ship on the middle of the board", () => {
    gameboard.placeShip({ size: 3, isHorizontal: true }, 4, 4);

    const expected = [0, 0, 0, 1, 1, 1, 1, 0, 0, 0];
    const rowShip = [];
    for (let i = 0; i < gameboard.limits[1] + 1; i++) {
      rowShip.push(gameboard.board[i][4]);
    }

    expect(rowShip).toEqual(expected);
  });
});
