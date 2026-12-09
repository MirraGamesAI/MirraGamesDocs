---
title: Игра
description: Следите за настройкой звука на площадке через sdk.game.
sidebar:
  order: 2
---

Следите за настройкой звука на площадке через `sdk.game`. Сначала установите mirraSDK.js и создайте SDK. Запускайте этот код после `sdk = await MirraSDK.createInstance();` внутри `startGame`.

### Быстрый пример

```js
function applyMute(isMuted) {
  console.log(isMuted ? 'Mute all sound' : 'Unmute sound');
}

if (sdk.game) {
  applyMute(sdk.game.isMuted);
  sdk.game.subscribeToMuteChange(applyMute);
}
```

### Методы и свойства

| Имя | Тип | Что делает |
| --- | --- | --- |
| `isMuted` | `boolean` | `true`, если площадка просит игру выключить звук. Только для чтения. |
| `subscribeToMuteChange(callback)` | `void` | Вызывает `callback` с новым значением `isMuted` при каждом изменении. |
| `unsubscribeFromMuteChange(callback)` | `void` | Перестает вызывать функцию, добавленную через `subscribeToMuteChange`. |

### Особенности платформ

1. `sdk.game` есть только на CrazyGames. Он отслеживает настройку CrazyGames `muteAudio`.
2. На всех остальных платформах `sdk.game` равен `undefined`.

### Важно

1. Всегда проверяйте `if (sdk.game)` перед использованием.
2. `subscribeToMuteChange` принимает обычную функцию, а не `Callback`. Функция не вызывается сразу: сначала прочитайте `isMuted` сами.
