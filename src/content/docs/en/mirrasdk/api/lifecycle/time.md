---
title: Time
description: Change the time scale safely and read the current date and holiday.
sidebar:
  order: 5
---

Change the time scale safely and read the current date and holiday with `MirraSDK.Time`.

### Quick example

```csharp
using MirraGames.SDK;
using MirraGames.SDK.Common;
using UnityEngine;

public class TimeExample : MonoBehaviour {

    private void Start() {
        MirraSDK.WaitForProviders(() => {
            if (MirraSDK.Time.CurrentHoliday == HolidayType.Halloween) {
                Debug.Log("Turn on the Halloween theme");
            }
        });
    }

    // Use instead of Time.timeScale
    public void SetSlowMotion(bool isOn) {
        MirraSDK.Time.Scale = isOn ? 0.5f : 1.0f;
    }

}
```

### Members

| Member | Type | What it does |
| --- | --- | --- |
| `Scale` | `float` | Gets or sets the time scale, instead of `Time.timeScale`. |
| `CurrentDate` | `DateTime` | Current local date and time of the device. |
| `CurrentHoliday` | `HolidayType` | Holiday of today: `NewYear`, `Halloween`, `Easter` or `None`. |

### Platform notes

- `MirraWebConfiguration`: the time scale is 0 while the tab is hidden, an ad is open or focus is lost.
- CrazyGames: a loss of focus does not pause the game.

### Important

1. Replace every `Time.timeScale` with `MirraSDK.Time.Scale`.
2. MirraSDK sets the time scale to 0 during a pause and restores your value after it.
3. While paused, `Scale` returns 0.
4. `CurrentDate` comes from the device clock, and the player can change it.
5. `CurrentHoliday` uses fixed dates: `NewYear` on January 1, `Halloween` on October 31, `Easter` on April 4.
