export class Castle {
  constructor(maxHp, gateX, checkpointX) {
    this.maxHp = maxHp;
    this.hp = maxHp;
    this.gateX = gateX;
    this.checkpointX = checkpointX;
  }

  takeDamage(amount) {
    this.hp = Math.max(0, this.hp - Math.max(0, amount));
    return this.hp;
  }

  reset(maxHp = this.maxHp) {
    this.maxHp = maxHp;
    this.hp = maxHp;
  }

  isDestroyed() {
    return this.hp <= 0;
  }

  getHealthRatio() {
    return this.maxHp > 0 ? this.hp / this.maxHp : 0;
  }
}
