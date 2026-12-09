---
title: Bootstrap
description: Узнайте, запущен ли SDK площадки, или дождитесь его запуска в своем коде.
sidebar:
  order: 1
---

Bootstrap запускает SDK текущей площадки при старте MirraSDK, поэтому ваш код только ждет его готовности.

### Быстрый пример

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

### Методы и свойства

| Имя | Тип | Что делает |
| --- | --- | --- |
| `IsBootstrapInitialized` | `bool` | `true`, когда SDK площадки запущен. |
| `IsBootstrapAvailable` | `bool` | Всегда `true`: Bootstrap есть в каждой конфигурации. |
| `WaitForBootstrap(onInitialized)` | `void` | Вызывает `onInitialized`, когда SDK площадки запущен, или сразу, если он уже запущен. |

### Особенности платформ

- `MirraWebConfiguration`: Bootstrap запускает веб-SDK площадки, которую MirraSDK определил по адресу страницы, например веб-SDK Яндекс Игр.
- Android, iOS и редактор: запускать нечего, поэтому Bootstrap готов сразу.

### Важно

1. Вызывайте модули только после того, как сработает колбэк `MirraSDK.WaitForProviders`. `WaitForProviders` ждет и Bootstrap.
2. Если SDK площадки не запустился, через 15 секунд в Console появится предупреждение. Оно начинается с `MirraSDK: Still waiting for`, и в нем указан `IBootstrap`.
