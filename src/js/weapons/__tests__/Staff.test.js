import Staff from '../Staff';

describe('Staff', () => {
  test('имеет табличные характеристики', () => {
    const staff = new Staff();

    expect(staff).toMatchObject({
      name: 'Посох',
      attack: 8,
      durability: 300,
      initDurability: 300,
      range: 2,
    });
  });
});
