---
title: Pause
description: Pause the game for ads, hidden pages and your own reasons with MirraSDK.pause.
sidebar:
  order: 1
---

Know when to stop the game, and add your own pause reasons, through `MirraSDK.pause`. Install mirraSDK.js and create the SDK first. Run this code after `sdk = await MirraSDK.createInstance();` inside `startGame`.

### Quick example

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

### Members

| Member | Type | What it does |
| --- | --- | --- |
| `isPaused` | `boolean` | `true` while at least one pause source is active. |
| `register(source, value)` | `void` | Turns the named pause source on with `true` and off with `false`. |
| `onPauseChange` | `Callback` | Runs when `isPaused` changes, with the new value. |
| `onAdsPauseChange` | `Callback` | Runs when the ad pause starts or ends, with `true` or `false`. |
| `ignoreWindowFocus` | `boolean` | `true` on CrazyGames. It has no effect in this version: window focus never pauses the game. |

### Platform notes

The SDK registers these sources itself:

| Source | Active while |
| --- | --- |
| `interstitial` | An interstitial is open. |
| `rewarded` | A rewarded ad is open. |
| `document.visibility` | The page is hidden. Not used on YouTube Playables. |
| `youtube.system` | YouTube Playables pauses the game. |
| `gamedistribution.ad` | GameDistribution asks for a pause during its ads. |

### Important

1. Use `MirraSDK.pause`, not `sdk.pause`. It belongs to the `MirraSDK` class and exists after `createInstance`.
2. Every source you turn on needs its own `register(source, false)`. The game stays paused until all sources are off.
3. Source names that contain `interstitial` or `rewarded` count as ad pauses. Do not use these words in your own names.
