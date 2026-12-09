---
title: Initialization
description: Create the mirraSDK.js instance once at startup and learn what it does for you automatically.
sidebar:
  order: 2
---

Create the SDK once when the page loads, then use the same instance everywhere. Install mirraSDK.js first.

### 1. Create the instance

Call `MirraSDK.createInstance(settings)` once and wait for it. It returns the SDK instance.

```js
let sdk;

async function startGame() {
  sdk = await MirraSDK.createInstance({
    yandexGames: { interstitialInterval: 60 }
  });
  console.log('Platform:', sdk.platform.current);
  console.log('Language:', sdk.language.current);
}

startGame();
```

Put the code from the next steps inside `startGame`, after the `createInstance` call. Before that call finishes, `sdk` is `undefined`.

The settings object is optional: `MirraSDK.createInstance()` uses the defaults. Pass only the fields you change.

The SDK deep-merges your object with the defaults. Nested objects merge field by field. Every other value replaces the default.

The instance gives you these modules. Pause is the exception: it is `MirraSDK.pause`, not `sdk.pause`.

| Module | Use it for |
| --- | --- |
| `sdk.ads` | Banners, interstitial and rewarded ads |
| `sdk.payments` | Products and purchases |
| `sdk.player` | Player name, id and login |
| `sdk.data` | Saves |
| `sdk.achievements` | Achievements and leaderboards |
| `MirraSDK.pause` | Pause state for ads and hidden pages |
| `sdk.game` | Portal mute setting, CrazyGames only |
| `sdk.platform` | Current platform, sharing and rating |
| `sdk.device` | Mobile check, operating system, links |
| `sdk.language` | Player language |
| `sdk.analytics` | Loading and gameplay events |
| `sdk.flags` | Remote flags |

Check: the console shows `mirraSDK.js platform` with a platform name, then `Platform:` with the same name.

### 2. Expect the fallback on unknown sites

The SDK always creates the fallback providers first. They are simple stand-ins that work on any site. Then the SDK creates the providers of the detected platform.

Each module comes from the platform when the platform has it. Otherwise it comes from the fallback. On a local host or an unknown site, every module is a fallback:

| Module | Fallback behavior |
| --- | --- |
| Ads | `onClose(false)` runs at once, `onOpen` never runs, banners do nothing. |
| Payments | No products. `purchase` calls `onError`. |
| Player | Empty name and id, no login. |
| Data | Saves go to `localStorage`. |
| Achievements | Calls do nothing. `getScore` returns `0`. |
| Platform | `appId` is empty. Sharing and rating do nothing. |
| Device | `isMobile` from a touch screen check, `systemType` from the browser user agent. |
| Language | The browser language. |
| Analytics | Calls only log to the console. |
| Flags | No flags. `get` returns your default value. |

The fallback also takes over when a portal SDK fails to load. The game still starts.

Check: on a local web server, the console shows `Platform: Localhost`.

### 3. Let the SDK pause the game

`MirraSDK.pause.isPaused` is `true` while at least one pause source is active. The SDK registers these sources itself:

1. An interstitial or rewarded ad is open.
2. The page is hidden: another tab, a minimized window. Not on YouTube Playables: YouTube reports its own pause there.
3. GameDistribution asks for a pause during its ads.

Stop the game loop and mute sound while the game is paused:

```js
MirraSDK.pause.onPauseChange.add((isPaused) => {
  if (isPaused) {
    console.log('Stop the game loop and mute sound');
  } else {
    console.log('Resume the game loop and sound');
  }
});
```

Check: switch to another browser tab and back. The console shows both messages.

### 4. Let the autosave finish

`sdk.data.set` asks for a save. The autosave checks for it every 100 ms and waits 3 seconds after each write.

When the page is hidden or the browser fires `pagehide`, the SDK writes a pending save at once. You can also write it yourself with `flush`:

```js
sdk.data.set('coins', 120);

async function onExitClick() {
  await sdk.data.flush();
  console.log('Saved');
}
```

Check: type `sdk.data.set('gems', 5)` in the browser console and reload the page at once. After the reload, `sdk.data.get('gems', 0)` in the console returns `5`.

### 5. Listen to SDK events

Events such as `sdk.ads.onRewardedClose` and `MirraSDK.pause.onPauseChange` are `Callback` objects. A listener is any function, called a `Delegate`. The SDK passes event values to it as arguments.

| Member | Type | What it does |
| --- | --- | --- |
| `add(delegate, isDisposable)` | `void` | Adds a listener. With `isDisposable` set to `true`, it runs once and is removed. |
| `remove(delegate)` | `void` | Removes the first listener that is the same function. |

```js
function onRewardedClose(isSuccess) {
  console.log('Rewarded closed, success:', isSuccess);
}

sdk.ads.onRewardedClose.add(onRewardedClose);
sdk.ads.onRewardedClose.remove(onRewardedClose);
```

Check: type `sdk.ads.invokeRewarded(() => {}, () => {})` in the browser console. The line `Rewarded closed, success:` does not appear.

### Important

1. Call `createInstance` once. A second call replaces `MirraSDK.pause` and drops its listeners.
2. `MirraSDK.pause` is `undefined` until you call `createInstance`.
3. Never call `clear` or `invoke` on SDK events. They also hold the SDK's own listeners.
4. A misspelled settings field is not reported. Copy field names from the Settings page.
5. `invokeInterstitial` and `invokeRewarded` remove every listener added with `isDisposable` set to `true` from the ad open and close events. Add your own ad listeners without `isDisposable`.
