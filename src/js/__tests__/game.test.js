import play from '../game';
import Player from '../characters/Player';

describe('play', () => {
  test('возвращает undefined без участников', () => {
    expect(play([])).toBeUndefined();
  });

  test('возвращает единственного живого участника без ходов', () => {
    const player = new Player(0, 'Игрок');

    expect(play([player])).toBe(player);
  });

  test('вызывает turn живых игроков до определения победителя', () => {
    const first = new Player(0, 'Первый');
    const second = new Player(1, 'Второй');

    jest.spyOn(first, 'turn');
    jest.spyOn(second, 'turn');

    play([first, second]);

    expect(first.turn).toHaveBeenCalled();
    expect(second.turn).toHaveBeenCalled();
  });

  test('возвращает единственного выжившего после цикличного розыгрыша', () => {
    const winner = new Player(0, 'Победитель');
    const loser = new Player(1, 'Проигравший');
    loser.life = 0;

    expect(play([winner, loser])).toBe(winner);
  });
});
