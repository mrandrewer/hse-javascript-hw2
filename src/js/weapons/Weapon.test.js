import Weapon from './Weapon';
import Arm from './Arm';
import Bow from './Bow';
import Sword from './Sword';
import Knife from './Knife';
import Staff from './Staff';
import LongBow from './LongBow';
import Axe from './Axe';
import StormStaff from './StormStaff';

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

  test('Arm не теряет прочность', () => {
    const arm = new Arm();

    arm.takeDamage(20);

    expect(arm.durability).toBe(Infinity);
    expect(arm.isBroken()).toBe(false);
  });

  test('getDamage возвращает полную силу при прочности от 30%', () => {
    const bow = new Bow();

    expect(bow.getDamage()).toBe(bow.attack);

    bow.takeDamage(bow.initDurability * (1 - 0.3));
    expect(bow.getDamage()).toBe(bow.attack);
  });

  test('getDamage возвращает половинную силу ниже порога', () => {
    const bow = new Bow();

    bow.takeDamage(bow.initDurability * (1 - 0.3) + 1);

    expect(bow.getDamage()).toBe(bow.attack / 2);
  });

  test('isBroken и getDamage работают при нулевой прочности', () => {
    const bow = new Bow();

    bow.takeDamage(bow.initDurability);

    expect(bow.isBroken()).toBe(true);
    expect(bow.getDamage()).toBe(0);
  });
});

describe('оружия персонажей', () => {
  test.each([
    [Arm, 'Рука', 1, Infinity, 1],
    [Bow, 'Лук', 10, 200, 3],
    [Sword, 'Меч', 25, 500, 1],
    [Knife, 'Нож', 5, 300, 1],
    [Staff, 'Посох', 8, 300, 2],
  ])('создает %p с табличными характеристиками', (ClassName, name, attack, durability, range) => {
    const weapon = new ClassName();

    expect(weapon.name).toBe(name);
    expect(weapon.attack).toBe(attack);
    expect(weapon.durability).toBe(durability);
    expect(weapon.initDurability).toBe(durability);
    expect(weapon.range).toBe(range);
  });

  test('создает улучшенное оружие с наследуемыми и переопределенными характеристиками', () => {
    const longBow = new LongBow();
    const axe = new Axe();
    const stormStaff = new StormStaff();

    expect(longBow).toMatchObject({
      name: 'Длинный лук',
      attack: 15,
      durability: 200,
      initDurability: 200,
      range: 4,
    });
    expect(axe).toMatchObject({
      name: 'Секира',
      attack: 27,
      durability: 800,
      initDurability: 800,
      range: 1,
    });
    expect(stormStaff).toMatchObject({
      name: 'Посох Бури',
      attack: 10,
      durability: 300,
      initDurability: 300,
      range: 3,
    });
  });
});
