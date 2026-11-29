import Sword from '../Sword';

describe('Sword', () => {
  test('имеет табличные характеристики', () => {
    const sword = new Sword();

    expect(sword).toMatchObject({
      name: 'Меч',
      attack: 25,
      durability: 500,
      initDurability: 500,
      range: 1,
    });
  });
});
