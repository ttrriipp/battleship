export default class Ship {
  constructor(length) {
    this.length = length;
    this.parts = [...Array(length)].map(() => ({
      reference: this,
      isHit: false,
    }));
    this.hitCount = 0;
  }

  hit(part) {
    part.isHit = true;
    this.hitCount++;
    return;
  }

  isSunk() {
    return this.length === this.hitCount;
  }
}
