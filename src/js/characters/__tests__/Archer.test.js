import Archer from '../Archer';
import Bow from '../../weapons/Bow';
import Knife from '../../weapons/Knife';
import Arm from '../../weapons/Arm';

describe('Archer', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('имеет табличные характеристики и стартовое оружие', () => {
    const archer = new Archer(2, 'Леголас');

    expect(archer).toMatchObject({
      life: 80,
      magic: 35,
      speed: 1,
      attack: 5,
      agility: 10,
      luck: 10,
      description: 'Лучник',
      position: 2,
      name: 'Леголас',
    });
    expect(archer.weapon).toBeInstanceOf(Bow);
  });

  test('weaponStack содержит оставшиеся Knife и Arm после извлечения Bow', () => {
    const archer = new Archer(0, 'Лучник');

    expect(archer.weaponStack.map((weapon) => weapon.constructor)).toEqual([
      Knife,
      Arm,
    ]);
  });

  test('getDamage использует формулу лучника', () => {
    const archer = new Archer(0, 'Лучник');
    jest.spyOn(archer, 'getLuck').mockReturnValue(0.5);

    expect(archer.getDamage(2)).toBe(((5 + 10) * 0.5 * 2) / 3);
  });
});
