import Player from './Player';
import Arm from '../weapons/Arm';
import Knife from '../weapons/Knife';
import Sword from '../weapons/Sword';

export default class Warrior extends Player {
  weaponStack = [new Arm(), new Knife(), new Sword()];
}
