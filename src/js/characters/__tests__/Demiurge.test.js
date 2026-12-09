import Demiurge from '../Demiurge';
import StormStaff from '../../weapons/StormStaff';

describe('Demiurge', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('имеет табличные характеристики и стартовое оружие', () => {
    const demiurge = new Demiurge(0, 'Демиург');

    expect(demiurge).toMatchObject({
      life: 80,
      magic: 120,
      speed: 1,
      attack: 6,
      agility: 8,
      luck: 12,
      description: 'Демиург',
      position: 0,
      name: 'Демиург',
    });
    expect(demiurge.weapon).toBeInstanceOf(StormStaff);
  });

  test('демиург снижает урон только при запасе маны выше половины от 120', () => {
    const demiurge = new Demiurge(0, 'Демиург');
    demiurge.magic = 61;

    demiurge.takeDamage(10);
    expect(demiurge.life).toBe(75);
    expect(demiurge.magic).toBe(49);

    demiurge.magic = 60;
    demiurge.takeDamage(10);
    expect(demiurge.life).toBe(65);
    expect(demiurge.magic).toBe(60);
  });

  test('getDamage усиливается в 1.5 раза при мана больше нуля и удаче выше 0.6', () => {
    const demiurge = new Demiurge(0, 'Демиург');
    jest.spyOn(demiurge, 'getLuck').mockReturnValue(0.7);

    const baseDamage = demiurge.attack + demiurge.weapon.getDamage();

    expect(demiurge.getDamage(1)).toBe(baseDamage * demiurge.getLuck() * 1.5);
  });
});
