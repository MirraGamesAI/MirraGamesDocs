---
title: Платформа
description: Узнавайте текущую платформу и id приложения и предлагайте игроку сделать репост или оценить игру через sdk.platform.
sidebar:
  order: 1
---

Узнавайте текущую платформу и id приложения и предлагайте игроку сделать репост или оценить игру через `sdk.platform`. Сначала установите mirraSDK.js и создайте SDK. Запускайте этот код после `sdk = await MirraSDK.createInstance();` внутри `startGame`.

### Быстрый пример

```js
console.log('Platform:', sdk.platform.current);
console.log('App id:', sdk.platform.appId);

if (sdk.platform.current === 'YandexGames') {
  console.log('Show the Yandex Games logo');
}

function onShareClick() {
  sdk.platform.shareGame('Try to beat my score!');
}

function onRateClick() {
  sdk.platform.rateGame();
}
```

### Методы и свойства

| Имя | Тип | Что делает |
| --- | --- | --- |
| `current` | `PlatformType` | Имя платформы, на которой запущена игра, например `'YandexGames'`. |
| `appId` | `string` | Id игры на площадке, `''`, если у площадки его нет. |
| `shareGame(messageText)` | `Promise<void>` | Открывает окно репоста площадки с вашим текстом. |
| `rateGame()` | `Promise<void>` | Просит игрока оценить или порекомендовать игру. |

### Особенности платформ

1. `shareGame` работает на VK.
2. `rateGame` работает на VK и Яндекс Играх. Яндекс Игры открывают окно отзыва, только если игрок может оставить отзыв.
3. `appId` берется из Яндекс Игр, а на VK - из настройки `vk.appId`.
4. На остальных платформах `shareGame` и `rateGame` ничего не делают.

### Важно

1. `current` - это строка. Сравнивайте ее с точным значением, например `'CrazyGames'`.
2. На странице платформ перечислены все значения `PlatformType` и то, как они определяются.
