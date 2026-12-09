---
title: Platform
description: Read the current platform and app id, and ask the player to share or rate the game with sdk.platform.
sidebar:
  order: 1
---

Read the current platform and app id, and ask the player to share or rate the game through `sdk.platform`. Install mirraSDK.js and create the SDK first. Run this code after `sdk = await MirraSDK.createInstance();` inside `startGame`.

### Quick example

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

### Members

| Member | Type | What it does |
| --- | --- | --- |
| `current` | `PlatformType` | Name of the platform the game runs on, such as `'YandexGames'`. |
| `appId` | `string` | Game id on the portal, `''` where the portal has none. |
| `shareGame(messageText)` | `Promise<void>` | Opens the portal share window with your text. |
| `rateGame()` | `Promise<void>` | Asks the player to rate or recommend the game. |

### Platform notes

1. `shareGame` works on VK.
2. `rateGame` works on VK and Yandex Games. Yandex Games opens the review window only when the player can leave a review.
3. `appId` comes from Yandex Games, or from the `vk.appId` setting on VK.
4. Everywhere else, `shareGame` and `rateGame` do nothing.

### Important

1. `current` is a string. Compare it with the exact value, such as `'CrazyGames'`.
2. The Platforms page lists every `PlatformType` value and how it is detected.
