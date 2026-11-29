import Player from './Player';
import Arm from '../weapons/Arm';
import Knife from '../weapons/Knife';
import Bow from '../weapons/Bow';

export default class Archer extends Player {
  constructor(
    position,
    name,
    weaponStack = [new Bow(), new Knife(), new Arm()],
  ) {
    super(position, name, weaponStack);
    this.life = 80;
    this.magic = 35;
    this.attack = 5;
    this.agility = 10;
    this.description = 'Лучник';
  }

  getDamage(distance) {
    if (distance > this.weapon.range) {
      return 0;
    }

    return ((this.attack + this.weapon.getDamage()) * this.getLuck() * distance)
      / this.weapon.range;
  }
}
