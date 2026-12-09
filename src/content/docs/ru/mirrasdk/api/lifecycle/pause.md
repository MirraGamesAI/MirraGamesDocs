---
title: Пауза
description: Узнавайте, когда игра на паузе, и ставьте ее на паузу из своего кода.
sidebar:
  order: 3
---

Узнавайте, когда игра на паузе, и ставьте ее на паузу из своего кода через `MirraSDK.Pause`.

### Быстрый пример

```csharp
using MirraGames.SDK;
using UnityEngine;

public class PauseExample : MonoBehaviour {

    private void Start() {
        MirraSDK.WaitForProviders(() => {
            // Called with true when the game pauses and false when it resumes
            MirraSDK.Pause.AddListener(OnPauseChange);
        });
    }

    private void OnDestroy() {
        if (MirraSDK.IsInitialized) {
            MirraSDK.Pause.RemoveListener(OnPauseChange);
        }
    }

    private void OnPauseChange(bool isPaused) {
        Debug.Log($"Paused: {isPaused}");
    }

    // Call from your menu buttons: MirraSDK stops time and audio while the menu is open
    public void OpenMenu() {
        MirraSDK.Pause.Register("PauseMenu", true);
    }

    public void CloseMenu() {
        MirraSDK.Pause.Register("PauseMenu", false);
    }

}
```

### Методы и свойства

| Имя | Тип | Что делает |
| --- | --- | --- |
| `IsPaused` | `bool` | `true`, пока хотя бы один источник держит игру на паузе: площадка, реклама или ваш код. |
| `Register(source, value)` | `void` | Добавляет источник паузы, если `value` равен `true`, и убирает его, если `false`. |
| `AddListener(onPauseChange)` | `void` | Вызывает `onPauseChange` с новым состоянием каждый раз, когда игра встает на паузу или снимается с паузы. |
| `RemoveListener(onPauseChange)` | `void` | Перестает вызывать этого слушателя. |

### Особенности платформ

- `MirraWebConfiguration`: игра на паузе, пока вкладка скрыта, пока открыта реклама и после потери фокуса.
- `MirraWebConfiguration`: если браузер не сообщает о возврате фокуса, эту паузу снимает следующий клик, касание или нажатие клавиши.
- CrazyGames: потеря фокуса не ставит игру на паузу.
- Android, iOS и редактор: игра встает на паузу, когда приложение теряет фокус или уходит в фон.
- Паузы площадки доходят до слушателей сразу, поэтому игра успевает отреагировать до остановки основного цикла.

### Важно

1. На паузе MirraSDK обнуляет масштаб времени и громкость, приостанавливает звук, показывает и разблокирует курсор.
2. Когда убран последний источник, MirraSDK возвращает значения, заданные через `MirraSDK.Time`, `MirraSDK.Audio` и `MirraSDK.Device`.
3. Строка в `source` используется как есть. Любой другой объект считается по своему типу: два объекта одного типа дают один источник.
4. Никогда не передавайте `null` в `source`.
5. Убирайте каждый источник, который добавили, иначе игра останется на паузе.
6. Отписывайте своих слушателей в `OnDestroy`.
