---
title: Аналитика
description: Сообщайте об окончании загрузки, начале и остановке игрового процесса через sdk.analytics.
sidebar:
  order: 1
---

Сообщайте площадке, когда заканчивается загрузка и когда игровой процесс начинается и останавливается, через `sdk.analytics`. Сначала установите mirraSDK.js и создайте SDK. Запускайте этот код после `sdk = await MirraSDK.createInstance();` внутри `startGame`.

### Быстрый пример

```js
// Loading is complete and the player can start
sdk.analytics.gameIsReady();

// Level 3 starts
sdk.analytics.gameplayStart(3);
console.log('Gameplay started:', sdk.analytics.isGameplayStarted);

// The player restarts level 3
sdk.analytics.gameplayRestart(3);

// Level 3 ends: win, loss or exit to the menu
sdk.analytics.gameplayStop(3);
```

### Методы и свойства

| Имя | Тип | Что делает |
| --- | --- | --- |
| `gameIsReady()` | `void` | Сообщает площадке, что загрузка завершена. Учитывается только первый вызов. |
| `gameplayStart(level)` | `void` | Сообщает площадке, что игровой процесс начался. `level` необязателен. |
| `gameplayRestart(level)` | `void` | Сообщает площадке, что игрок начал заново. `level` необязателен. |
| `gameplayStop(level)` | `void` | Сообщает площадке, что игровой процесс остановился. `level` необязателен. |
| `isGameplayStarted` | `boolean` | `true` от `gameplayStart` или `gameplayRestart` до `gameplayStop`, кроме времени показа рекламы. |

### Особенности платформ

| Имя | Где передается площадке |
| --- | --- |
| `gameIsReady` | Яндекс Игры, CrazyGames, Poki, CoolMath, YouTube Playables |
| `gameplayStart` | Яндекс Игры, CrazyGames, Poki, CoolMath, GamePix |
| `gameplayRestart` | CoolMath, GamePix |
| `gameplayStop` | Яндекс Игры, CrazyGames, Poki, CoolMath |

Если у площадки нет события перезапуска, `gameplayRestart` работает как `gameplayStart`, когда игровой процесс остановлен. Во время рекламы перезапуск ждет ее окончания. На остальных платформах вызовы только пишут в консоль. На YouTube Playables `gameIsReady` отправляет `firstFrameReady`, а затем `gameReady`. SDK пропускает `firstFrameReady`, если `window.mirraYouTubeFirstFrameSent` равен `true`.

### Важно

1. Вызывайте `gameIsReady` один раз, когда игрок может начать. Следующие вызовы игнорируются.
2. Не останавливайте и не запускайте игровой процесс сами из-за рекламы. SDK останавливает его, когда реклама открывается, и запускает снова после нее.
