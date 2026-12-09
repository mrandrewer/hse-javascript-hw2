import Archer from './characters/Archer';
import Warrior from './characters/Warrior';
import Mage from './characters/Mage';
import Dwarf from './characters/Dwarf';
import Crossbowman from './characters/Crossbowman';
import Demiurge from './characters/Demiurge';

export default function play(players, logger) {
  const participants = [...(players ?? [])];
  const maxTurns = participants.length * 100;
  let turns = 0;

  while (
    participants.filter((player) => !player.isDead()).length > 1
    && turns < maxTurns
  ) {
    const livingPlayers = participants.filter((player) => !player.isDead());

    logger?.(`Раунд ${turns + 1}`);
    livingPlayers.forEach((player) => {
      player.turn(participants, logger);
    });
    logger?.('');

    turns += 1;
  }

  const survivors = participants.filter((player) => !player.isDead());
  return survivors.length === 1 ? survivors[0] : undefined;
}

export {
  Archer,
  Warrior,
  Mage,
  Dwarf,
  Crossbowman,
  Demiurge,
};
