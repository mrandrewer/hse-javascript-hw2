import Knife from '../Knife';

describe('Knife', () => {
  test('имеет табличные характеристики', () => {
    const knife = new Knife();

    expect(knife).toMatchObject({
      name: 'Нож',
      attack: 5,
      durability: 300,
      initDurability: 300,
      range: 1,
    });
  });
});
