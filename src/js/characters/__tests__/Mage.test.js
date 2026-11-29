import Mage from '../Mage';
import Staff from '../../weapons/Staff';
import Knife from '../../weapons/Knife';
import Arm from '../../weapons/Arm';

describe('Mage', () => {
  test('имеет табличные характеристики и стартовое оружие', () => {
    const mage = new Mage(0, 'Гендальф');

    expect(mage).toMatchObject({
      life: 70,
      magic: 100,
      speed: 1,
      attack: 5,
      agility: 8,
      luck: 10,
      description: 'Маг',
      position: 0,
      name: 'Гендальф',
    });
    expect(mage.weapon).toBeInstanceOf(Staff);
  });

  test('weaponStack содержит оставшиеся Knife и Arm после извлечения Staff', () => {
    const mage = new Mage(0, 'Маг');

    expect(mage.weaponStack.map((weapon) => weapon.constructor)).toEqual([
      Knife,
      Arm,
    ]);
  });

  test('takeDamage половинный при магии более 50 и уменьшает ману на 12', () => {
    const mage = new Mage(0, 'Маг');

    mage.takeDamage(20);

    expect(mage.life).toBe(60);
    expect(mage.magic).toBe(88);
  });

  test('takeDamage обычный, если магия не больше 50', () => {
    const mage = new Mage(0, 'Маг');
    mage.magic = 40;

    mage.takeDamage(20);

    expect(mage.life).toBe(50);
    expect(mage.magic).toBe(40);
  });
});
