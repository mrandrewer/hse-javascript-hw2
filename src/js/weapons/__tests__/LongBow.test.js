import LongBow from '../LongBow';

describe('LongBow', () => {
  test('имеет табличные и наследуемые характеристики', () => {
    const longBow = new LongBow();

    expect(longBow).toMatchObject({
      name: 'Длинный лук',
      attack: 15,
      durability: 200,
      initDurability: 200,
      range: 4,
    });
  });
});
