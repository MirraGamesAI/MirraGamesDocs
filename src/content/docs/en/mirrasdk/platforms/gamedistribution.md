---
title: GameDistribution
description: How MirraSDK shows the GameDistribution preroll and other ads in a WebGL game.
sidebar:
  order: 3
---

MirraSDK runs a game on GameDistribution with `MirraWebConfiguration` and the GameDistribution SDK. Game code never calls that SDK.

### Settings

Open `MirraSDK5 > Open Toolkit`, select `MirraWebConfiguration`, and turn on `Use custom settings` in the `GameDistribution` group.

| Field | What it does |
| --- | --- |
| `Game Id` | The id of your game on GameDistribution. |
| `Interstitial Interval (s)` | The shortest time between two interstitials, in seconds. `0` means no limit. |

### Preroll

GameDistribution expects the first ad, the preroll, when the player presses Play. Show it as an interstitial from the `On Click ()` event of your Play button. `StartGame` stands for your own method that starts the game:

```csharp
public void OnPlayButton() {
    MirraSDK.Ads.InvokeInterstitial(onClose: (isSuccess) => {
        // Start the game whether the ad was shown or not.
        StartGame();
    });
}
```

1. MirraSDK loads the GameDistribution SDK at startup.
2. Once the SDK reports `SDK_READY`, MirraSDK preloads an interstitial. The preroll then starts without a load wait.
3. An ad call made before `SDK_READY` waits for it up to 5 seconds.
4. If the SDK fails or stays silent, the call closes with `false`. A later `SDK_READY` turns ads on again.

### Pause during ads

The game pauses when GameDistribution sends `SDK_GAME_PAUSE` and resumes on `SDK_GAME_START`. Every ad close also resumes it.

### Ads

1. One ad runs at a time. A second call while one is pending closes with `false` at once, and the first call keeps its callbacks.
2. A rewarded ad succeeds only after GameDistribution reports `SDK_REWARDED_WATCH_COMPLETE`.
3. Banners are not available.
4. An interstitial called sooner than `Interstitial Interval (s)` after the last one closes with `false` at once. The limit never applies to the preroll, the first ad.

### Important

1. Do not add the GameDistribution SDK to the page yourself: MirraSDK loads it. If the page loads it too, the browser console shows `sdk was loaded by the page, its events may not reach mirraSDK`.
2. Start the game in `onClose` in every case, so a failed ad never blocks the Play button.
