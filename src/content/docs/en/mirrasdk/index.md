---
title: MirraSDK for Unity
description: One C# API for ads, purchases, saves and more, with a configuration for each platform.
---

MirraSDK is a Unity package with one C# API for ads, purchases, saves, the player, analytics and more.

You write the game code once. A configuration for each platform decides which platform SDK does the work.

Read the pages below in order.

### Getting started

1. [Install MirraSDK](start/install/): add the package and pick a build configuration.
2. [Initialization](start/initialization/): wait for MirraSDK in an empty first scene, then load the game.
3. [Toolkit](start/toolkit/): the Toolkit window, the configurations and their settings.
4. [Update to MirraSDK 5.2.9](start/update/): move an existing project to MirraSDK 5.2.9 and DreamsTemplate.
5. [Troubleshooting](start/troubleshooting/): common problems and how to fix them.

### Monetization

- [Ads](api/monetization/ads/): banner, interstitial and rewarded ads.
- [Payments](api/monetization/payments/): products, prices and delivery of paid purchases.

### Player and progress

- [Player](api/progress/player/): player name, login state and platform login.
- [Data](api/progress/data/): saving and loading progress by key.
- [Achievements](api/progress/achievements/): achievements, scores and leaderboards.

### Game lifecycle

- [Bootstrap](api/lifecycle/bootstrap/): how the platform SDK starts together with MirraSDK.
- [Assets](api/lifecycle/assets/): Addressables, AssetBundles and StreamingAssets files.
- [Pause](api/lifecycle/pause/): the pause state and pausing from your code.
- [Audio](api/lifecycle/audio/): game volume and audio pause.
- [Time](api/lifecycle/time/): time scale, current date and holiday.

### Environment

- [Platform](api/environment/platform/): where the game runs, sharing and rating.
- [Device](api/environment/device/): device type, system, cursor and links.
- [Language](api/environment/language/): the player language.

### Analytics and experiments

- [Analytics](api/insights/analytics/): loading, gameplay and custom events.
- [Flags](api/insights/flags/): remote settings and experiment values.

### Platforms

- [Web portals](platforms/web/): `MirraWebConfiguration`, its portals and settings.
- [CrazyGames](platforms/crazygames/): what works differently on CrazyGames.
- [GameDistribution](platforms/gamedistribution/): the preroll and other ads.
- [YouTube Playables](platforms/youtube-playables/): building a WebGL game for YouTube Playables.
- [RuStore](platforms/rustore/): the RuStore module for Android games.
- [Playgama](platforms/playgama/): the Playgama module and Playgama Bridge.
