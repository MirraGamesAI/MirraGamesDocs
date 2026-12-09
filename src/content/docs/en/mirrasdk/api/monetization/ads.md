---
title: Ads
description: Show banner, interstitial and rewarded ads through one API on every platform.
sidebar:
  order: 1
---

Show banner, interstitial and rewarded ads with `MirraSDK.Ads`.

### Quick example

```csharp
using MirraGames.SDK;
using UnityEngine;

public class AdsExample : MonoBehaviour {

    // Call from a "Watch ad" button
    public void ShowRewardedAd() {
        MirraSDK.Ads.InvokeRewarded(
            onOpen: () => Debug.Log("Rewarded ad opened"),
            onClose: (isSuccess) => {
                // Give the reward only when isSuccess is true
                if (isSuccess) {
                    Debug.Log("Reward given");
                }
            },
            rewardTag: "extra_lives"
        );
    }

    // Call between levels
    public void ShowInterstitialAd() {
        MirraSDK.Ads.InvokeInterstitial(
            onClose: (isSuccess) => Debug.Log($"Interstitial closed, shown: {isSuccess}")
        );
    }

}
```

### Members

| Member | Type | What it does |
| --- | --- | --- |
| `IsBannerAvailable` | `bool` | `true` when MirraSDK marks banners as supported on the platform. |
| `IsBannerReady` | `bool` | `true` when a banner is ready to show. |
| `IsBannerVisible` | `bool` | `true` while a banner is on screen. |
| `InvokeBanner()` | `void` | Shows the banner. |
| `RefreshBanner()` | `void` | Not supported in this version: it loads no new banner. |
| `DisableBanner()` | `void` | Hides the banner. |
| `IsInterstitialAvailable` | `bool` | `true` when the platform supports interstitial ads. |
| `IsInterstitialReady` | `bool` | `true` when an interstitial ad is ready to show. |
| `IsInterstitialVisible` | `bool` | `true` while an interstitial ad is on screen. |
| `InvokeInterstitial(onOpen, onClose)` | `void` | Shows an interstitial ad; `onClose` gets `true` when the ad was shown. |
| `InvokeInterstitial(parameters)` | `void` | Shows an interstitial ad with `InterstitialParameters`: `OnOpen`, `OnClose`, `PlacementId` and `AdsIntervalSeconds`. |
| `GetLastInterstitialSuccess()` | `DateTime?` | Local time of the last shown interstitial in this session, or `null`. |
| `IsRewardedAvailable` | `bool` | `true` when the platform supports rewarded ads. |
| `IsRewardedReady` | `bool` | `true` when a rewarded ad is ready to show. |
| `IsRewardedVisible` | `bool` | `true` while a rewarded ad is on screen. |
| `InvokeRewarded(onOpen, onClose, rewardTag)` | `void` | Shows a rewarded ad; `onClose` gets `true` when the player earned the reward. |
| `InvokeRewarded(parameters)` | `void` | Shows a rewarded ad with `RewardedParameters`: `OnOpen`, `OnClose` and `PlacementId` (the reward tag). |
| `GetLastRewardedSuccess(rewardTag)` | `DateTime?` | Local time of the last reward in this session (only for `rewardTag`, if you pass it), or `null`. |

### Platform notes

- `MirraWebConfiguration`: `IsBannerAvailable` is `true` only on Yandex Games. VK and OK show banners but keep it `false`, so call `InvokeBanner()` there without the check.
- GameDistribution requires a preroll: one interstitial ad before the player starts playing.
- GameDistribution: show the preroll once, when the player clicks the button that starts the game, such as Play. Never show it on load.
- GameDistribution: disable that button after the first click. A second ad request while one is pending closes at once with `false`.
- GameDistribution: start the game in `onClose` of the preroll, whatever `isSuccess` is.
- GameDistribution: MirraSDK waits up to 5 seconds for the GameDistribution SDK. If it is not ready, the ad is skipped and `onClose` gets `false`.
- Editor: a test ad window opens. In an interstitial, `Close` passes `true` to `onClose`.
- Editor: in a rewarded ad, `Success` passes `true` to `onClose` and `Close` passes `false`.

### Important

1. Give the reward only when `onClose` gets `true`. `false` means the ad failed or the player closed it early.
2. When an ad type is not available, or an ad is already on screen, `onClose` gets `false` at once.
3. `AdsIntervalSeconds` skips the interstitial if an interstitial or rewarded ad succeeded less than that many seconds ago. Then `onClose` gets `false`.
4. `GetLastInterstitialSuccess` and `GetLastRewardedSuccess` return `null` again after the game restarts.
5. While an interstitial or rewarded ad is open, MirraSDK pauses the game time and audio.
