---
title: Bootstrap
description: Check that the platform SDK has started, or wait for it in your code.
sidebar:
  order: 1
---

Bootstrap starts the SDK of the current platform when MirraSDK starts, so your code only waits for it.

### Quick example

```csharp
using MirraGames.SDK;
using UnityEngine;

public class BootstrapExample : MonoBehaviour {

    private void Start() {
        // WaitForProviders waits for Bootstrap and every other module
        MirraSDK.WaitForProviders(() => {
            Debug.Log($"Platform SDK started: {MirraSDK.Bootstrap.IsBootstrapInitialized}");
        });
    }

}
```

### Members

| Member | Type | What it does |
| --- | --- | --- |
| `IsBootstrapInitialized` | `bool` | `true` once the platform SDK has started. |
| `IsBootstrapAvailable` | `bool` | Always `true`: every configuration has Bootstrap. |
| `WaitForBootstrap(onInitialized)` | `void` | Runs `onInitialized` once the platform SDK has started, or at once if it already has. |

### Platform notes

- `MirraWebConfiguration`: Bootstrap starts the web SDK of the platform found from the page address, such as Yandex Games.
- Android, iOS and the Editor: there is nothing to start, so Bootstrap is ready at once.

### Important

1. Call modules only after the `MirraSDK.WaitForProviders` callback runs. `WaitForProviders` waits for Bootstrap too.
2. If the platform SDK does not start, the Console shows a warning after 15 seconds. It starts with `MirraSDK: Still waiting for` and lists `IBootstrap`.
