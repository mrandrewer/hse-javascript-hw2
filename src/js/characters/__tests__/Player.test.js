import Player from '../Player';
import Archer from '../Archer';
import Warrior from '../Warrior';
import Arm from '../../weapons/Arm';
import Knife from '../../weapons/Knife';

describe('Player', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('инициализируется начальными характеристиками и координатами', () => {
    const player = new Player(10, 'Бэтмен');

    expect(player).toMatchObject({
      life: 100,
      magic: 20,
      speed: 1,
      attack: 10,
      agility: 5,
      luck: 10,
      description: 'Игрок',
      position: 10,
      name: 'Бэтмен',
    });
    expect(player.weapon).toBeInstanceOf(Arm);
  });

  test('getLuck использует удачу и случайное число', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0);

    const player = new Player(10, 'Игрок');

    expect(player.getLuck()).toBe(0.1);
  });

  test('getDamage учитывает удачу, дистанцию и дальность оружия', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0);
    const player = new Player(10, 'Игрок');

    expect(player.getDamage(1)).toBe((10 + 1) * 0.1);
    expect(player.getDamage(2)).toBe(0);
  });

  test('takeDamage не опускает жизнь ниже нуля и isDead работает', () => {
    const player = new Player(0, 'Игрок');

    player.takeDamage(10);
    expect(player.life).toBe(90);

    player.takeDamage(100);
    expect(player.life).toBe(0);
    expect(player.isDead()).toBe(true);
  });

  test('moveLeft и moveRight не выходят за скорость', () => {
    const player = new Player(6, 'Игрок');

    player.moveLeft(5);
    expect(player.position).toBe(5);

    player.moveRight(5);
    expect(player.position).toBe(6);
  });

  test('moveLeft бросает ошибку при отрицательной дистанции', () => {
    const player = new Player(6, 'Игрок');

    expect(() => player.moveLeft(-1)).toThrow(
      'distance должен быть неотрицательным',
    );
  });

  test('moveRight бросает ошибку при отрицательной дистанции', () => {
    const player = new Player(6, 'Игрок');

    expect(() => player.moveRight(-1)).toThrow(
      'distance должен быть неотрицательным',
    );
  });

  test('move снимает знак перед вызовом moveLeft', () => {
    const player = new Player(6, 'Игрок');

    player.move(-5);

    expect(player.position).toBe(5);
  });

  test('move передаёт положительную дистанцию в moveRight', () => {
    const player = new Player(6, 'Игрок');

    player.move(5);

    expect(player.position).toBe(7);
  });

  test('isAttackBlocked зависит от luck', () => {
    const player = new Player(0, 'Игрок');

    jest.spyOn(player, 'getLuck').mockReturnValue(0.5);
    expect(player.isAttackBlocked()).toBe(false);

    jest.spyOn(player, 'getLuck').mockReturnValue(0.95);
    expect(player.isAttackBlocked()).toBe(true);
  });

  test('dodged зависит от ловкости и скорости', () => {
    const player = new Player(0, 'Игрок');

    jest.spyOn(player, 'getLuck').mockReturnValue(0.95);
    expect(player.dodged()).toBe(true);

    jest.spyOn(player, 'getLuck').mockReturnValue(0.1);
    expect(player.dodged()).toBe(false);
  });

  test('takeAttack наносит урон оружию при блокировании', () => {
    const player = new Player(0, 'Игрок');
    jest.spyOn(player, 'isAttackBlocked').mockReturnValue(true);
    const { durability } = player.weapon;

    player.takeAttack(10);

    expect(player.weapon.durability).toBe(durability - 10);
    expect(player.life).toBe(100);
  });

  test('takeAttack не наносит урон при уклонении', () => {
    const player = new Player(0, 'Игрок');
    jest.spyOn(player, 'isAttackBlocked').mockReturnValue(false);
    jest.spyOn(player, 'dodged').mockReturnValue(true);

    player.takeAttack(10);

    expect(player.life).toBe(100);
  });

  test('takeAttack наносит обычный урон при отсутствии блокировки и уклонения', () => {
    const player = new Player(0, 'Игрок');
    jest.spyOn(player, 'isAttackBlocked').mockReturnValue(false);
    jest.spyOn(player, 'dodged').mockReturnValue(false);

    player.takeAttack(10);

    expect(player.life).toBe(90);
  });

  test('checkWeapon переключает оружие по очереди weaponStack', () => {
    const player = new Player(0, 'Игрок');

    player.weapon.durability = 0;
    player.checkWeapon();
    expect(player.weapon).toBeInstanceOf(Knife);

    player.weapon.durability = 0;
    player.checkWeapon();
    expect(player.weapon).toBeInstanceOf(Arm);
  });

  test('takeAttack переключает сломанное оружие после блокированной атаки', () => {
    const player = new Player(0, 'Игрок');
    jest.spyOn(player, 'isAttackBlocked').mockReturnValue(true);

    player.takeAttack(player.weapon.durability);

    expect(player.weapon).toBeInstanceOf(Arm);
  });

  test('tryAttack не наносит урон при недостаточной дальности оружия', () => {
    const player = new Player(0, 'Игрок');
    const enemy = new Player(5, 'Враг');
    jest.spyOn(enemy, 'takeAttack');

    player.tryAttack(enemy);

    expect(enemy.takeAttack).not.toHaveBeenCalled();
  });

  test('tryAttack наносит рассчитанный урон врагу', () => {
    const player = new Player(0, 'Игрок');
    const enemy = new Player(1, 'Враг');
    const logger = jest.fn();
    jest.spyOn(player, 'getLuck').mockReturnValue(0.5);
    jest.spyOn(player, 'getDamage').mockReturnValue(10);
    jest.spyOn(enemy, 'takeAttack');

    player.tryAttack(enemy, logger);

    expect(enemy.takeAttack).toHaveBeenCalledWith(10, logger);
    expect(logger).toHaveBeenCalledWith('Игрок атакует цель «Враг» оружием «Рука».');
  });

  test.each([
    { fighter: 'воина', Fighter: Warrior, remainingLife: 65 },
    { fighter: 'лучника', Fighter: Archer, remainingLife: 95 },
  ])(
    'tryAttack для $fighter удваивает урон и отталкивает врага в упор',
    ({ Fighter, remainingLife }) => {
      jest.spyOn(Math, 'random').mockReturnValue(0.4);
      const player = new Fighter(1, 'Игрок');
      const enemy = new Player(1, 'Враг');

      player.tryAttack(enemy);

      expect(enemy.position).toBe(2);
      expect(enemy.life).toBe(remainingLife);
    },
  );

  test('chooseEnemy выбирает слабейшего в пределах хода и дальности оружия', () => {
    const player = new Player(0, 'Игрок');
    const first = new Player(1, 'Первый');
    const second = new Player(2, 'Второй');
    first.life = 30;
    second.life = 20;

    expect(player.chooseEnemy([player, first, second])).toBe(second);
  });

  test('turn атакует ближайшего, если слабейший слишком далеко', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.4);
    const player = new Player(0, 'Игрок');
    const weakest = new Player(8, 'Слабейший');
    const farther = new Player(2, 'Дальний');
    const nearest = new Player(-1, 'Ближайший');
    weakest.life = 10;

    player.turn([player, weakest, farther, nearest]);

    expect(nearest.life).toBe(89);
    expect(farther.life).toBe(100);
    expect(weakest.life).toBe(10);
  });

  test('turn идёт к слабейшему, если никого нельзя атаковать за этот ход', () => {
    const player = new Player(0, 'Игрок');
    const weakest = new Player(8, 'Слабейший');
    const nearest = new Player(-3, 'Ближайший');
    weakest.life = 10;

    player.turn([player, weakest, nearest]);

    expect(player.position).toBe(1);
    expect(nearest.life).toBe(100);
    expect(weakest.life).toBe(10);
  });

  test('chooseEnemy исключает самого игрока и мёртвых противников', () => {
    const player = new Player(0, 'Игрок');
    const dead = new Player(1, 'Мёртвый');
    const alive = new Player(2, 'Живой');

    dead.life = 0;
    alive.life = 50;

    expect(player.chooseEnemy([player, dead, alive])).toBe(alive);
  });

  test('chooseEnemy возвращает undefined, если живых противников нет', () => {
    const player = new Player(0, 'Игрок');
    const dead = new Player(1, 'Мёртвый');
    dead.life = 0;

    expect(player.chooseEnemy([player, dead])).toBeUndefined();
  });

  test('moveToEnemy двигается к ближайшему противнику', () => {
    const player = new Player(0, 'Игрок');

    player.moveToEnemy({ position: 5 });

    expect(player.position).toBe(1);
  });

  test('moveToEnemy движется влево к противнику слева', () => {
    const player = new Player(5, 'Игрок');

    player.moveToEnemy({ position: 2 });

    expect(player.position).toBe(4);
  });

  test('moveToEnemy не меняет позицию при совпадении', () => {
    const player = new Player(5, 'Игрок');

    player.moveToEnemy({ position: 5 });

    expect(player.position).toBe(5);
  });

  test('turn выбирает врага, двигается к нему и атакует', () => {
    const player = new Player(0, 'Игрок');
    const enemy = new Player(5, 'Враг');
    const logger = jest.fn();

    jest.spyOn(player, 'chooseEnemy').mockReturnValue(enemy);
    jest.spyOn(player, 'moveToEnemy');
    jest.spyOn(player, 'tryAttack');

    player.turn([player, enemy], logger);

    expect(player.moveToEnemy).toHaveBeenCalledWith(enemy);
    expect(player.tryAttack).toHaveBeenCalledWith(enemy, logger);
    expect(logger).toHaveBeenCalledWith('Игрок перемещается с позиции 0 на 1.');
  });

  test('turn пропускает мёртвого игрока', () => {
    const player = new Player(0, 'Игрок');
    player.life = 0;
    jest.spyOn(player, 'chooseEnemy');

    player.turn([player]);

    expect(player.chooseEnemy).not.toHaveBeenCalled();
  });
});
