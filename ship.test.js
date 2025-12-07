import Ship from "./ship.js";

const ship = new Ship(3);

test("1 hit must reflect", () => {
  ship.hit();
  expect(ship.hitCount).toBe(1);
});

test("the ship has been hit 3 times", () => {
  ship.hit();
  ship.hit();
  expect(ship.hitCount).toBe(3);
});

test("ship has sunk after hit limit", () => {
  expect(ship.isSunk()).toBe(true);
});
