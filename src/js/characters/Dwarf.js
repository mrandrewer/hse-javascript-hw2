import Warrior from './Warrior';
import Arm from '../weapons/Arm';
import Knife from '../weapons/Knife';
import Axe from '../weapons/Axe';

export default class Dwarf extends Warrior {
  static maxLife = 130;

  constructor(position, name) {
    super(position, name, [new Axe(), new Knife(), new Arm()]);
    this.attack = 15;
    this.luck = 20;
    this.description = 'Гном';
    this.damageCounter = 0;
  }

  takeDamage(damage) {
    this.damageCounter += 1;

    const receivedDamage = (
      this.damageCounter % 6 === 0 && this.getLuck() > 0.5
    ) ? damage / 2 : damage;

    super.takeDamage(receivedDamage);
  }
}
