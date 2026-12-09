---
title: Сохранения
description: Сохраняйте и загружайте прогресс игрока по ключу на всех площадках.
sidebar:
  order: 2
---

Сохраняйте и загружайте прогресс игрока по ключу через `MirraSDK.Data`.

### Быстрый пример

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

### Методы и свойства

| Имя | Тип | Что делает |
| --- | --- | --- |
| `GetBool(key, defaultValue)` | `bool` | Возвращает сохраненное значение или `defaultValue`, если ключа нет. |
| `SetBool(key, writeValue, important)` | `void` | Записывает значение и запрашивает сохранение, если `important` не равен `false`. |
| `GetInt(key, defaultValue)` | `int` | Возвращает сохраненное значение или `defaultValue`, если ключа нет. |
| `SetInt(key, writeValue, important)` | `void` | Записывает значение и запрашивает сохранение, если `important` не равен `false`. |
| `GetFloat(key, defaultValue)` | `float` | Возвращает сохраненное значение или `defaultValue`, если ключа нет. |
| `SetFloat(key, writeValue, important)` | `void` | Записывает значение и запрашивает сохранение, если `important` не равен `false`. |
| `GetString(key, defaultValue)` | `string` | Возвращает сохраненное значение или `defaultValue`, если ключа нет. |
| `SetString(key, writeValue, important)` | `void` | Записывает значение и запрашивает сохранение, если `important` не равен `false`. |
| `GetObject<TSerializable>(key, defaultValue)` | `TSerializable` | Возвращает сохраненный объект или `defaultValue`, если ключа нет. |
| `SetObject<TSerializable>(key, writeValue, important)` | `void` | Записывает объект в JSON и запрашивает сохранение, если `important` не равен `false`. |
| `Save()` | `void` | Запрашивает сохранение всех данных. |
| `HasKey(key)` | `bool` | `true`, если у ключа есть значение. |
| `DeleteKey(key)` | `void` | Удаляет ключ и запрашивает сохранение. |
| `DeleteAll()` | `void` | Удаляет все сохраненные данные и запрашивает сохранение. |

### Особенности платформ

- Сохранения объединяются: MirraSDK записывает данные не чаще одного раза в 3 секунды.
- `MirraWebConfiguration`: когда вкладка скрывается или страница закрывается, отложенное сохранение записывается сразу.
- `MirraWebConfiguration`: площадки без своей системы сохранений, например Poki, хранят прогресс в хранилище браузера. Если браузер его блокирует, игра все равно запускается, но прогресс пропадает после закрытия страницы.
- Android, iOS и редактор: данные хранятся в `PlayerPrefs` под ключом `MirraGames.SDK.Data`.
- Редактор: чтобы сбросить прогресс, выберите `Edit > Clear All PlayerPrefs`.

### Важно

1. Используйте для ключа один тип. Ключ, записанный через `SetInt`, читайте через `GetInt`, а не `GetFloat`.
2. `important: false` не запрашивает сохранение. Значение запишется со следующим сохранением.
3. `SetObject` использует `JsonUtility` из Unity. Пометьте класс или структуру атрибутом `[System.Serializable]` и сделайте поля публичными.
4. Не используйте ключи, которые начинаются с `consume-count-`: в них `MirraSDK.Payments` хранит счетчики выдач.
5. `DeleteAll` стирает и эти счетчики выдач.
