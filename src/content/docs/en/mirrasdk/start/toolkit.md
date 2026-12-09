---
title: Toolkit
description: The MirraSDK Toolkit window, the configurations of each build target, and the Editor and Fallback configurations.
sidebar:
  order: 3
---

In the Toolkit window you choose the configuration MirraSDK runs with and edit its settings. Open the window with `MirraSDK5 > Open Toolkit`.

### Sections

| Section | What it does |
| --- | --- |
| `Configurations` | Chooses the Editor and build configuration and edits the settings of each configuration. |
| `Package Manager` | Installs, updates and removes add-on modules such as RuStore and Playgama. |
| `Build Automation` | Opens the Unity build and player settings. For WebGL it also edits the main WebGL settings and builds the game. |

The bottom line of the window shows the MirraSDK version, the build target, the build configuration and the Unity version.

### Editor and build configuration

Two lists at the top of `Configurations` choose which configuration runs.

| List | Runs in | Default |
| --- | --- | --- |
| `Editor Configuration` | Play Mode in the Unity Editor | `EditorConfiguration` |
| `Build Configuration` | Builds of the game | `FallbackConfiguration` |

Choose the `Build Configuration` of your platform before you build.

### Configurations of each build target

The Toolkit shows only the configurations of the active build target. If a configuration is missing, switch the build target first.

| Build target | Configurations |
| --- | --- |
| `WebGL` | `MirraWebConfiguration`, `YouTubePlayablesConfiguration` |
| `Android` | `GooglePlay`, `RuStore`, `AmazonAppStore`, `Aptoide`, `HuaweiAppGallery`, `MiAppMall`, `SamsungGalaxyStore`, `XiaomiGames` |
| `iOS` | `AppleAppStore` |
| Any target | `EditorConfiguration`, `FallbackConfiguration`, `UnityEngineConfiguration` |

Add-on modules add their own configurations, such as `PlaygamaConfiguration` for WebGL.

`UnityEngineConfiguration` uses built-in Unity features on any platform. Every other module in it is a stub: a placeholder that calls no platform SDK.

### Editor configuration

`EditorConfiguration` lets you test the game in Play Mode without any platform SDK.

| Module | In Play Mode |
| --- | --- |
| Ads | Interstitial and rewarded ads open a test window. The interstitial window has one button, `Close`. The rewarded window has `Success`, which earns the reward, and `Close`, which does not. Banners do not show. |
| Payments | A test window stands in for each purchase. |
| Saves | Values are stored in `PlayerPrefs`. |
| Platform, language, device | The values you set in the `Providers` section of the configuration. |

Keep `EditorConfiguration` for Play Mode. Web and store configurations call browser or device code that the Editor does not have.

### Fallback configuration

`FallbackConfiguration` has a stub for every module. No ads show, no purchases go through, and saves stay in memory only.

1. Its settings are read-only.
2. It is the default `Build Configuration`, so a build without a chosen configuration runs on it.
3. Choose it to turn every MirraSDK feature off.

### Custom settings

1. Click a configuration to open its settings: `Configuration` holds its settings groups, and `Providers` has one group per module.
2. In `Providers` each group chooses the provider of a module and holds the provider settings.
3. Turn on `Use custom settings` in a group to edit it. The group then shows `(custom)`.
4. With the toggle off, the group uses its default values.

MirraSDK keeps every choice in `Assets/Resources/MirraSDK5/Preferences.json`. Keep this file in version control.
