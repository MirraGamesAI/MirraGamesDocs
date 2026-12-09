---
title: Player
description: Read the player name and login state, and ask the player to log in.
sidebar:
  order: 1
---

Read the player name and login state, and open the platform login window with `MirraSDK.Player`.

### Quick example

```csharp
using MirraGames.SDK;
using UnityEngine;

public class PlayerExample : MonoBehaviour {

    private void Start() {
        MirraSDK.WaitForProviders(() => {
            if (MirraSDK.Player.IsLoggedIn) {
                Debug.Log($"Hello, {MirraSDK.Player.DisplayName}");
            }
        });
    }

    // Call from a "Log in" button
    public void LogIn() {
        MirraSDK.Player.InvokeLogin(
            onLoginSuccess: () => Debug.Log($"Logged in as {MirraSDK.Player.DisplayName}"),
            onLoginError: () => Debug.Log("Login failed or canceled")
        );
    }

}
```

### Members

| Member | Type | What it does |
| --- | --- | --- |
| `DisplayName` | `string` | Name to show in the game. |
| `FirstName` | `string` | First name of the player. |
| `LastName` | `string` | Last name of the player. |
| `Username` | `string` | Tag or login name of the player. |
| `UniqueId` | `string` | Unique player ID on the platform. |
| `IsLoggedIn` | `bool` | `true` when the player is logged in. |
| `InvokeLogin(onLoginSuccess, onLoginError)` | `void` | Opens the platform login window, then calls `onLoginSuccess` or `onLoginError`. |

### Platform notes

- `MirraWebConfiguration`: if the player is already logged in, `InvokeLogin` calls `onLoginSuccess` at once.
- `MirraWebConfiguration`: the name fields are updated before `onLoginSuccess` runs.
- `MirraWebConfiguration`: fields the platform does not report are empty strings.
- `MirraWebConfiguration` on a portal without player accounts, such as Poki, and on `localhost`: `InvokeLogin` calls `onLoginError` and then `onLoginSuccess`. `IsLoggedIn` then becomes `true`.
- Editor and configurations without player accounts: the name fields and `UniqueId` are `null`, and `IsLoggedIn` is `false`.
- Editor and configurations without player accounts: `InvokeLogin` calls `onLoginError`.

### Important

1. Read the fields only after the `MirraSDK.WaitForProviders` callback runs.
2. Check a name with `string.IsNullOrEmpty` before you show it.
