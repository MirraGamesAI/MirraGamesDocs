---
title: Платформа
description: Узнайте, где запущена игра, и откройте окна площадки, где игрок может поделиться игрой или оценить ее.
sidebar:
  order: 1
---

Через `MirraSDK.Platform` узнайте, где запущена игра, и откройте окна площадки, где игрок может поделиться игрой или оценить ее.

### Быстрый пример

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

### Методы и свойства

| Имя | Тип | Что делает |
| --- | --- | --- |
| `Current` | `PlatformType` | Площадка, на которой запущена игра, например `YandexGames` или `CrazyGames`. |
| `Deployment` | `DeploymentType` | Окружение: `Editor`, `Web`, `Mobile`, `Standalone`, `Console` или `Unknown`. |
| `AppId` | `string` | Идентификатор игры на площадке. |
| `ShareGame(messageText)` | `void` | Открывает окно площадки, где игрок может поделиться игрой, с необязательным текстом сообщения. |
| `RateGame()` | `void` | Открывает окно площадки, где игрок может оценить игру. |

### Особенности платформ

- `MirraWebConfiguration`: площадка определяется по адресу страницы, а `Deployment` всегда равно `Web`.
- `MirraWebConfiguration`: чтобы проверить локальную сборку так, будто она запущена на другой площадке, добавьте к адресу параметр `mirraPlatform`:

```text
http://localhost:8080/?mirraPlatform=CrazyGames
```

- Параметр работает, только если хост равен `localhost`, `127.0.0.1` или `[::1]` либо оканчивается на `.localhost`.
- На любом другом хосте параметр игнорируется, поэтому ту же сборку можно загружать без изменений.
- `Force Platform Type` в `MirraWebConfiguration` имеет приоритет над параметром.
- Редактор: значения берутся из `EditorConfiguration` в Toolkit.
- Конфигурации магазинов без своего модуля площадки, например `GooglePlay` и `AppleAppStore`: `Current` равно магазину, например `GooglePlay`.
- В этих конфигурациях магазинов `AppId` равно имени пакета или bundle ID из `Application.identifier`, а `Deployment` равно `Unknown`.
- Конфигурации `UnityEngine` и `Fallback`: `Current` равно `Localhost`, `Deployment` равно `Unknown`, `AppId` равно `null`.
- Если у площадки нет окна, где игрок может поделиться игрой или оценить ее, `ShareGame` и `RateGame` ничего не делают.

### Важно

1. Читайте `Current` только после готовности MirraSDK, например внутри колбэка `MirraSDK.WaitForProviders`.
2. `Current` возвращает площадку, с которой работает MirraSDK: определенную автоматически, заданную через `mirraPlatform` или заданную в конфигурации.
