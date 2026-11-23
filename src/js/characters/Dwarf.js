import Warrior from './Warrior';
import Arm from '../weapons/Arm';
import Knife from '../weapons/Knife';
import Axe from '../weapons/Axe';

export default class Dwarf extends Warrior {
  weaponStack = [new Arm(), new Knife(), new Axe()];
}
