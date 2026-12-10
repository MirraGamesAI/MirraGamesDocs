---
title: Аналитика
description: Сообщайте площадке о готовности игры, начале и остановке игрового процесса.
sidebar:
  order: 1
---

Сообщайте площадке о готовности игры, начале и остановке игрового процесса через `MirraSDK.Analytics`.

### Быстрый пример

```csharp
using MirraGames.SDK;
using UnityEngine;

public class AnalyticsExample : MonoBehaviour {

    private void Start() {
        MirraSDK.WaitForProviders(() => {
            // Put this script in the first scene where the player can press buttons
            MirraSDK.Analytics.GameIsReady();
        });
    }

    public void OnLevelStarted(int level) {
        MirraSDK.Analytics.GameplayStart(level);
    }

    public void OnLevelEnded(int level) {
        MirraSDK.Analytics.GameplayStop(level);
    }

}
```

### Методы и свойства

| Имя | Тип | Что делает |
| --- | --- | --- |
| `GameIsReady()` | `void` | Сообщает, что загрузка закончилась и игрок может взаимодействовать с игрой. |
| `GameplayStart(level)` | `void` | Сообщает, что начался активный игровой процесс, вне меню и паузы. |
| `GameplayRestart(level)` | `void` | Сообщает, что игрок начал заново, например после проигрыша. |
| `GameplayStop(level)` | `void` | Сообщает, что активный игровой процесс остановился: меню, пауза или конец уровня. |
| `Report(eventName)` | `void` | Зарезервирован для пользовательских событий: ничего не отправляет и только пишет предупреждение в лог. |
| `Report(eventName, eventValue)` | `void` | То же, что `Report(eventName)`, со строковым значением. |
| `Report(eventName, eventParameters)` | `void` | То же, что `Report(eventName)`, с параметрами в `Dictionary<string, object>`. |

### Особенности платформ

- `MirraWebConfiguration`: `GameIsReady` получают Яндекс Игры, CrazyGames, Poki и CoolMath.
- `MirraWebConfiguration`: `GameplayStart` получают Яндекс Игры, CrazyGames, Poki, CoolMath и GamePix.
- `MirraWebConfiguration`: `GameplayStop` получают Яндекс Игры, CrazyGames, Poki и CoolMath.
- `MirraWebConfiguration`: CoolMath и GamePix получают `GameplayRestart` как событие перезапуска.
- У Яндекс Игр, CrazyGames и Poki нет события перезапуска. Там `GameplayRestart` после `GameplayStop` отправляет `GameplayStart`.
- `MirraWebConfiguration`: во время рекламы `GameplayRestart` ждет ее окончания.
- `YouTubePlayablesConfiguration`: `GameIsReady` отправляет `firstFrameReady`, если страница его еще не отправила, а затем `gameReady`.
- `level` передается только туда, где площадка его использует, например на CoolMath и GamePix.
- Android, iOS и редактор: вызовы `GameIsReady`, `GameplayStart`, `GameplayRestart` и `GameplayStop` только пишут предупреждение в лог.
- `Report` ничего не отправляет ни на одной площадке, в том числе в сборках с дополнением RuStore или Playgama.

### Важно

1. Вызовите `GameIsReady` один раз, когда исчезнут прогресс-бары, логотипы движка и другие стартовые экраны.
2. Если дальше идет текст сюжета или обучение без пропуска, вызовите `GameIsReady` после них, когда игрок сможет нажимать кнопки.
3. Вызывайте `GameplayStart`, когда начинается игра, и `GameplayStop`, когда игрок открывает меню или ставит паузу.
