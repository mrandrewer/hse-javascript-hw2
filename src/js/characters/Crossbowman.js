import Archer from './Archer';
import Arm from '../weapons/Arm';
import Knife from '../weapons/Knife';
import LongBow from '../weapons/LongBow';

export default class Crossbowman extends Archer {
  constructor(position, name) {
    super(position, name, [new LongBow(), new Knife(), new Arm()]);
    this.life = 85;
    this.attack = 8;
    this.agility = 20;
    this.luck = 15;
    this.description = 'Арбалетчик';
  }
}
