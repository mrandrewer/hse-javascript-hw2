import Player from './Player';
import Arm from '../weapons/Arm';
import Knife from '../weapons/Knife';
import Staff from '../weapons/Staff';

export default class Mage extends Player {
  weaponStack = [new Arm(), new Knife(), new Staff()];
}
