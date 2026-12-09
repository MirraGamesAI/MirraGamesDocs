---
title: Install MirraSDK
description: Add MirraSDK 5.2.9 to a Unity project and pick a build configuration.
---

Add the package to your Unity project. It takes about two minutes.

### 1. Open Package Manager

1. In Unity open `Window > Package Manager` (Unity 6.3 and newer: `Window > Package Management > Package Manager`).
2. Click `+` in the top left corner and choose `Add package from git URL` (Unity 6: `Install package from git URL`).

Check: the Package Manager window is open.

### 2. Add the package

Paste this address and click `Add` (Unity 6: `Install`):

```text
https://github.com/MirraSDK/SDK5.git#5.2.9
```

Check: Package Manager lists `MirraSDK5` with version `5.2.9`.

### 3. Pick a configuration

1. Open `MirraSDK5 > Open Toolkit`.
2. In the `Build Configuration` list, choose the configuration for your build target.

| Build target | Configuration |
| --- | --- |
| `WebGL` | `MirraWebConfiguration` |
| `Android` | `GooglePlay` |

Check: the `Build Configuration` list shows your configuration.

### Important

1. Fix every red error in the Console before you install.
2. Use Unity 2022.3 or Unity 6 (6.0, 6.3 or 6.6). Older versions are not supported.
