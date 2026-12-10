---
title: Analytics
description: Tell the platform when the game is ready and when gameplay starts and stops.
sidebar:
  order: 1
---

Use `MirraSDK.Analytics` to tell the platform when the game is ready and when gameplay starts and stops.

### Quick example

```csharp
using MirraGames.SDK;
using UnityEngine;

public class AnalyticsExample : MonoBehaviour {

    private void Start() {
        MirraSDK.WaitForProviders(() => {
            // Put this script in the first scene where the player can press buttons
            MirraSDK.Analytics.GameIsReady();
        });
    }

    public void OnLevelStarted(int level) {
        MirraSDK.Analytics.GameplayStart(level);
    }

    public void OnLevelEnded(int level) {
        MirraSDK.Analytics.GameplayStop(level);
    }

}
```

### Members

| Member | Type | What it does |
| --- | --- | --- |
| `GameIsReady()` | `void` | Reports that loading is over and the player can interact with the game. |
| `GameplayStart(level)` | `void` | Reports that active play started, outside menus and pauses. |
| `GameplayRestart(level)` | `void` | Reports that the player started over, for example after a loss. |
| `GameplayStop(level)` | `void` | Reports that active play stopped: a menu, a pause or the end of a level. |
| `Report(eventName)` | `void` | Reserved for custom events: it sends nothing and only logs a warning. |
| `Report(eventName, eventValue)` | `void` | Same as `Report(eventName)`, with a string value. |
| `Report(eventName, eventParameters)` | `void` | Same as `Report(eventName)`, with a `Dictionary<string, object>` of parameters. |

### Platform notes

- `MirraWebConfiguration`: `GameIsReady` reaches Yandex Games, CrazyGames, Poki and CoolMath.
- `MirraWebConfiguration`: `GameplayStart` reaches Yandex Games, CrazyGames, Poki, CoolMath and GamePix.
- `MirraWebConfiguration`: `GameplayStop` reaches Yandex Games, CrazyGames, Poki and CoolMath.
- `MirraWebConfiguration`: CoolMath and GamePix get `GameplayRestart` as a restart event.
- Yandex Games, CrazyGames and Poki have no restart event. There `GameplayRestart` after `GameplayStop` sends `GameplayStart`.
- `MirraWebConfiguration`: during an ad, `GameplayRestart` waits until the ad ends.
- `YouTubePlayablesConfiguration`: `GameIsReady` sends `firstFrameReady`, if the page has not sent it yet, and then `gameReady`.
- `level` is sent only where the platform uses it, such as CoolMath and GamePix.
- Android, iOS and the Editor: `GameIsReady`, `GameplayStart`, `GameplayRestart` and `GameplayStop` only log a warning.
- `Report` sends nothing on any platform, including builds with the RuStore or Playgama add-on.

### Important

1. Call `GameIsReady` once, when progress bars, engine logos and other start screens are gone.
2. If unskippable story text or a tutorial follows, call `GameIsReady` after it, when the player can press buttons.
3. Call `GameplayStart` when play begins and `GameplayStop` when the player opens a menu or pauses.
