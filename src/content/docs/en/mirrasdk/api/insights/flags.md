---
title: Flags
description: Read remote settings, such as experiment values, sent by the platform.
sidebar:
  order: 2
---

Read remote settings, such as experiment values, with `MirraSDK.Flags`.

### Quick example

```csharp
using MirraGames.SDK;
using UnityEngine;

public class FlagsExample : MonoBehaviour {

    private void Start() {
        MirraSDK.WaitForProviders(() => {
            // The default value is used when the platform sends no such flag
            int startCoins = MirraSDK.Flags.GetInt("start_coins", 100);
            bool showTutorial = MirraSDK.Flags.GetBool("show_tutorial", true);
            Debug.Log($"Start coins: {startCoins}, tutorial: {showTutorial}");
        });
    }

}
```

### Members

| Member | Type | What it does |
| --- | --- | --- |
| `GetBool(key, defaultValue)` | `bool` | Returns the flag, or `defaultValue` when it is missing. |
| `GetInt(key, defaultValue)` | `int` | Returns the flag, or `defaultValue` when it is missing. |
| `GetFloat(key, defaultValue)` | `float` | Returns the flag, or `defaultValue` when it is missing. |
| `GetString(key, defaultValue)` | `string` | Returns the flag, or `defaultValue` when it is missing. |
| `HasKey(key)` | `bool` | `true` when the platform sent this flag. |

### Platform notes

- Yandex Games: the flags come from the platform.
- RuStore and Playgama: the add-ons provide flags of their platforms.
- Other platforms and the Editor: `GetBool`, `GetInt`, `GetFloat` and `GetString` return `defaultValue`, and `HasKey` returns `false`.
- `MirraWebConfiguration`: `GetBool` returns `true` only when the flag text is exactly `true`. Any other text, such as `True` or `1`, returns `false`.

### Important

1. Pass a `defaultValue` that keeps the game working without flags.
2. Flags are read-only. Use `MirraSDK.Data` for values the game writes.
3. Read flags inside the `MirraSDK.WaitForProviders` callback or after it has run.
