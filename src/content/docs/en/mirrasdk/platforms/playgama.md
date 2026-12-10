---
title: Playgama
description: Publish a WebGL game on Playgama with Playgama Bridge and the Playgama module for MirraSDK.
sidebar:
  order: 7
---

The `Playgama API for MirraSDK5` module runs a game on Playgama and its partner platforms through Playgama Bridge for Unity. Game code stays plain MirraSDK.

### Requirements

1. Unity 2022.3 or Unity 6 (6.0, 6.3 or 6.6), with the `WebGL` build target.
2. MirraSDK 5.2.9 or newer.
3. Playgama Bridge for Unity 2.4.0 or newer.

### 1. Install Playgama Bridge

In Package Manager add Playgama Bridge for Unity by git URL, pinned to a release tag:

```text
https://github.com/playgama/bridge-unity.git#v2.4.0
```

Check: the `Playgama` menu appears in the Unity menu bar.

### 2. Install the module

Add the module by git URL in the same way:

```text
https://github.com/MirraSDK/SDK5-Playgama-API.git#2.0.0
```

Check: Package Manager lists `Playgama API for MirraSDK5` with version `2.0.0`.

### 3. Select the Bridge template

1. Run `Playgama > Install Template Files`.
2. In `Player Settings > Resolution and Presentation` select the `Bridge` WebGL template.
3. Turn on `Decompression Fallback` in `Player Settings > Publishing Settings`.

Check: the `WebGL Template` list shows `Bridge`.

### 4. List the products

1. In `Assets/WebGLTemplates/Bridge/playgama-bridge-config.json`, list every product id under `payments`. Use the same id as the product tag in `MirraSDK.Payments.Purchase`.
2. Set the prices in the Playgama developer dashboard.

Check: every product the game sells is in the file.

### 5. Choose the configuration

1. Switch the build target to `WebGL`. `PlaygamaConfiguration` is listed only for this target.
2. Open `MirraSDK5 > Open Toolkit` and choose `PlaygamaConfiguration` in `Build Configuration`.
3. Open `PlaygamaConfiguration`, and in its `Payments` group turn on `Use custom settings`.
4. In `ConsumableProductTags`, enter the tags that can be bought again, separated by commas. Every other product is permanent.

Check: the bottom line of the Toolkit shows `PlaygamaConfiguration`.

### How it works

Call `RestorePurchases` on every launch and grant each pending product. `GiveProduct` stands for your own method that gives the product:

```csharp
MirraSDK.Payments.RestorePurchases((restoreData) => {
    foreach (string productTag in restoreData.PendingProducts) {
        restoreData.RestoreProduct(productTag, () => GiveProduct(productTag));
    }
});
```

- `RestorePurchases` returns consumables paid for but never granted, and permanent products not granted on this save yet.
- Purchases run one at a time. A consumable is consumed once the save with the granted product is stored.
- Saves use one storage key, `json-data`. Writes wait until the save has been read, and each write carries the newest data.
- A save that cannot be read after retries turns saving off for the session, so it is never overwritten.
- An ad counts as visible from the request until it closes, so a second request meanwhile is refused.
- A rewarded ad succeeds only after the `Rewarded` state.
- The game pauses on the platform pause, on a lost focus and during ads. A focus lost to an ad returns when the ad closes.
- Audio starts muted when the platform has sound off.
- `MirraSDK.Platform.ShareGame` shares the `social.shares` entry named in `ShareConfigId` of the `Platform` group. The default is `default`.
- `GetLeaderboard` and `GetScore` work only where the platform has in-game leaderboards. On `playgama` itself this needs Bridge SaaS leaderboards.

### Important

1. The module compiles only when Playgama Bridge is installed. Install Bridge first.
