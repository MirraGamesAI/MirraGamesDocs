---
title: Platform
description: Find out where the game runs and open the share and rating windows of the platform.
sidebar:
  order: 1
---

Find out where the game runs and open the share and rating windows of the platform with `MirraSDK.Platform`.

### Quick example

```csharp
using MirraGames.SDK;
using MirraGames.SDK.Common;
using UnityEngine;

public class PlatformExample : MonoBehaviour {

    private void Start() {
        MirraSDK.WaitForProviders(() => {
            Debug.Log($"Platform: {MirraSDK.Platform.Current}");
            if (MirraSDK.Platform.Current == PlatformType.YandexGames) {
                // Code for Yandex Games only
            }
        });
    }

    // Call from a "Rate the game" button
    public void RateGame() {
        MirraSDK.Platform.RateGame();
    }

}
```

### Members

| Member | Type | What it does |
| --- | --- | --- |
| `Current` | `PlatformType` | Platform the game runs on, such as `YandexGames` or `CrazyGames`. |
| `Deployment` | `DeploymentType` | Environment: `Editor`, `Web`, `Mobile`, `Standalone`, `Console` or `Unknown`. |
| `AppId` | `string` | Game ID on the platform. |
| `ShareGame(messageText)` | `void` | Opens the share window of the platform, with an optional message. |
| `RateGame()` | `void` | Opens the rating window of the platform. |

### Platform notes

- `MirraWebConfiguration`: the platform is found from the page address, and `Deployment` is always `Web`.
- `MirraWebConfiguration`: to test a local build as if it ran on another platform, add `mirraPlatform` to the address:

```text
http://localhost:8080/?mirraPlatform=CrazyGames
```

- The parameter works only when the host is exactly `localhost`, `127.0.0.1` or `[::1]`, or ends in `.localhost`.
- On any other host the parameter is ignored, so the same build can be uploaded unchanged.
- `Force Platform Type` in `MirraWebConfiguration` takes priority over the parameter.
- Editor: the values come from `EditorConfiguration` in the Toolkit.
- Store configurations without their own platform module, such as `GooglePlay` and `AppleAppStore`: `Current` is the store, such as `GooglePlay`.
- In these store configurations `AppId` is the package name or bundle ID from `Application.identifier`, and `Deployment` is `Unknown`.
- `UnityEngine` and `Fallback` configurations: `Current` is `Localhost`, `Deployment` is `Unknown`, `AppId` is `null`.
- Where the platform has no share or rating window, `ShareGame` and `RateGame` do nothing.

### Important

1. Read `Current` only after MirraSDK is ready, for example inside the `MirraSDK.WaitForProviders` callback.
2. `Current` returns the platform MirraSDK works with: the detected one, the one from `mirraPlatform` or the forced one.
