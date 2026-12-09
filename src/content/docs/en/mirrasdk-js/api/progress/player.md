---
title: Player
description: Read the player name and id, and ask the player to log in with sdk.player.
sidebar:
  order: 1
---

Read the player name and id, and ask the player to log in through `sdk.player`. Install mirraSDK.js and create the SDK first. Run this code after `sdk = await MirraSDK.createInstance();` inside `startGame`.

### Quick example

```js
console.log('Name:', sdk.player.displayName);
console.log('Id:', sdk.player.uniqueId);
console.log('Logged in:', sdk.player.isLoggedIn);

function onLoginClick() {
  sdk.player.invokeLogin(
    () => console.log('Logged in as', sdk.player.displayName),
    (error) => console.log('Login failed:', error)
  );
}
```

### Members

| Member | Type | What it does |
| --- | --- | --- |
| `displayName` | `string` | Name to show in the game. |
| `firstName` | `string` | First name, where the portal gives one. |
| `lastName` | `string` | Last name, where the portal gives one. |
| `username` | `string` | Account name on the portal. |
| `uniqueId` | `string` | Player id on the portal. |
| `isLoggedIn` | `boolean` | `true` when the player is logged in on the portal. |
| `invokeLogin(onSuccess, onError)` | `void` | Opens the portal login. Calls `onSuccess`, or `onError` with the error. |
| `onLoginSuccess` | `Callback` | Runs when a login succeeds. |
| `onLoginError` | `Callback` | Runs when a login fails, with the error. |

### Platform notes

1. Yandex Games and CrazyGames open their own login window.
2. When the player is already logged in, `invokeLogin` calls `onSuccess` at once.
3. On the fallback platform, such as a local host, all player fields are empty strings. `invokeLogin` calls `onError` with a `login not available` error, and `isLoggedIn` stays `false`.
4. Lagged, OK and VK have no login window. There `invokeLogin` calls `onError` when the player is not logged in yet.
5. On CrazyGames, `uniqueId` holds the user token only with the `crazyGames.getUserToken` setting.

### Important

1. Player data loads during `createInstance`. After a login, the SDK loads it again.
2. Fields stay empty strings on portals that do not report them. Show a default name, such as `Player`, when `displayName` is empty.
3. `invokeLogin` keeps the callback that did not run. After a failed or cancelled login, the old `onSuccess` also runs on the next successful login. Make both callbacks safe to run more than once.
