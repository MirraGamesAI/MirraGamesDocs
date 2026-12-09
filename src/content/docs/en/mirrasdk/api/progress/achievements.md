---
title: Achievements
description: Unlock achievements, save scores and read leaderboards.
sidebar:
  order: 3
---

Unlock achievements, save scores and read leaderboards with `MirraSDK.Achievements`.

### Quick example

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

### Members

| Member | Type | What it does |
| --- | --- | --- |
| `HappyTime()` | `void` | Plays the celebration effect of the platform, for example after a win. |
| `Unlock(achievementId)` | `void` | Unlocks an achievement on the platform. |
| `GetScore(boardId, onScore)` | `void` | Passes the score of the player in a leaderboard to `onScore`. |
| `SetScore(boardId, score)` | `void` | Saves the score of the player in a leaderboard. |
| `GetLeaderboard(boardId, onLeaderboard)` | `void` | Passes a `Leaderboard` object to `onLeaderboard`. |
| `leaderboard.players` | `PlayerScore[]` | Players in the leaderboard. |
| `player.displayName` | `string` | Player name. |
| `player.position` | `int` | Place in the leaderboard. |
| `player.score` | `int` | Score in the leaderboard. |
| `player.profilePictureUrl` | `string` | Address of the player avatar. |

### Platform notes

- `HappyTime` works on CrazyGames and GamePix. Elsewhere it does nothing.
- Yandex Games: `GetLeaderboard` returns up to 50 top players.
- Yandex Games: leaderboard scores work only for a logged-in player.
- `MirraWebConfiguration`: platforms without leaderboards return the score `0` and an empty `players` array.
- Editor and configurations without achievements: `GetScore` passes `0` and `GetLeaderboard` passes `null`.

### Important

1. Check `leaderboard` for `null` before you read `players`.
2. The `players` array can be empty.
3. `boardId` and `achievementId` must match the IDs set up on the platform. For example, create a leaderboard named `best_score` there first.
