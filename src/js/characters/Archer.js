import Player from './Player';
import Arm from '../weapons/Arm';
import Knife from '../weapons/Knife';
import Bow from '../weapons/Bow';

export default class Archer extends Player {
  weaponStack = [new Arm(), new Knife(), new Bow()];
}
