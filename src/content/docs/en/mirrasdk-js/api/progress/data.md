---
title: Data
description: Save and load game progress with sdk.data and its autosave.
sidebar:
  order: 2
---

Save and load game progress through `sdk.data`. Install mirraSDK.js and create the SDK first. Run this code after `sdk = await MirraSDK.createInstance();` inside `startGame`.

### Quick example

```js
const level = sdk.data.get('level', 1);
const coins = sdk.data.get('coins', 0);
console.log('Level:', level, 'Coins:', coins);

sdk.data.set('coins', coins + 10, false);
sdk.data.set('level', level + 1);

if (sdk.data.hasKey('tutorialDone')) {
  console.log('Skip the tutorial');
}

sdk.data.deleteKey('oldKey');
```

### Members

| Member | Type | What it does |
| --- | --- | --- |
| `get(key, defaultValue)` | `any` | Returns the saved value, or `defaultValue` when the key is missing. |
| `set(key, value, important)` | `void` | Stores the value. With `important` set to `true`, the default, it also asks for a save. |
| `hasKey(key)` | `boolean` | `true` when the key has a value. |
| `deleteKey(key, important)` | `void` | Removes the key. With `important` set to `true`, the default, it also asks for a save. |
| `deleteAll()` | `void` | Removes every key and asks for a save. |
| `save()` | `void` | Asks the autosave to write all data. |
| `flush()` | `Promise<void>` | Writes a pending save at once. |
| `readServerJson()` | `Promise<string>` | Reads the raw saved JSON from the platform storage. |
| `writeServerJson(json)` | `Promise<void>` | Writes raw JSON straight to the platform storage, bypassing the autosave. |

### Platform notes

1. Saves use the portal storage on CrazyGames, GamePix, Yandex Games, VK and YouTube Playables.
2. With `MirraHub` in `vk.extraArgs` or `ok.extraArgs`, VK and OK save to the MirraHub cloud.
3. On PlayDeck in this version, saved data does not load and the autosave does not run. `get` always starts with empty data. A save is written only when the page is hidden or closed, or on `flush`.
4. Everywhere else, saves go to `localStorage` under the key `json-data`.

### Important

1. Saved data loads during `createInstance`. `get` and `hasKey` read memory and return at once.
2. A value with `important` set to `false` stays in memory. It is written with the next save.
3. The autosave checks every 100 ms and waits 3 seconds after each write. The SDK also writes a pending save when the page is hidden or closed.
4. Store values that survive `JSON.stringify`: numbers, strings, booleans, arrays and plain objects.
5. The key `dataFormat` is reserved: the SDK writes it into every save.
6. `writeServerJson` does not change the data in memory. A later save can overwrite what it wrote.
