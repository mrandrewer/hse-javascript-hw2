import StormStaff from '../StormStaff';

describe('StormStaff', () => {
  test('имеет табличные и наследуемые характеристики', () => {
    const stormStaff = new StormStaff();

    expect(stormStaff).toMatchObject({
      name: 'Посох Бури',
      attack: 10,
      durability: 300,
      initDurability: 300,
      range: 3,
    });
  });
});
