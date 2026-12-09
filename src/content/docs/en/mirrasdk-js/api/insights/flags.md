---
title: Flags
description: Read remote flags from the portal with sdk.flags.
sidebar:
  order: 2
---

Read remote flags that you set on the portal, such as in the Yandex Games Console, through `sdk.flags`. Install mirraSDK.js and create the SDK first. Run this code after `sdk = await MirraSDK.createInstance();` inside `startGame`.

### Quick example

```js
const difficulty = sdk.flags.get('difficulty', 'normal');
console.log('Difficulty:', difficulty);

if (sdk.flags.hasKey('newShop')) {
  console.log('New shop flag:', sdk.flags.get('newShop', 'off'));
}
```

### Members

| Member | Type | What it does |
| --- | --- | --- |
| `get(key, defaultValue)` | `any` | Returns the flag value, or `defaultValue` when the flag is missing. |
| `hasKey(key)` | `boolean` | `true` when the flag exists. |
| `readServerJson()` | `Promise<string>` | Reads the flags from the portal again as JSON text. It does not change `get` results. |

### Platform notes

1. Only Yandex Games provides flags. Their values are strings.
2. On every other platform there are no flags, and `get` returns `defaultValue`.

### Important

1. Flags load once during `createInstance`.
2. Always pass a default value that keeps the game working without flags.
