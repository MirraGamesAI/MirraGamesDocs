---
title: Settings
description: Every field of the settings object for MirraSDK.createInstance, with its type and default.
sidebar:
  order: 3
---

Pass a settings object to `MirraSDK.createInstance(settings)`. Every field is optional: the SDK deep-merges your object with these defaults.

### Example

```js
async function startGame() {
  const sdk = await MirraSDK.createInstance({
    logger: { enableTextMessages: false },
    gameDistribution: { gameId: 'YOUR_GAME_ID', interstitialInterval: 60 },
    vk: { appId: '1234567' }
  });
  console.log('Platform:', sdk.platform.current);
}

startGame();
```

### framework

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| `framework.forcePlatformType` | `string` | `''` | Uses this `PlatformType` name instead of detection, in any letter case. An empty or unknown name, or `Unknown`, keeps detection. |

### logger

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| `logger.enableTextMessages` | `boolean` | `true` | Prints SDK info messages to the console. |
| `logger.enableWarningMessages` | `boolean` | `true` | Prints SDK warnings to the console. |
| `logger.enableExceptionMessages` | `boolean` | `true` | Prints SDK errors to the console. |

### Portal settings

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| `crazyGames.getUserToken` | `boolean` | `false` | Puts the CrazyGames user token into `player.uniqueId`. |
| `gameDistribution.gameId` | `string` | `''` | Your game id from GameDistribution. |
| `gameDistribution.adsDebug` | `boolean` | `false` | Turns on debug mode in the GameDistribution ad player. |
| `gameDistribution.adsAutoplay` | `boolean` | `false` | Autoplay in the GameDistribution ad player. Keep `false`: browsers block video autoplay. |
| `gameDistribution.adsLocale` | `string` | `'en'` | Language of the ad player texts, such as the skip button. |
| `lagged.devId` | `string` | `''` | Your Lagged developer id. |
| `lagged.publisherId` | `string` | `''` | Your Lagged publisher id. |
| `vk.appId` | `string` | `''` | Your VK app id. Used for `platform.appId`, sharing, achievements, saves and payments. |
| `vk.extraArgs` | `string` | `''` | Extra options. With `MirraHub` in the text, saves and payments use the MirraHub cloud. |
| `ok.extraArgs` | `string` | `''` | Extra options. With `MirraHub` in the text, saves and payments use the MirraHub cloud. |
| `lumixGames.isRussianDomain` | `boolean` | `false` | `true`: ads from `lumixGames.yandexAds`. `false`: ads from `lumixGames.adSense`. |

### Interstitial intervals

`interstitialInterval` is the minimum number of seconds between two shown interstitials. A request that comes sooner is skipped, and `onClose` receives `false`. The value `0` turns the limit off.

| Setting | Type | Default | Platform |
| --- | --- | --- | --- |
| `crazyGames.interstitialInterval` | `number` | `0` | CrazyGames |
| `gameDistribution.interstitialInterval` | `number` | `0` | GameDistribution |
| `lagged.interstitialInterval` | `number` | `0` | Lagged |
| `yandexGames.interstitialInterval` | `number` | `0` | Yandex Games |
| `vk.interstitialInterval` | `number` | `0` | VK |
| `ok.interstitialInterval` | `number` | `0` | OK |
| `gamePix.interstitialInterval` | `number` | `0` | GamePix |
| `poki.interstitialInterval` | `number` | `0` | Poki |
| `coolMath.interstitialInterval` | `number` | `0` | CoolMath |
| `playDeck.interstitialInterval` | `number` | `0` | PlayDeck |
| `welwiseGames.interstitialInterval` | `number` | `0` | WelwiseGames, no effect in this version |
| `wgPlayground.interstitialInterval` | `number` | `0` | WgPlayground |
| `youTubePlayables.interstitialInterval` | `number` | `0` | YouTube Playables |

### AdSense

Y8 and LumixGames show ads through AdSense. Their settings are `y8.adSense` and `lumixGames.adSense`, with the same fields:

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| `adSense.dataAdClient` | `string` | `''` | Your AdSense client id. Without it, the game has no ads. |
| `adSense.dataAdChannel` | `string` | `''` | Your AdSense channel id. Without it, the game has no ads. |
| `adSense.dataAdBreakTest` | `boolean` | `false` | Shows AdSense test ads. |
| `adSense.interstitialInterval` | `number` | `0` | Minimum seconds between two shown interstitials. |

### Yandex Advertising Network

LumixGames with `isRussianDomain` set to `true` shows ads through `lumixGames.yandexAds`:

| Setting | Type | Default | What it does |
| --- | --- | --- | --- |
| `yandexAds.appId` | `string` | `''` | Not used by this version. |
| `yandexAds.blockIdsJson` | `string` | `'{}'` | JSON text with block id arrays: `interstitialMobileIds`, `interstitialDesktopIds`, `rewardedMobileIds`, `rewardedDesktopIds`. |
| `yandexAds.interstitialInterval` | `number` | `0` | Minimum seconds between two shown interstitials. |
