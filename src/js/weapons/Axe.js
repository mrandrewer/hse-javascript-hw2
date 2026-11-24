import Sword from './Sword';

export default class Axe extends Sword {
  constructor() {
    super({
      name: 'Секира',
      attack: 27,
      durability: 800,
    });
  }
}
