---
title: mirraSDK.js
description: The standalone JavaScript build of MirraSDK for HTML5 games made without Unity.
---

mirraSDK.js is MirraSDK in one JavaScript file. It connects an HTML5 game to web portals: ads, purchases, saves, player data and more.

### When to use it

1. Your game is HTML5 and made without Unity: plain JavaScript or a web engine such as Phaser or PixiJS.
2. You want one build for many portals. mirraSDK.js detects the portal at startup and loads the code for it.
3. For a Unity game, use the MirraSDK Unity package instead. A Unity WebGL build with this package already contains the same code.

### Getting started

- [Install mirraSDK.js](start/install/): download the file and load it from `index.html`.
- [Initialization](start/initialization/): create the SDK and learn what it does for you.
- [Settings](start/settings/): every field of the settings object.
- [Platforms](start/platforms/): how the platform is detected and every `PlatformType` value.

### Monetization

- [Ads](api/monetization/ads/): banners, interstitial and rewarded ads.
- [Payments](api/monetization/payments/): products, prices and purchases.

### Player and progress

- [Player](api/progress/player/): player name, id and login.
- [Data](api/progress/data/): saves and autosave.
- [Achievements and leaderboards](api/progress/achievements/): achievements, scores and leaderboards.

### Game lifecycle

- [Pause](api/lifecycle/pause/): pause for ads, hidden pages and your own reasons.
- [Game](api/lifecycle/game/): the portal mute setting.

### Environment

- [Platform](api/environment/platform/): current platform, app id, sharing and rating.
- [Device](api/environment/device/): mobile check, operating system and links.
- [Language](api/environment/language/): the player language.

### Analytics and experiments

- [Analytics](api/insights/analytics/): loading and gameplay events.
- [Flags](api/insights/flags/): remote flags from the portal.
