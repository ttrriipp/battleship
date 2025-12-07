export default class Ship {
  constructor(length) {
    this.length = length;
    this.hitCount = 0;
  }

  hit() {
    this.hitCount++;
    return;
  }

  isSunk() {
    return this.length === this.hitCount;
  }
}
