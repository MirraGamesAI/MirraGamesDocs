---
title: CrazyGames
description: How MirraSDK runs a WebGL game on CrazyGames and what works differently there.
sidebar:
  order: 2
---

MirraSDK runs a game on CrazyGames with `MirraWebConfiguration` and the usual MirraSDK API. Game code never calls the CrazyGames SDK.

### Loading the CrazyGames SDK

CrazyGames requires its SDK to load before any other script of the page.

1. Select DreamsTemplate as the WebGL template.
2. In `Player Settings > Resolution and Presentation`, set the template field `CRAZYGAMES_SDK` to `true`.

The page then loads `crazygames-sdk-v3.js` as its first script, and MirraSDK reuses it. Without the field, MirraSDK adds the script itself at startup.

The template ignores `CRAZYGAMES_SDK` while `YOUTUBE_PLAYABLES` is on.

### When the SDK does not load

MirraSDK waits up to 10 seconds for the CrazyGames SDK to load and start. If it fails or times out, the game starts on fallback modules:

1. Saves go to the browser `localStorage` instead of the CrazyGames data store.
2. Interstitial and rewarded ads are unavailable.
3. No CrazyGames game events are sent.
4. The language is English. `IsMobile` is `true` when the main input is a touch screen.
5. `MirraSDK.Platform.Current` still returns `CrazyGames`.

After a timeout, MirraSDK stays on fallback modules for the whole session, even if the SDK loads later.

### Language and device

`MirraSDK.Language.Current` comes from the locale that CrazyGames reports, never from the browser. Without a locale it is English.

The locales `be`, `kk` and `uz` give `Russian`.

`MirraSDK.Device.IsMobile` comes from the device type that CrazyGames reports. `mobile` and `tablet` count as mobile, `desktop` does not.

### Ads

1. Banners are not available. `MirraSDK.Ads.IsBannerAvailable` is `false`, and banner calls do nothing.
2. If CrazyGames reports an ad blocker, interstitial and rewarded ads stay unavailable for the session.
3. Check `MirraSDK.Ads.IsRewardedAvailable` before you show a rewarded ad button.
4. During Basic Launch, the first release stage on CrazyGames, ads are off. Then `onClose` of interstitial and rewarded ads gets `true`, so the player still gets the reward.
5. `Interstitial Interval (s)` in the `CrazyGames` group sets the shortest time between two interstitials.

### Payments

CrazyGames does not offer payments through MirraSDK. `MirraSDK.Payments.IsPaymentsAvailable` returns `false` there.

Hide purchase buttons while it is `false`, and offer the items in another way.

### Player

1. `MirraSDK.Player.IsLoggedIn` is `true` when the player is signed in to CrazyGames. The name then comes from CrazyGames.
2. Without sign-in, `MirraSDK.Player.DisplayName` is `Player`.
3. `MirraSDK.Player.InvokeLogin` opens the CrazyGames sign-in prompt.
4. With `Get User Token` on in the `CrazyGames` group, `MirraSDK.Player.UniqueId` holds the CrazyGames user token of a signed-in player. Without sign-in it is an empty string.

### Achievements and analytics

1. Achievements and leaderboards are not available. Their calls do nothing, and `GetScore` reports `0`.
2. `MirraSDK.Achievements.HappyTime` sends the CrazyGames `happytime` event.
3. `MirraSDK.Analytics.GameIsReady` sends `loadingStop`.
4. `GameplayStart` sends `gameplayStart`, and `GameplayStop` sends `gameplayStop`.

### Audio and pause

1. MirraSDK follows the CrazyGames mute setting. While it is on, the volume stays `0`.
2. Values set through `MirraSDK.Audio.Volume` are kept and applied when the mute ends. Use it instead of `AudioListener.volume`.
3. A click outside the game frame does not pause the game. Hiding the tab, ads and platform events still pause it.

### Saves

Progress is stored in the CrazyGames data store. If a read fails, MirraSDK tries again after 1 second.

If the second read fails too, saving is off for the session, so an empty save never overwrites progress. The log then shows `data read failed again, saving is disabled for this session`.

### Testing locally

Run the build with `Build And Run`, then add `?mirraPlatform=CrazyGames` to the end of its address in the browser:

```text
http://localhost:8080/?mirraPlatform=CrazyGames
```

MirraSDK then acts as if the game runs on CrazyGames. Your port can differ from `8080`. This works only on local addresses such as `localhost`.
