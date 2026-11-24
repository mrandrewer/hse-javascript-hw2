import Staff from './Staff';

export default class StormStaff extends Staff {
  constructor() {
    super({
      name: 'Посох Бури',
      attack: 10,
      range: 3,
    });
  }
}
