---
title: Device
description: Check for a mobile device, read the operating system and open links with sdk.device.
sidebar:
  order: 2
---

Check for a mobile device, read the operating system and open links through `sdk.device`. Install mirraSDK.js and create the SDK first. Run this code after `sdk = await MirraSDK.createInstance();` inside `startGame`.

### Quick example

```js
console.log('Mobile:', sdk.device.isMobile);
console.log('System:', sdk.device.systemType);

if (sdk.device.isMobile) {
  console.log('Show touch controls');
}

function onMoreGamesClick() {
  sdk.device.openUrl('https://example.com');
}
```

### Members

| Member | Type | What it does |
| --- | --- | --- |
| `isMobile` | `boolean` | `true` on a phone or tablet. |
| `systemType` | `SystemType` | Operating system: `'Android'`, `'iOS'`, `'Windows'`, `'Mac'`, `'Linux'` or `'Unknown'`. |
| `openUrl(url)` | `void` | Opens the address in a new browser tab. |

### Platform notes

1. On CrazyGames, `isMobile` comes from the CrazyGames device type. A tablet counts as mobile.
2. Everywhere else, `isMobile` is `true` when the main pointer is a touch screen.
3. `systemType` comes from the browser user agent. A touch device that reports a Mac, such as an iPad, counts as `'iOS'`.

### Important

1. `isMobile` and `systemType` are set during `createInstance` and do not change later.
2. Call `openUrl` from a click or tap handler. Browsers may block a new tab opened without one.
