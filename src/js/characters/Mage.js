import Player from './Player';
import Arm from '../weapons/Arm';
import Knife from '../weapons/Knife';
import Staff from '../weapons/Staff';

export default class Mage extends Player {
  static maxMagic = 100;

  constructor(
    position,
    name,
    weaponStack = [new Staff(), new Knife(), new Arm()],
  ) {
    super(position, name, weaponStack);
    this.life = 70;
    this.magic = this.constructor.maxMagic;
    this.attack = 5;
    this.agility = 8;
    this.description = 'Маг';
  }

  takeDamage(damage) {
    if (this.magic > this.constructor.maxMagic / 2) {
      super.takeDamage(damage / 2);
      this.magic -= 12;
    } else {
      super.takeDamage(damage);
    }
  }
}
