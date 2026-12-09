import { createElement, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './css/style.css';
import play, {
  Archer,
  Crossbowman,
  Demiurge,
  Dwarf,
  Mage,
  Warrior,
} from './js/game';

const defaultFighters = [
  {
    Fighter: Warrior,
    name: 'Алёша Попович',
    role: 'Воин',
    position: '0',
    selected: true,
  },
  {
    Fighter: Archer,
    name: 'Леголас',
    role: 'Лучник',
    position: '4',
    selected: true,
  },
  {
    Fighter: Mage,
    name: 'Гендальф',
    role: 'Маг',
    position: '8',
    selected: true,
  },
  {
    Fighter: Dwarf,
    name: 'Гимли',
    role: 'Гном',
    position: '12',
    selected: false,
  },
  {
    Fighter: Crossbowman,
    name: 'Вильгельм Телль',
    role: 'Арбалетчик',
    position: '16',
    selected: false,
  },
  {
    Fighter: Demiurge,
    name: 'Эру',
    role: 'Демиург',
    position: '20',
    selected: false,
  },
];

function runBattle(fighters) {
  const participants = fighters.filter(({ selected }) => selected).map(
    ({ Fighter, name, position }) => new Fighter(Number(position), name),
  );
  const roster = participants
    .map(({ name, description, position }) => `${name} (${description}, позиция ${position})`)
    .join(' · ');
  const messages = [];
  const winner = play(participants, (message) => messages.push(message));
  const result = winner ? `Победитель — ${winner.name}.` : 'Бой завершился без победителя.';

  return {
    roster,
    log: messages.join('\n'),
    result,
  };
}

function App({ initialBattle }) {
  const [fighters, setFighters] = useState(defaultFighters);
  const [battle, setBattle] = useState(initialBattle);
  const canStart = fighters.filter(({ selected }) => selected).length >= 2;

  function updateFighter(name, changes) {
    setFighters((current) => current.map((fighter) => (
      fighter.name === name ? { ...fighter, ...changes } : fighter
    )));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setBattle(runBattle(fighters));
  }

  return (
    <main>
      <h1>RPG Game</h1>
      <form onSubmit={handleSubmit}>
        <fieldset>
          <legend>Бойцы</legend>
          <p>Выберите минимум двух бойцов и укажите их начальные позиции.</p>
          <ul className="fighter-list">
            {fighters.map(({
              name, role, position, selected,
            }) => (
              <li className="fighter-row" key={name}>
                <label className="fighter-choice">
                  <input
                    type="checkbox"
                    checked={selected}
                    onChange={(event) => updateFighter(name, { selected: event.target.checked })}
                  />
                  <span>{name} <small>{role}</small></span>
                </label>
                <label className="fighter-position">
                  Позиция
                  <input
                    type="number"
                    value={position}
                    aria-label={`Начальная позиция бойца ${name}`}
                    onChange={(event) => updateFighter(name, { position: event.target.value })}
                    disabled={!selected}
                    required
                  />
                </label>
              </li>
            ))}
          </ul>
        </fieldset>
        <button type="submit" disabled={!canStart}>Начать бой</button>
      </form>

      <h2>Ход боя</h2>
      <p>{battle.roster}</p>
      <p id="battle-result" role="status">{battle.result}</p>
      <pre id="battle-log">{battle.log}</pre>
    </main>
  );
}

const initialBattle = runBattle(defaultFighters);
createRoot(document.querySelector('#app')).render(createElement(App, { initialBattle }));
