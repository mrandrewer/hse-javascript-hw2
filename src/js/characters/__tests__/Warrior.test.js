import Warrior from '../Warrior';
import Sword from '../../weapons/Sword';
import Knife from '../../weapons/Knife';
import Arm from '../../weapons/Arm';

describe('Warrior', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('имеет табличные характеристики и стартовое оружие', () => {
    const warrior = new Warrior(6, 'Алёша Попович');

    expect(warrior).toMatchObject({
      life: 120,
      magic: 20,
      speed: 2,
      attack: 10,
      agility: 5,
      luck: 10,
      description: 'Воин',
      position: 6,
      name: 'Алёша Попович',
    });
    expect(warrior.weapon).toBeInstanceOf(Sword);
  });

  test('weaponStack содержит оставшиеся Knife и Arm после извлечения Sword', () => {
    const warrior = new Warrior(0, 'Воин');

    expect(warrior.weaponStack.map((weapon) => weapon.constructor)).toEqual([
      Knife,
      Arm,
    ]);
  });

  test('takeDamage списывает урон из магии при удаче выше 0.8', () => {
    const warrior = new Warrior(0, 'Воин');
    warrior.life = 50;
    jest.spyOn(warrior, 'getLuck').mockReturnValue(0.9);

    warrior.takeDamage(5);

    expect(warrior.life).toBe(50);
    expect(warrior.magic).toBe(15);
  });

  test('takeDamage списывает урон из жизни при нулевой магии', () => {
    const warrior = new Warrior(0, 'Воин');
    warrior.life = 50;
    warrior.magic = 0;

    warrior.takeDamage(5);

    expect(warrior.life).toBe(45);
  });
});
