---
title: Время
description: Безопасно меняйте масштаб времени и узнавайте текущую дату и праздник.
sidebar:
  order: 5
---

Безопасно меняйте масштаб времени и узнавайте текущую дату и праздник через `MirraSDK.Time`.

### Быстрый пример

```csharp
using MirraGames.SDK;
using MirraGames.SDK.Common;
using UnityEngine;

public class TimeExample : MonoBehaviour {

    private void Start() {
        MirraSDK.WaitForProviders(() => {
            if (MirraSDK.Time.CurrentHoliday == HolidayType.Halloween) {
                Debug.Log("Turn on the Halloween theme");
            }
        });
    }

    // Use instead of Time.timeScale
    public void SetSlowMotion(bool isOn) {
        MirraSDK.Time.Scale = isOn ? 0.5f : 1.0f;
    }

}
```

### Методы и свойства

| Имя | Тип | Что делает |
| --- | --- | --- |
| `Scale` | `float` | Читает или задает масштаб времени вместо `Time.timeScale`. |
| `CurrentDate` | `DateTime` | Текущие локальные дата и время устройства. |
| `CurrentHoliday` | `HolidayType` | Сегодняшний праздник: `NewYear`, `Halloween`, `Easter` или `None`. |

### Особенности платформ

- `MirraWebConfiguration`: масштаб времени равен 0, пока вкладка скрыта, открыта реклама или потерян фокус.
- CrazyGames: потеря фокуса не ставит игру на паузу.

### Важно

1. Замените каждый `Time.timeScale` на `MirraSDK.Time.Scale`.
2. Во время паузы MirraSDK ставит масштаб времени на 0, а после паузы возвращает ваше значение.
3. На паузе `Scale` возвращает 0.
4. `CurrentDate` берется из часов устройства, и игрок может их изменить.
5. `CurrentHoliday` использует фиксированные даты: `NewYear` 1 января, `Halloween` 31 октября, `Easter` 4 апреля.
