---
title: Игрок
description: Узнайте имя игрока, проверьте, вошел ли он в аккаунт, и предложите ему войти.
sidebar:
  order: 1
---

Через `MirraSDK.Player` узнайте имя игрока, проверьте, вошел ли он в аккаунт, и откройте окно входа площадки.

### Быстрый пример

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

### Методы и свойства

| Имя | Тип | Что делает |
| --- | --- | --- |
| `DisplayName` | `string` | Имя, которое можно показать в игре. |
| `FirstName` | `string` | Имя игрока. |
| `LastName` | `string` | Фамилия игрока. |
| `Username` | `string` | Тег или логин игрока. |
| `UniqueId` | `string` | Уникальный идентификатор игрока на площадке. |
| `IsLoggedIn` | `bool` | `true`, если игрок вошел в аккаунт. |
| `InvokeLogin(onLoginSuccess, onLoginError)` | `void` | Открывает окно входа площадки, затем вызывает `onLoginSuccess` или `onLoginError`. |

### Особенности платформ

- `MirraWebConfiguration`: если игрок уже вошел, `InvokeLogin` сразу вызывает `onLoginSuccess`.
- `MirraWebConfiguration`: поля с именами обновляются до вызова `onLoginSuccess`.
- `MirraWebConfiguration`: поля, которые площадка не сообщает, равны пустой строке.
- `MirraWebConfiguration` на площадке без аккаунтов, например Poki, и на `localhost`: `InvokeLogin` вызывает `onLoginError`, а затем `onLoginSuccess`. После этого `IsLoggedIn` становится `true`.
- Редактор и конфигурации без аккаунтов: поля с именами и `UniqueId` равны `null`, а `IsLoggedIn` равно `false`.
- Редактор и конфигурации без аккаунтов: `InvokeLogin` вызывает `onLoginError`.

### Важно

1. Читайте поля только после вызова колбэка `MirraSDK.WaitForProviders`.
2. Перед показом имени проверьте его через `string.IsNullOrEmpty`.
