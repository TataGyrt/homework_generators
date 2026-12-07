import Character from './Character';
import Team from './Team';

const team = new Team();

team.add(new Character('Лучник', 'Bowman', 50, 1, 40, 10));
team.add(new Character('Мечник', 'Swordsman', 60, 1, 30, 20));
team.add(new Character('Маг', 'Magician', 40, 1, 50, 5));

for (const character of team) {
  console.log(character);
}
