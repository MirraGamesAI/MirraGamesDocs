---
title: Пауза
description: Ставьте игру на паузу во время рекламы, на скрытой странице и по своим причинам через MirraSDK.pause.
sidebar:
  order: 1
---

Узнавайте, когда останавливать игру, и добавляйте свои причины паузы через `MirraSDK.pause`. Сначала установите mirraSDK.js и создайте SDK. Запускайте этот код после `sdk = await MirraSDK.createInstance();` внутри `startGame`.

### Быстрый пример

```js
MirraSDK.pause.onPauseChange.add((isPaused) => {
  console.log(isPaused ? 'Stop the game loop and mute sound' : 'Resume the game');
});

MirraSDK.pause.onAdsPauseChange.add((isAdsPaused) => {
  console.log('Ad pause:', isAdsPaused);
});

function onMenuOpen() {
  MirraSDK.pause.register('menu', true);
  console.log('Paused:', MirraSDK.pause.isPaused);
}

function onMenuClose() {
  MirraSDK.pause.register('menu', false);
  console.log('Paused:', MirraSDK.pause.isPaused);
}
```

### Методы и свойства

| Имя | Тип | Что делает |
| --- | --- | --- |
| `isPaused` | `boolean` | `true`, пока активен хотя бы один источник паузы. |
| `register(source, value)` | `void` | Включает источник паузы с этим именем (`true`) или выключает его (`false`). |
| `onPauseChange` | `Callback` | Срабатывает, когда меняется `isPaused`, и передает новое значение. |
| `onAdsPauseChange` | `Callback` | Срабатывает, когда начинается или заканчивается пауза из-за рекламы, и передает `true` или `false`. |
| `ignoreWindowFocus` | `boolean` | `true` на CrazyGames. В этой версии ни на что не влияет: фокус окна никогда не ставит игру на паузу. |

### Особенности платформ

Эти источники SDK регистрирует сам:

| Источник | Активен, пока |
| --- | --- |
| `interstitial` | Открыта межстраничная реклама. |
| `rewarded` | Открыта реклама за вознаграждение. |
| `document.visibility` | Страница скрыта. На YouTube Playables не используется. |
| `youtube.system` | YouTube Playables ставит игру на паузу. |
| `gamedistribution.ad` | GameDistribution просит паузу во время своей рекламы. |

### Важно

1. Используйте `MirraSDK.pause`, а не `sdk.pause`. Он принадлежит классу `MirraSDK` и появляется после `createInstance`.
2. Каждому включенному вами источнику нужен свой `register(source, false)`. Игра стоит на паузе, пока не выключены все источники.
3. Источники, в имени которых есть `interstitial` или `rewarded`, считаются паузой из-за рекламы. Не используйте эти слова в своих именах.
