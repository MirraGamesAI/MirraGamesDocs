---
title: Ads
description: Show banners, interstitial and rewarded ads with sdk.ads.
sidebar:
  order: 1
---

Show banners, interstitial ads and rewarded ads through `sdk.ads`. Install mirraSDK.js and create the SDK first. Run this code after `sdk = await MirraSDK.createInstance();` inside `startGame`.

### Quick example

```js
let coins = 100;

function onLevelComplete() {
  sdk.ads.invokeInterstitial(
    () => console.log('Interstitial opened'),
    (isSuccess) => {
      console.log('Interstitial closed, shown:', isSuccess);
      console.log('Start the next level');
    }
  );
}

function onDoubleCoinsClick() {
  sdk.ads.invokeRewarded(
    () => console.log('Rewarded opened'),
    (isSuccess) => {
      if (isSuccess) {
        coins = coins * 2;
      }
      console.log('Coins:', coins);
    }
  );
}

if (sdk.ads.isBannerAvailable) {
  sdk.ads.invokeBanner();
}
```

### Members

| Member | Type | What it does |
| --- | --- | --- |
| `invokeInterstitial(onOpen, onClose)` | `void` | Shows an interstitial. `onClose` receives `true` when the ad was shown. |
| `invokeRewarded(onOpen, onClose)` | `void` | Shows a rewarded ad. `onClose` receives `true` when the player earned the reward. |
| `invokeBanner()` | `Promise<void>` | Shows the banner. |
| `refreshBanner()` | `Promise<void>` | Not supported in this version: it loads no new banner. On most platforms it runs `onBannerError`. |
| `disableBanner()` | `Promise<void>` | Hides the banner. |
| `isInterstitialAvailable` | `boolean` | `true` when the platform has interstitials. |
| `isInterstitialReady` | `boolean` | `true` when an interstitial can be shown now. |
| `isInterstitialVisible` | `boolean` | `true` while an interstitial is on screen. |
| `isRewardedAvailable` | `boolean` | `true` when the platform has rewarded ads. |
| `isRewardedReady` | `boolean` | `true` when a rewarded ad can be shown now. |
| `isRewardedVisible` | `boolean` | `true` while a rewarded ad is on screen. |
| `isBannerAvailable` | `boolean` | `true` only on Yandex Games. VK and OK show banners but keep it `false`. |
| `isBannerReady` | `boolean` | `true` when a banner can be shown now. |
| `isBannerVisible` | `boolean` | `true` while a banner is on screen. |
| `lastInterstitialSuccess` | `Date` | Time of the last shown interstitial, `undefined` before the first one. |
| `lastRewardedSuccess` | `Date` | Time of the last earned reward, `undefined` before the first one. |
| `onInterstitialOpen` | `Callback` | Runs when an interstitial opens. |
| `onInterstitialClose` | `Callback` | Runs when an interstitial closes, with `isSuccess`. |
| `onInterstitialError` | `Callback` | Runs when an interstitial fails, with the error. |
| `onRewardedOpen` | `Callback` | Runs when a rewarded ad opens. |
| `onRewardedClose` | `Callback` | Runs when a rewarded ad closes, with `isSuccess`. |
| `onRewardedError` | `Callback` | Runs when a rewarded ad fails, with the error. |
| `onBannerOpen` | `Callback` | Runs when a banner appears. |
| `onBannerClose` | `Callback` | Runs when a banner hides. |
| `onBannerError` | `Callback` | Runs when a banner call fails, with the error. |

`onOpen` and `onClose` are plain functions. A `Callback` takes listeners with `add(delegate)` and `remove(delegate)`.

### Platform notes

1. On the fallback platform, such as a local host, `onClose(false)` runs at once and `onOpen` never runs. Banner calls do nothing.
2. The `interstitialInterval` setting of each portal limits how often interstitials show. A skipped request calls `onClose(false)`.
3. Banners work on Yandex Games, VK and OK. On VK and OK, call `invokeBanner()` without the `isBannerAvailable` check.
4. `onBannerOpen` and `onBannerClose` run only on VK and OK. On Yandex Games, read `isBannerVisible`.
5. On OK, `onClose` does not run when there is no ad or the player skips it. After a skipped rewarded ad on OK, the game stays paused and later ads are refused. On PlayDeck, a rewarded `onClose` never runs in this version. On Y8 and LumixGames, `onClose` may not run when AdSense has no ad to show. On these portals, do not wait for `onClose` without a timeout.
6. On Y8 and LumixGames, a rewarded `onClose` can receive `true` with no ad shown. This happens before the ad script loads or when it is blocked. It also happens when AdSense skips the ad. On CrazyGames during Basic Launch, a rewarded `onClose` receives `true` without an ad.

### Important

1. Give the reward only when `onClose` receives `true`.
2. Continue the game in `onClose`. It also runs with `false` when the ad is skipped or fails to start. Platform notes list the exceptions.
3. Only one ad shows at a time. A call while an ad is on screen calls `onClose(false)` at once.
4. The SDK pauses the game while an interstitial or rewarded ad is open. Listen to `MirraSDK.pause.onPauseChange`.
