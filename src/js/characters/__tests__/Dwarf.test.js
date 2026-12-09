import Dwarf from '../Dwarf';
import Axe from '../../weapons/Axe';

describe('Dwarf', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('имеет табличные характеристики и стартовое оружие', () => {
    const dwarf = new Dwarf(0, 'Гном');

    expect(dwarf).toMatchObject({
      life: 130,
      magic: 20,
      speed: 2,
      attack: 15,
      agility: 5,
      luck: 20,
      description: 'Гном',
      position: 0,
      name: 'Гном',
    });
    expect(dwarf.weapon).toBeInstanceOf(Axe);
  });

  test('гном тратит ману на защиту при здоровье ниже половины от 130 HP', () => {
    const dwarf = new Dwarf(0, 'Гном');
    jest.spyOn(dwarf, 'getLuck').mockReturnValue(0.9);
    dwarf.life = 65;

    dwarf.takeDamage(1);
    expect(dwarf.life).toBe(64);
    expect(dwarf.magic).toBe(20);

    dwarf.takeDamage(10);
    expect(dwarf.life).toBe(64);
    expect(dwarf.magic).toBe(10);
  });

  test('каждый шестой удар наносится вдвое меньше при удаче больше 0.5', () => {
    const dwarf = new Dwarf(0, 'Гном');
    jest.spyOn(dwarf, 'getLuck').mockReturnValue(0.6);

    for (let hit = 1; hit < 6; hit += 1) {
      dwarf.takeDamage(10);
    }
    const lifeBeforeSixth = dwarf.life;

    dwarf.takeDamage(10);

    expect(dwarf.life).toBe(lifeBeforeSixth - 5);
  });
});
