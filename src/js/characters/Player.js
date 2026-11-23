import Arm from '../weapons/Arm';
import Knife from '../weapons/Knife';

export default class Player {
  weaponStack = [new Knife(), new Arm()];
}
