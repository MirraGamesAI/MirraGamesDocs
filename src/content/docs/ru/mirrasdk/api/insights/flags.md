---
title: Флаги
description: Читайте удаленные настройки от площадки, например значения экспериментов.
sidebar:
  order: 2
---

Читайте удаленные настройки, например значения экспериментов, через `MirraSDK.Flags`.

### Быстрый пример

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

### Методы и свойства

| Имя | Тип | Что делает |
| --- | --- | --- |
| `GetBool(key, defaultValue)` | `bool` | Возвращает флаг или `defaultValue`, если флага нет. |
| `GetInt(key, defaultValue)` | `int` | Возвращает флаг или `defaultValue`, если флага нет. |
| `GetFloat(key, defaultValue)` | `float` | Возвращает флаг или `defaultValue`, если флага нет. |
| `GetString(key, defaultValue)` | `string` | Возвращает флаг или `defaultValue`, если флага нет. |
| `HasKey(key)` | `bool` | `true`, если площадка прислала этот флаг. |

### Особенности платформ

- Яндекс Игры: флаги приходят от площадки.
- RuStore и Playgama: дополнения передают флаги своих площадок.
- Другие площадки и редактор: `GetBool`, `GetInt`, `GetFloat` и `GetString` возвращают `defaultValue`, а `HasKey` возвращает `false`.
- `MirraWebConfiguration`: `GetBool` возвращает `true`, только если текст флага в точности `true`. Любой другой текст, например `True` или `1`, дает `false`.

### Важно

1. Передавайте такой `defaultValue`, с которым игра работает и без флагов.
2. Флаги только для чтения. Для значений, которые пишет игра, используйте `MirraSDK.Data`.
3. Читайте флаги внутри колбэка `MirraSDK.WaitForProviders` или после того, как он сработал.
