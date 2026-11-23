import Archer from './Archer';
import Arm from '../weapons/Arm';
import Knife from '../weapons/Knife';
import LongBow from '../weapons/LongBow';

export default class Crossbowman extends Archer {
  weaponStack = [new Arm(), new Knife(), new LongBow()];
}
