---
title: Web portals
description: MirraWebConfiguration, the web portals it supports and its settings in the Toolkit.
sidebar:
  order: 1
---

`MirraWebConfiguration` runs a WebGL build on web portals. At startup it finds the portal and uses the portal SDK.

### Setup

1. Switch the build target to `WebGL`.
2. Open `MirraSDK5 > Open Toolkit` and choose `MirraWebConfiguration` in `Build Configuration`.
3. Install DreamsTemplate and select it in `Player Settings > Resolution and Presentation > WebGL Template`.

### Supported portals

MirraSDK finds these portals by itself. They need no add-on module.

| Portal | `PlatformType` |
| --- | --- |
| [CoolMath](https://www.coolmathgames.com/) | `CoolMath` |
| [CrazyGames](https://www.crazygames.com/) | `CrazyGames` |
| [GameDistribution](https://gamedistribution.com/) | `GameDistribution` |
| [GamePix](https://www.gamepix.com/) | `GamePix` |
| [Lagged](https://lagged.com/) | `Lagged` |
| LumixGames | `LumixGames` |
| [OK](https://ok.ru/games) | `OK` |
| [PlayDeck](https://www.playdeck.io/) | `PlayDeck` |
| [Poki](https://poki.com/) | `Poki` |
| [VK](https://vk.com/games) | `VK` |
| WelwiseGames | `WelwiseGames` |
| [WGplayground](https://www.wgplayground.com/) | `WgPlayground` |
| [Y8](https://www.y8.com/) | `Y8` |
| [Yandex Games](https://yandex.com/games/) | `YandexGames` |
| [YouTube Playables](https://www.youtube.com/playables_portal) | `YouTubePlayables` |

`MirraSDK.Platform.Current` returns the `PlatformType` of the portal. For YouTube Playables build with `YouTubePlayablesConfiguration` instead.

On a site outside the table, fallback modules run. Saves then go to the browser `localStorage`, and ads and payments are unavailable.

On WelwiseGames the portal provider fails at startup in this version, so fallback modules run there too.

### How MirraSDK finds the portal

MirraSDK checks these in order and stops at the first match:

1. `Force Platform Type` in the `Framework` group, if it names a portal from the table.
2. The YouTube Playables environment.
3. `?mirraPlatform=<PlatformType>` in the address of a local page.
4. The address of the page that embeds the game.
5. The address of the game page itself.
6. VK Bridge objects on the page, when the page address matched nothing.

### Testing a portal locally

Run the build with `Build And Run`. Then add `?mirraPlatform=` and a `PlatformType` to the address in the browser:

```text
http://localhost:8080/?mirraPlatform=CrazyGames
```

Your port can differ from `8080`. This works only on local addresses: `localhost`, `127.0.0.1`, `[::1]` and names that end with `.localhost`.

### Settings

Open `MirraWebConfiguration` in the Toolkit and turn on `Use custom settings` in a group to edit it.

| Group | Field | What it does |
| --- | --- | --- |
| `Framework` | `Force Platform Type` | Type a `PlatformType` from the table, and every launch acts as that portal. Leave it empty in release builds. |
| `Logger` | `Enable Text Messages`, `Enable Warning Messages`, `Enable Exception Messages` | Turn on or off the browser console messages that start with `mirraSDK.js`. Messages from the C# part of MirraSDK still show. |
| `CrazyGames` | `Get User Token` | Puts the CrazyGames user token into `MirraSDK.Player.UniqueId` when the player is signed in. |
| `GameDistribution` | `Game Id` | The id of your game on GameDistribution. |
| `Lagged` | `Dev Id`, `Publisher Id` | Your developer and publisher ids on Lagged. |
| `VK` | `App Id` | The id of your app on VK. |
| `VK`, `OK` | `Extra Args` | With `MirraHub` in the text, saves and payments use the MirraHub cloud. |
| `Y8` | `Data Ad Client`, `Data Ad Channel` | Your AdSense ids for ads on Y8. |
| `Y8` | `Data Ad Break Test` | Turns on AdSense test ads. |
| `LumixGames` | `Is Russian Domain` | `true`: ads from the `Yandex Ads` fields. `false`: ads from the `AdSense` fields. |
| `LumixGames` | `AdSense - Data Ad Client`, `AdSense - Data Ad Channel` | Your AdSense ids for ads on LumixGames. |
| `LumixGames` | `AdSense - Ad Break Test` | Turns on AdSense test ads. |
| `LumixGames` | `Yandex Ads - Block IDs Json` | JSON with the block id arrays `interstitialMobileIds`, `interstitialDesktopIds`, `rewardedMobileIds`, `rewardedDesktopIds`. |
| `LumixGames` | `Yandex Ads - App ID` | Not used in this version. |
| `LumixGames` | `AdSense - Interstitial Interval (s)`, `Yandex Ads - Interstitial Interval (s)` | The shortest time between two interstitials, in seconds. `0` means no limit. |
| `CrazyGames`, `GameDistribution`, `Lagged`, `VK`, `OK`, `Y8` | `Interstitial Interval (s)` | The shortest time between two interstitials, in seconds. `0` means no limit. |
