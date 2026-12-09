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

  takeAttack(damage, logger) {
    if (this.isAttackBlocked()) {
      logger?.(`${this.name} блокирует удар оружием «${this.weapon.name}».`);
      this.weapon.takeDamage(damage);
      this.checkWeapon(logger);
      return;
    }

    if (this.dodged()) {
      logger?.(`${this.name} уклоняется от удара.`);
      return;
    }

    this.takeDamage(damage);
    logger?.(`${this.name}: здоровье ${this.life.toFixed(1)}, мана ${this.magic.toFixed(1)}.`);
    if (this.isDead()) {
      logger?.(`${this.name} выбывает из боя.`);
    }
  }

  checkWeapon(logger) {
    if (!this.weapon.isBroken()) {
      return;
    }

    const brokenWeapon = this.weapon.name;
    this.weapon = this.getNextWeapon() || new Arm();
    logger?.(`${this.name}: оружие «${brokenWeapon}» сломалось. Теперь «${this.weapon.name}».`);
  }

  tryAttack(enemy, logger) {
    const distance = Math.abs(enemy.position - this.position);

    if (distance > this.weapon.range) {
      logger?.(`${this.name} не достаёт до цели «${enemy.name}».`);
      return;
    }

    logger?.(`${this.name} атакует цель «${enemy.name}» оружием «${this.weapon.name}».`);
    this.weapon.takeDamage(10 * this.getLuck());

    const pointBlank = distance === 0;
    const damage = this.getDamage(pointBlank ? 1 : distance);

    if (pointBlank) {
      enemy.moveRight(1);
      logger?.(`Удар в упор. ${enemy.name} отлетает на позицию ${enemy.position}.`);
    }

    enemy.takeAttack(pointBlank ? damage * 2 : damage, logger);
    this.checkWeapon(logger);
  }

  chooseEnemy(players) {
    const livingPlayers = players.filter(
      (player) => player !== this && !player.isDead(),
    );

    if (livingPlayers.length === 0) {
      return undefined;
    }

    const distanceTo = (enemy) => Math.abs(enemy.position - this.position);
    const attackReach = this.speed + this.weapon.range;
    const weakest = livingPlayers.reduce((enemy, player) => (
      player.life < enemy.life ? player : enemy
    ));

    if (distanceTo(weakest) <= attackReach) {
      return weakest;
    }

    // Если до самого слабого не дойти за этот ход, но есть цель в досягаемости - атакуем её
    const nearest = livingPlayers.reduce((enemy, player) => (
      distanceTo(player) < distanceTo(enemy) ? player : enemy
    ));

    return distanceTo(nearest) <= attackReach ? nearest : weakest;
  }

  moveToEnemy(enemy) {
    if (enemy.position > this.position) {
      this.moveRight(enemy.position - this.position);
    } else if (enemy.position < this.position) {
      this.moveLeft(this.position - enemy.position);
    }
  }

  turn(players, logger) {
    if (this.isDead()) {
      return;
    }

    const enemy = this.chooseEnemy(players);

    if (!enemy) {
      return;
    }

    const previousPosition = this.position;
    this.moveToEnemy(enemy);
    if (this.position !== previousPosition) {
      logger?.(`${this.name} перемещается с позиции ${previousPosition} на ${this.position}.`);
    }

    this.tryAttack(enemy, logger);
  }
}
