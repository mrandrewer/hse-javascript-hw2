import Player from './Player';
import Arm from '../weapons/Arm';
import Knife from '../weapons/Knife';
import Sword from '../weapons/Sword';

export default class Warrior extends Player {
  static maxLife = 120;

  constructor(
    position,
    name,
    weaponStack = [new Sword(), new Knife(), new Arm()],
  ) {
    super(position, name, weaponStack);
    this.life = this.constructor.maxLife;
    this.speed = 2;
    this.description = 'Воин';
  }

  takeDamage(damage) {
    if (this.life < this.constructor.maxLife / 2 && this.getLuck() > 0.8 && this.magic > 0) {
      this.magic = Math.max(0, this.magic - damage);
      return;
    }

    super.takeDamage(damage);
  }
}
