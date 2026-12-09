---
title: Device
description: Check the device type and operating system, control the cursor and open links in the browser.
sidebar:
  order: 2
---

Check the device type and operating system, control the cursor and open links with `MirraSDK.Device`.

### Quick example

```csharp
using MirraGames.SDK;
using UnityEngine;

public class DeviceExample : MonoBehaviour {

    // Drag your on-screen controls object here in the Inspector
    [SerializeField] private GameObject touchControls;

    private void Start() {
        MirraSDK.WaitForProviders(() => {
            // Show on-screen controls on phones and tablets
            touchControls.SetActive(MirraSDK.Device.IsMobile);
            Debug.Log($"System: {MirraSDK.Device.SystemType}");
        });
    }

    // Use instead of Cursor.lockState and Cursor.visible
    public void LockCursor() {
        MirraSDK.Device.CursorLock = CursorLockMode.Locked;
        MirraSDK.Device.CursorVisible = false;
    }

}
```

### Members

| Member | Type | What it does |
| --- | --- | --- |
| `IsMobile` | `bool` | `true` on phones and tablets. |
| `SystemType` | `SystemType` | Operating system: `Android`, `iOS`, `Windows`, `Linux`, `Mac` or `Unknown`. |
| `CursorVisible` | `bool` | Gets or sets cursor visibility, instead of `Cursor.visible`. |
| `CursorLock` | `CursorLockMode` | Gets or sets the cursor lock, instead of `Cursor.lockState`. |
| `OpenUrl(url)` | `void` | Opens a web page in the browser. |

### Platform notes

- `MirraWebConfiguration`: `IsMobile` is `true` when the browser reports a touch screen as the main input.
- `MirraWebConfiguration`: `SystemType` comes from the browser. An iPad that reports itself as a Mac returns `iOS`.
- CrazyGames: `IsMobile` comes from the device type CrazyGames reports. Phones and tablets are mobile, desktops are not.
- Android and iOS: `IsMobile` is `true`.
- Editor: `IsMobile` and `SystemType` come from `EditorConfiguration` in the Toolkit.

### Important

1. While paused, MirraSDK shows and unlocks the cursor. Your values come back when the pause ends.
2. Set the cursor only through `MirraSDK.Device`, or the pause cannot restore it.
3. `CursorVisible` and `CursorLock` return the values you set, even during a pause.
