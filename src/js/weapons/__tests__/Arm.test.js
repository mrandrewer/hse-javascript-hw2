import Arm from '../Arm';

describe('Arm', () => {
  test('имеет табличные характеристики', () => {
    const arm = new Arm();

    expect(arm).toMatchObject({
      name: 'Рука',
      attack: 1,
      durability: Infinity,
      initDurability: Infinity,
      range: 1,
    });
  });

  test('не теряет прочность при получении урона', () => {
    const arm = new Arm();

    arm.takeDamage(20);

    expect(arm.durability).toBe(Infinity);
    expect(arm.isBroken()).toBe(false);
  });
});
