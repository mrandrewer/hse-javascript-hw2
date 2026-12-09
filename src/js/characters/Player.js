import Arm from '../weapons/Arm';
import Knife from '../weapons/Knife';

export default class Player {
  constructor(position, name, weaponStack = [new Arm(), new Knife()]) {
    this.life = 100;
    this.magic = 20;
    this.speed = 1;
    this.attack = 10;
    this.agility = 5;
    this.luck = 10;
    this.description = 'Игрок';
    this.position = position;
    this.name = name;
    this.weaponStack = weaponStack;
    this.weapon = this.getNextWeapon();
  }

  getNextWeapon() {
    return this.weaponStack.shift();
  }

  getLuck() {
    return (Math.random() * 100 + this.luck) / 100;
  }

  getDamage(distance) {
    if (distance > this.weapon.range) {
      return 0;
    }

    return ((this.attack + this.weapon.getDamage()) * this.getLuck()) / distance;
  }

  takeDamage(damage) {
    this.life = Math.max(0, this.life - damage);
  }

  isDead() {
    return this.life === 0;
  }

  moveLeft(distance) {
    if (distance < 0) {
      throw new Error('distance должен быть неотрицательным');
    }

    this.position -= Math.min(distance, this.speed);
  }

  moveRight(distance) {
    if (distance < 0) {
      throw new Error('distance должен быть неотрицательным');
    }

    this.position += Math.min(distance, this.speed);
  }

  move(distance) {
    if (distance < 0) {
      this.moveLeft(Math.abs(distance));
    } else {
      this.moveRight(distance);
    }
  }

  isAttackBlocked() {
    return this.getLuck() > (100 - this.luck) / 100;
  }

  dodged() {
    const dodgeThreshold = (100 - this.agility - this.speed * 3) / 100;
    return this.getLuck() > dodgeThreshold;
  }

  takeAttack(damage) {
    if (this.isAttackBlocked()) {
      this.weapon.takeDamage(damage);
      this.checkWeapon();
      return;
    }

    if (this.dodged()) {
      return;
    }

    this.takeDamage(damage);
  }

  checkWeapon() {
    if (!this.weapon.isBroken()) {
      return;
    }

    this.weapon = this.getNextWeapon() || new Arm();
  }

  tryAttack(enemy) {
    const distance = Math.abs(enemy.position - this.position);

    if (distance > this.weapon.range) {
      return;
    }

    this.weapon.takeDamage(10 * this.getLuck());

    const pointBlank = distance === 0;
    const damage = this.getDamage(pointBlank ? 1 : distance);

    if (pointBlank) {
      enemy.moveRight(1);
      enemy.takeAttack(damage * 2);
    } else {
      enemy.takeAttack(damage);
    }

    this.checkWeapon();
  }

  chooseEnemy(players) {
    const livingPlayers = players.filter(
      (player) => player !== this && !player.isDead(),
    );

    if (livingPlayers.length === 0) {
      return undefined;
    }

    return livingPlayers.reduce((enemy, player) => (
      player.life < enemy.life ? player : enemy
    ), livingPlayers[0]);
  }

  moveToEnemy(enemy) {
    if (enemy.position > this.position) {
      this.moveRight(enemy.position - this.position);
    } else if (enemy.position < this.position) {
      this.moveLeft(this.position - enemy.position);
    }
  }

  turn(players) {
    if (this.isDead()) {
      return;
    }

    const enemy = this.chooseEnemy(players);

    if (!enemy) {
      return;
    }

    this.moveToEnemy(enemy);
    this.tryAttack(enemy);
  }
}
