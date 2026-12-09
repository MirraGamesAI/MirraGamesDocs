---
title: Achievements and leaderboards
description: Unlock achievements, send scores and read leaderboards with sdk.achievements.
sidebar:
  order: 3
---

Unlock achievements, send scores and read leaderboards through `sdk.achievements`. Install mirraSDK.js and create the SDK first. Run this code after `sdk = await MirraSDK.createInstance();` inside `startGame`.

### Quick example

```js
async function onLevelWin() {
  sdk.achievements.unlock('first_win');
  await sdk.achievements.setScore('main', 1200);

  const bestScore = await sdk.achievements.getScore('main');
  console.log('Best score:', bestScore);

  const leaderboard = await sdk.achievements.getLeaderboard('main');
  for (const entry of leaderboard.players) {
    console.log(entry.position, entry.displayName, entry.score);
  }

  sdk.achievements.happyTime();
}
```

### Members

| Member | Type | What it does |
| --- | --- | --- |
| `unlock(achievementId)` | `void` | Unlocks the achievement on the portal. |
| `setScore(boardId, score)` | `Promise<void>` | Sends the player score to the leaderboard. |
| `getScore(boardId)` | `Promise<number>` | Returns the player score on the leaderboard, or `0` when it is not available. |
| `getLeaderboard(boardId)` | `Promise<Leaderboard>` | Returns the leaderboard entries. The list is empty when they are not available. |
| `happyTime()` | `void` | Tells the portal that the player had a happy moment, such as a level win. |
| `Leaderboard.players` | `PlayerScore[]` | Entries of the leaderboard. |
| `PlayerScore.displayName` | `string` | Player name of the entry. |
| `PlayerScore.position` | `number` | Place in the leaderboard. |
| `PlayerScore.score` | `number` | Score of the entry. |
| `PlayerScore.profilePictureUrl` | `string` | Avatar address of the entry. |

### Platform notes

| Member | Works on |
| --- | --- |
| `unlock` | Lagged, VK. On VK, `achievementId` is the number of the VK activity. |
| `setScore` | Yandex Games, VK, Lagged, GamePix, YouTube Playables. VK shows its leaderboard box. YouTube Playables rounds the score. |
| `getScore` | Yandex Games |
| `getLeaderboard` | Yandex Games |
| `happyTime` | CrazyGames, GamePix |

Everywhere else, these calls do nothing.

### Important

1. Errors are caught and logged. `getScore` then returns `0`, and `getLeaderboard` returns an empty list.
2. Check `leaderboard.players.length` before you show a leaderboard.
3. Use `await` only inside an async function.
