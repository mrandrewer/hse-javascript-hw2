import Mage from './Mage';
import Arm from '../weapons/Arm';
import Knife from '../weapons/Knife';
import StormStaff from '../weapons/StormStaff';

export default class Demiurge extends Mage {
  weaponStack = [new Arm(), new Knife(), new StormStaff()];
}
