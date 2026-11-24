import Bow from './Bow';

export default class LongBow extends Bow {
  constructor() {
    super({
      name: 'Длинный лук',
      attack: 15,
      range: 4,
    });
  }
}
