---
title: Достижения и лидерборды
description: Открывайте достижения, отправляйте очки и читайте лидерборды через sdk.achievements.
sidebar:
  order: 3
---

Открывайте достижения, отправляйте очки и читайте лидерборды через `sdk.achievements`. Сначала установите mirraSDK.js и создайте SDK. Запускайте этот код после `sdk = await MirraSDK.createInstance();` внутри `startGame`.

### Быстрый пример

```js
async function onLevelWin() {
  sdk.achievements.unlock('first_win');
  await sdk.achievements.setScore('main', 1200);

  const bestScore = await sdk.achievements.getScore('main');
  console.log('Best score:', bestScore);

  const leaderboard = await sdk.achievements.getLeaderboard('main');
  for (const entry of leaderboard.players) {
    console.log(entry.position, entry.displayName, entry.score);
  }

  sdk.achievements.happyTime();
}
```

### Методы и свойства

| Имя | Тип | Что делает |
| --- | --- | --- |
| `unlock(achievementId)` | `void` | Открывает достижение на площадке. |
| `setScore(boardId, score)` | `Promise<void>` | Отправляет очки игрока в лидерборд. |
| `getScore(boardId)` | `Promise<number>` | Возвращает очки игрока в лидерборде или `0`, если они недоступны. |
| `getLeaderboard(boardId)` | `Promise<Leaderboard>` | Возвращает записи лидерборда. Если они недоступны, список пустой. |
| `happyTime()` | `void` | Сообщает площадке о радостном моменте игрока, например о победе в уровне. |
| `Leaderboard.players` | `PlayerScore[]` | Записи лидерборда. |
| `PlayerScore.displayName` | `string` | Имя игрока в записи. |
| `PlayerScore.position` | `number` | Место в лидерборде. |
| `PlayerScore.score` | `number` | Очки в записи. |
| `PlayerScore.profilePictureUrl` | `string` | Адрес аватара в записи. |

### Особенности платформ

| Имя | Где работает |
| --- | --- |
| `unlock` | Lagged, VK. На VK `achievementId` - это номер активности VK. |
| `setScore` | Яндекс Игры, VK, Lagged, GamePix, YouTube Playables. VK показывает свое окно лидерборда. YouTube Playables округляет очки. |
| `getScore` | Яндекс Игры |
| `getLeaderboard` | Яндекс Игры |
| `happyTime` | CrazyGames, GamePix |

На остальных платформах эти вызовы ничего не делают.

### Важно

1. Ошибки перехватываются и пишутся в консоль. Тогда `getScore` возвращает `0`, а `getLeaderboard` - пустой список.
2. Проверяйте `leaderboard.players.length`, прежде чем показывать лидерборд.
3. Используйте `await` только внутри async-функции.
