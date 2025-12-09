import Ship from "./ship.js";

const ship = new Ship(2);

test("ship part", () => {
  expect(ship.parts[0]).toStrictEqual({ reference: ship, isHit: false });
});

test("1 hit must reflect on the ship accurately", () => {
  ship.hit(ship.parts[0]);
  expect(ship.hitCount).toBe(1);
  expect(ship.parts[0].isHit).toBe(true);
});

test("another hit reflects accurately which is equal to 2", () => {
  ship.hit(ship.parts[1]);
  expect(ship.hitCount).toBe(2);
  expect(ship.parts[0].isHit).toBe(true);
  expect(ship.parts[1].isHit).toBe(true);
});

test("ship is now sunk", () => {
  expect(ship.isSunk()).toBe(true);
});
