import Player from './Player';
import Arm from '../weapons/Arm';
import Knife from '../weapons/Knife';
import Staff from '../weapons/Staff';

export default class Mage extends Player {
  constructor(
    position,
    name,
    weaponStack = [new Staff(), new Knife(), new Arm()],
  ) {
    super(position, name, weaponStack);
    this.life = 70;
    this.magic = 100;
    this.attack = 5;
    this.agility = 8;
    this.description = 'Маг';
  }

  takeDamage(damage) {
    if (this.magic > 50) {
      super.takeDamage(damage / 2);
      this.magic -= 12;
    } else {
      super.takeDamage(damage);
    }
  }
}
