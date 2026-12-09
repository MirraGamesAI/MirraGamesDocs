---
title: Install MirraSDK
description: Add MirraSDK 5.2.10 to a Unity project and pick a build configuration.
sidebar:
  order: 1
---

Add the package to your Unity project. It takes about two minutes. First fix every red error in the Console.

### 1. Open Package Manager

1. In Unity open `Window > Package Manager` (Unity 6.3 and newer: `Window > Package Management > Package Manager`).
2. Click `+` in the top left corner and choose `Add package from git URL` (Unity 6: `Install package from git URL`).

Check: a field for the git URL appears.

### 2. Add the package

Paste this address and click `Add` (Unity 6: `Install`):

```text
https://github.com/MirraSDK/SDK5.git#5.2.10
```

Check: Package Manager lists `MirraSDK5` with version `5.2.10`.

### 3. Pick a configuration

1. Open `File > Build Settings` (Unity 6: `File > Build Profiles`). Select `WebGL` (Unity 6: `Web`), `Android` or `iOS` and click `Switch Platform`.
2. Open `MirraSDK5 > Open Toolkit`.
3. In the `Build Configuration` list, choose the configuration for your build target.

| Build target | Configuration |
| --- | --- |
| `WebGL` | `MirraWebConfiguration` |
| `WebGL` for YouTube Playables | `YouTubePlayablesConfiguration` |
| `Android` | `GooglePlay` |
| `Android` for RuStore, after you install the RuStore module | `RuStore` |
| `iOS` | `AppleAppStore` |

The Toolkit page lists every configuration.

Check: the `Build Configuration` list shows your configuration.

### Important

1. Use Unity 2022.3 or Unity 6 (6.0, 6.3 or 6.6). Older versions are not supported.
