---
title: Язык
description: Узнайте язык игрока, чтобы выбрать локализацию игры.
sidebar:
  order: 3
---

Через `MirraSDK.Language` узнайте язык игрока, чтобы выбрать локализацию игры.

### Быстрый пример

```csharp
using MirraGames.SDK;
using MirraGames.SDK.Common;
using UnityEngine;

public class LanguageExample : MonoBehaviour {

    private void Start() {
        MirraSDK.WaitForProviders(() => {
            LanguageType language = MirraSDK.Language.Current;
            // Switch your localization to this language
            Debug.Log($"Language: {language}");
        });
    }

}
```

### Методы и свойства

| Имя | Тип | Что делает |
| --- | --- | --- |
| `Current` | `LanguageType` | Язык, на котором нужно показать игру, например `English` или `Russian`. |

Значения `LanguageType`: `English`, `Russian`, `Japanese`, `Chinese`, `Turkish`, `Hindi`, `Korean`, `Portuguese`, `Indonesian`, `German`, `Spanish`, `Italian`, `Ukrainian`, `Polish`, `French`, `Danish`, `Czech`, `Afrikaans`, `Icelandic`, `Norwegian`, `Swedish`, `Dutch`, `Slovak`, `Thai`, `Vietnamese`.

### Особенности платформ

- `MirraWebConfiguration`: язык сообщают Яндекс Игры, GamePix, CrazyGames, WelwiseGames и YouTube Playables. На других площадках используется язык браузера.
- VK и OK: язык всегда `Russian`.
- Язык браузера и CrazyGames: белорусский, казахский и узбекский (`be`, `kk`, `uz`) возвращают `Russian`.
- Яндекс Игры, GamePix, WelwiseGames и YouTube Playables: `be`, `kk` и `uz` возвращают `English`.
- `MirraWebConfiguration`: любой другой язык не из списка возвращает `English`.
- CrazyGames: язык берется из локали, которую сообщает CrazyGames, и никогда из браузера. Без локали он равен `English`.
- Android и iOS: используется язык устройства.
- Android и iOS распознают `English`, `Russian`, `Japanese`, `Chinese`, `Turkish`, `Hindi`, `Korean`, `Portuguese`, `Indonesian`, `German`, `Spanish`, `Italian`, `Ukrainian`, `Polish` и `French`. Остальные языки возвращают `English`.
- Редактор: язык берется из `EditorConfiguration` в Toolkit.

### Важно

1. Привяжите локализацию игры к `MirraSDK.Language.Current`. Большинство веб-площадок проверяют это на модерации.
2. Читайте `Current` только после готовности MirraSDK, например внутри колбэка `MirraSDK.WaitForProviders`.
