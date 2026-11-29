import Mage from './Mage';
import Arm from '../weapons/Arm';
import Knife from '../weapons/Knife';
import StormStaff from '../weapons/StormStaff';

export default class Demiurge extends Mage {
  constructor(position, name) {
    super(position, name, [new StormStaff(), new Knife(), new Arm()]);
    this.life = 80;
    this.magic = 120;
    this.attack = 6;
    this.luck = 12;
    this.description = 'Демиург';
  }

  getDamage(distance) {
    let damage = super.getDamage(distance);

    if (this.magic > 0 && this.getLuck() > 0.6) {
      damage *= 1.5;
    }

    return damage;
  }
}
