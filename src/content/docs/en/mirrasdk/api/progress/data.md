---
title: Data
description: Save and load player progress by key on every platform.
sidebar:
  order: 2
---

Save and load player progress by key with `MirraSDK.Data`.

### Quick example

```csharp
using MirraGames.SDK;
using UnityEngine;

public class DataExample : MonoBehaviour {

    private void Start() {
        MirraSDK.WaitForProviders(() => {
            // Read with a default value for the first launch
            int coins = MirraSDK.Data.GetInt("coins", 0);
            coins += 10;
            // Write: MirraSDK saves it within a few seconds
            MirraSDK.Data.SetInt("coins", coins);
            Debug.Log($"Coins: {coins}");
        });
    }

}
```

### Members

| Member | Type | What it does |
| --- | --- | --- |
| `GetBool(key, defaultValue)` | `bool` | Returns the saved value, or `defaultValue` when the key is missing. |
| `SetBool(key, writeValue, important)` | `void` | Stores the value and requests a save, unless `important` is `false`. |
| `GetInt(key, defaultValue)` | `int` | Returns the saved value, or `defaultValue` when the key is missing. |
| `SetInt(key, writeValue, important)` | `void` | Stores the value and requests a save, unless `important` is `false`. |
| `GetFloat(key, defaultValue)` | `float` | Returns the saved value, or `defaultValue` when the key is missing. |
| `SetFloat(key, writeValue, important)` | `void` | Stores the value and requests a save, unless `important` is `false`. |
| `GetString(key, defaultValue)` | `string` | Returns the saved value, or `defaultValue` when the key is missing. |
| `SetString(key, writeValue, important)` | `void` | Stores the value and requests a save, unless `important` is `false`. |
| `GetObject<TSerializable>(key, defaultValue)` | `TSerializable` | Returns the saved object, or `defaultValue` when the key is missing. |
| `SetObject<TSerializable>(key, writeValue, important)` | `void` | Stores the object as JSON and requests a save, unless `important` is `false`. |
| `Save()` | `void` | Requests a save of all data. |
| `HasKey(key)` | `bool` | `true` when the key has a value. |
| `DeleteKey(key)` | `void` | Deletes the key and requests a save. |
| `DeleteAll()` | `void` | Deletes all saved data and requests a save. |

### Platform notes

- Saving is batched: MirraSDK writes the data at most once every 3 seconds.
- `MirraWebConfiguration`: when the tab is hidden or the page closes, a pending save is written at once.
- `MirraWebConfiguration`: portals without their own save system, such as Poki, keep progress in browser storage. If the browser blocks it, the game still starts, but progress lasts only until the page closes.
- Android, iOS and the Editor: the data lives in `PlayerPrefs` under the key `MirraGames.SDK.Data`.
- Editor: to reset progress, use `Edit > Clear All PlayerPrefs`.

### Important

1. Use one type per key. Do not write a key with `SetInt` and read it with `GetFloat`.
2. `important: false` skips the save request. The value is written with the next save.
3. `SetObject` uses Unity `JsonUtility`. Mark your class or struct `[System.Serializable]` and give it public fields.
4. Do not use keys that start with `consume-count-`: `MirraSDK.Payments` keeps its delivery counts there.
5. `DeleteAll` also erases these delivery counts.
