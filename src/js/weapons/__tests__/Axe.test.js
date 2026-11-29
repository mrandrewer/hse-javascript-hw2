import Axe from '../Axe';

describe('Axe', () => {
  test('имеет табличные и наследуемые характеристики', () => {
    const axe = new Axe();

    expect(axe).toMatchObject({
      name: 'Секира',
      attack: 27,
      durability: 800,
      initDurability: 800,
      range: 1,
    });
  });
});
