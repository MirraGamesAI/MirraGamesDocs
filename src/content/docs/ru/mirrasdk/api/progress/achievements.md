---
title: Достижения
description: Открывайте достижения, сохраняйте результаты и читайте лидерборды.
sidebar:
  order: 3
---

Открывайте достижения, сохраняйте результаты и читайте лидерборды через `MirraSDK.Achievements`.

### Быстрый пример

```csharp
using MirraGames.SDK;
using MirraGames.SDK.Common;
using UnityEngine;

public class AchievementsExample : MonoBehaviour {

    private void Start() {
        MirraSDK.WaitForProviders(() => {
            MirraSDK.Achievements.GetLeaderboard("best_score", (leaderboard) => {
                // The leaderboard is null in the Editor and in configurations without achievements
                if (leaderboard == null) return;
                foreach (PlayerScore player in leaderboard.players) {
                    Debug.Log($"{player.position}. {player.displayName}: {player.score}");
                }
            });
        });
    }

    // Call when the player finishes a level
    public void OnLevelWon(int score) {
        MirraSDK.Achievements.SetScore("best_score", score);
        MirraSDK.Achievements.HappyTime();
    }

}
```

### Методы и свойства

| Имя | Тип | Что делает |
| --- | --- | --- |
| `HappyTime()` | `void` | Запускает праздничный эффект площадки, например после победы. |
| `Unlock(achievementId)` | `void` | Открывает достижение на площадке. |
| `GetScore(boardId, onScore)` | `void` | Передает в `onScore` результат игрока в лидерборде. |
| `SetScore(boardId, score)` | `void` | Сохраняет результат игрока в лидерборде. |
| `GetLeaderboard(boardId, onLeaderboard)` | `void` | Передает в `onLeaderboard` объект `Leaderboard`. |
| `leaderboard.players` | `PlayerScore[]` | Игроки в лидерборде. |
| `player.displayName` | `string` | Имя игрока. |
| `player.position` | `int` | Место в лидерборде. |
| `player.score` | `int` | Результат в лидерборде. |
| `player.profilePictureUrl` | `string` | Адрес аватара игрока. |

### Особенности платформ

- `HappyTime` работает на CrazyGames и GamePix. На остальных площадках вызов ничего не делает.
- Яндекс Игры: `GetLeaderboard` возвращает до 50 лучших игроков.
- Яндекс Игры: результаты в лидерборде работают только для игрока, который вошел в аккаунт.
- `MirraWebConfiguration`: площадки без лидербордов возвращают результат `0` и пустой массив `players`.
- Редактор и конфигурации без достижений: `GetScore` передает `0`, а `GetLeaderboard` передает `null`.

### Важно

1. Перед чтением `players` проверьте `leaderboard` на `null`.
2. Массив `players` может быть пустым.
3. `boardId` и `achievementId` должны совпадать с идентификаторами, заданными на площадке. Например, сначала создайте там лидерборд `best_score`.
