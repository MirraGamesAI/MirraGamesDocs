---
title: Install MirraSDK
description: Add MirraSDK 5.2.9 to a Unity project and pick a build configuration.
---

Add the package to your Unity project. It takes about two minutes.

### 1. Open Package Manager

1. In Unity open `Window > Package Manager`.
2. Click `+` in the top left corner and choose `Add package from git URL`.

Check: the Package Manager window is open.

### 2. Add the package

Paste this address and click `Add`:

```text
https://github.com/MirraSDK/SDK5.git#5.2.9
```

Check: Package Manager lists `MirraSDK5` with version `5.2.9`.

### 3. Pick a configuration

| Build target | Configuration |
| --- | --- |
| `WebGL` | `MirraWebConfiguration` |
| `Android` | `GooglePlayConfiguration` |

Check: the Toolkit window shows your configuration as selected.

### Important

1. Fix every red error in the Console before you install.
2. Unity 2021 is not supported.
