---
title: Game
description: Follow the portal mute setting with sdk.game.
sidebar:
  order: 2
---

Follow the mute setting of the portal through `sdk.game`. Install mirraSDK.js and create the SDK first. Run this code after `sdk = await MirraSDK.createInstance();` inside `startGame`.

### Quick example

```js
function applyMute(isMuted) {
  console.log(isMuted ? 'Mute all sound' : 'Unmute sound');
}

if (sdk.game) {
  applyMute(sdk.game.isMuted);
  sdk.game.subscribeToMuteChange(applyMute);
}
```

### Members

| Member | Type | What it does |
| --- | --- | --- |
| `isMuted` | `boolean` | `true` when the portal asks the game to mute sound. Read-only. |
| `subscribeToMuteChange(callback)` | `void` | Calls `callback` with the new `isMuted` value on each change. |
| `unsubscribeFromMuteChange(callback)` | `void` | Stops calling a function added with `subscribeToMuteChange`. |

### Platform notes

1. Only CrazyGames provides `sdk.game`. It follows the CrazyGames `muteAudio` setting.
2. On every other platform, `sdk.game` is `undefined`.

### Important

1. Always check `if (sdk.game)` before you use it.
2. `subscribeToMuteChange` takes a plain function, not a `Callback`. It does not call the function at once: read `isMuted` yourself first.
