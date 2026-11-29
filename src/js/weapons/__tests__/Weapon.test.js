import Weapon from '../Weapon';

describe('Weapon', () => {
  test('сохраняет характеристики и исходную прочность', () => {
    const weapon = new Weapon('Старый меч', 20, 10, 1);

    expect(weapon).toEqual({
      name: 'Старый меч',
      attack: 20,
      durability: 10,
      initDurability: 10,
      range: 1,
    });
  });

  test('takeDamage уменьшает прочность и не опускает ниже нуля', () => {
    const weapon = new Weapon('Старый меч', 20, 10, 1);

    weapon.takeDamage(5);
    expect(weapon.durability).toBe(5);

    weapon.takeDamage(50);
    expect(weapon.durability).toBe(0);
  });

  test('getDamage возвращает полную силу при прочности от 30%', () => {
    const weapon = new Weapon('Старый меч', 20, 10, 1);

    weapon.takeDamage(weapon.initDurability * (1 - 0.3));

    expect(weapon.getDamage()).toBe(weapon.attack);
  });

  test('getDamage возвращает половинную силу ниже порога', () => {
    const weapon = new Weapon('Старый меч', 20, 10, 1);

    weapon.takeDamage(weapon.initDurability * (1 - 0.3) + 1);

    expect(weapon.getDamage()).toBe(weapon.attack / 2);
  });

  test('isBroken и getDamage работают при нулевой прочности', () => {
    const weapon = new Weapon('Старый меч', 20, 10, 1);

    weapon.takeDamage(weapon.initDurability);

    expect(weapon.isBroken()).toBe(true);
    expect(weapon.getDamage()).toBe(0);
  });
});
