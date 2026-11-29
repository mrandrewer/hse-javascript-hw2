import Crossbowman from '../Crossbowman';
import LongBow from '../../weapons/LongBow';

describe('Crossbowman', () => {
  test('имеет табличные характеристики и стартовое оружие', () => {
    const crossbowman = new Crossbowman(0, 'Арбалетчик');

    expect(crossbowman).toMatchObject({
      life: 85,
      magic: 35,
      speed: 1,
      attack: 8,
      agility: 20,
      luck: 15,
      description: 'Арбалетчик',
      position: 0,
      name: 'Арбалетчик',
    });
    expect(crossbowman.weapon).toBeInstanceOf(LongBow);
  });
});
