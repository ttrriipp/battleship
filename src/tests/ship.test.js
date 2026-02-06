import Ship from "../modules/models/ship.js";

const ship = new Ship(2);

test("ship part", () => {
  expect(ship.parts[0]).toStrictEqual({ reference: ship, isHit: false });
});

test("1 hit must reflect on the ship accurately", () => {
  ship.hit(ship.parts[0]);
  expect(ship.hitCount).toBe(1);
  expect(ship.parts[0].isHit).toBe(true);
});

test("ship is not sunk", () => {
  expect(ship.isSunk()).toBe(false);
});

test("ship is now sunk", () => {
  ship.hit(ship.parts[1]);
  expect(ship.isSunk()).toBe(true);
});
