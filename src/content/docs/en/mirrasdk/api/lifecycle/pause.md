---
title: Pause
description: Know when the game is paused, and pause it from your own code.
sidebar:
  order: 3
---

Know when the game is paused, and pause it from your own code with `MirraSDK.Pause`.

### Quick example

```csharp
using MirraGames.SDK;
using UnityEngine;

public class PauseExample : MonoBehaviour {

    private void Start() {
        MirraSDK.WaitForProviders(() => {
            // Called with true when the game pauses and false when it resumes
            MirraSDK.Pause.AddListener(OnPauseChange);
        });
    }

    private void OnDestroy() {
        if (MirraSDK.IsInitialized) {
            MirraSDK.Pause.RemoveListener(OnPauseChange);
        }
    }

    private void OnPauseChange(bool isPaused) {
        Debug.Log($"Paused: {isPaused}");
    }

    // Call from your menu buttons: MirraSDK stops time and audio while the menu is open
    public void OpenMenu() {
        MirraSDK.Pause.Register("PauseMenu", true);
    }

    public void CloseMenu() {
        MirraSDK.Pause.Register("PauseMenu", false);
    }

}
```

### Members

| Member | Type | What it does |
| --- | --- | --- |
| `IsPaused` | `bool` | `true` while any source keeps the game paused, such as the platform, an ad or your code. |
| `Register(source, value)` | `void` | Adds a pause source when `value` is `true` and removes it when `value` is `false`. |
| `AddListener(onPauseChange)` | `void` | Calls `onPauseChange` with the new state each time the game pauses or resumes. |
| `RemoveListener(onPauseChange)` | `void` | Stops calling this listener. |

### Platform notes

- `MirraWebConfiguration`: the game pauses while the tab is hidden, while an ad is open and after a loss of focus.
- `MirraWebConfiguration`: if the browser misses the focus coming back, the next click, tap or key press ends that pause.
- CrazyGames: a loss of focus does not pause the game.
- Android, iOS and the Editor: the game pauses when the app loses focus or goes to the background.
- Platform pauses reach listeners at once, so the game can react before its main loop stops.

### Important

1. While paused, MirraSDK sets the time scale and the volume to 0, pauses audio, and shows and unlocks the cursor.
2. When the last source is removed, MirraSDK restores the values set through `MirraSDK.Time`, `MirraSDK.Audio` and `MirraSDK.Device`.
3. A string `source` is used as it is. Any other object counts by its type: two objects of one type share a source.
4. Never pass `null` as `source`.
5. Remove every source you add, or the game stays paused.
6. Remove your listeners in `OnDestroy`.
