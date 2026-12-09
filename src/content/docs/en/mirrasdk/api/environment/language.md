---
title: Language
description: Get the language of the player to pick the game localization.
sidebar:
  order: 3
---

Get the language of the player to pick the game localization with `MirraSDK.Language`.

### Quick example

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

### Members

| Member | Type | What it does |
| --- | --- | --- |
| `Current` | `LanguageType` | Language to show the game in, such as `English` or `Russian`. |

`LanguageType` values: `English`, `Russian`, `Japanese`, `Chinese`, `Turkish`, `Hindi`, `Korean`, `Portuguese`, `Indonesian`, `German`, `Spanish`, `Italian`, `Ukrainian`, `Polish`, `French`, `Danish`, `Czech`, `Afrikaans`, `Icelandic`, `Norwegian`, `Swedish`, `Dutch`, `Slovak`, `Thai`, `Vietnamese`.

### Platform notes

- `MirraWebConfiguration`: Yandex Games, GamePix, CrazyGames, WelwiseGames and YouTube Playables report the language. Other portals use the browser language.
- VK and OK: the language is always `Russian`.
- Browser language and CrazyGames: Belarusian, Kazakh and Uzbek (`be`, `kk`, `uz`) return `Russian`.
- Yandex Games, GamePix, WelwiseGames and YouTube Playables: `be`, `kk` and `uz` return `English`.
- `MirraWebConfiguration`: any other language outside the list returns `English`.
- CrazyGames: the language comes from the CrazyGames locale, never from the browser. Without a locale it is `English`.
- Android and iOS: the device language decides.
- Android and iOS detect `English`, `Russian`, `Japanese`, `Chinese`, `Turkish`, `Hindi`, `Korean`, `Portuguese`, `Indonesian`, `German`, `Spanish`, `Italian`, `Ukrainian`, `Polish` and `French`. Other languages return `English`.
- Editor: the language comes from `EditorConfiguration` in the Toolkit.

### Important

1. Bind the game localization to `MirraSDK.Language.Current`. Most web platforms check this in moderation.
2. Read `Current` only after MirraSDK is ready, for example inside the `MirraSDK.WaitForProviders` callback.
