---
title: Analytics
description: Report the end of loading and the start and stop of gameplay with sdk.analytics.
sidebar:
  order: 1
---

Tell the portal when loading ends and when gameplay starts and stops, through `sdk.analytics`. Install mirraSDK.js and create the SDK first. Run this code after `sdk = await MirraSDK.createInstance();` inside `startGame`.

### Quick example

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

### Members

| Member | Type | What it does |
| --- | --- | --- |
| `gameIsReady()` | `void` | Tells the portal that loading is complete. Only the first call counts. |
| `gameplayStart(level)` | `void` | Tells the portal that gameplay started. `level` is optional. |
| `gameplayRestart(level)` | `void` | Tells the portal that the player restarted. `level` is optional. |
| `gameplayStop(level)` | `void` | Tells the portal that gameplay stopped. `level` is optional. |
| `isGameplayStarted` | `boolean` | `true` from `gameplayStart` or `gameplayRestart` until `gameplayStop`, except during ads. |

### Platform notes

| Member | Sent to the portal on |
| --- | --- |
| `gameIsReady` | Yandex Games, CrazyGames, Poki, CoolMath, YouTube Playables |
| `gameplayStart` | Yandex Games, CrazyGames, Poki, CoolMath, GamePix |
| `gameplayRestart` | CoolMath, GamePix |
| `gameplayStop` | Yandex Games, CrazyGames, Poki, CoolMath |

Without a portal restart event, `gameplayRestart` acts as `gameplayStart` when gameplay is stopped. During an ad, a restart waits until the ad ends. Everywhere else, the calls only log to the console. On YouTube Playables, `gameIsReady` sends `firstFrameReady` and then `gameReady`. It skips `firstFrameReady` when `window.mirraYouTubeFirstFrameSent` is `true`.

### Important

1. Call `gameIsReady` once, when the player can start. Later calls are ignored.
2. Do not stop gameplay around ads yourself. The SDK stops it when an ad opens and starts it again after the ad.
