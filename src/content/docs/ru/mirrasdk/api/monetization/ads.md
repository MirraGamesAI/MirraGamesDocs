---
title: Реклама
description: Показывайте баннеры, межстраничную рекламу и рекламу за вознаграждение через один API на всех площадках.
sidebar:
  order: 1
---

Показывайте баннеры, межстраничную рекламу и рекламу за вознаграждение через `MirraSDK.Ads`.

### Быстрый пример

```csharp
using MirraGames.SDK;
using UnityEngine;

public class AdsExample : MonoBehaviour {

    // Call from a "Watch ad" button
    public void ShowRewardedAd() {
        MirraSDK.Ads.InvokeRewarded(
            onOpen: () => Debug.Log("Rewarded ad opened"),
            onClose: (isSuccess) => {
                // Give the reward only when isSuccess is true
                if (isSuccess) {
                    Debug.Log("Reward given");
                }
            },
            rewardTag: "extra_lives"
        );
    }

    // Call between levels
    public void ShowInterstitialAd() {
        MirraSDK.Ads.InvokeInterstitial(
            onClose: (isSuccess) => Debug.Log($"Interstitial closed, shown: {isSuccess}")
        );
    }

}
```

### Методы и свойства

| Имя | Тип | Что делает |
| --- | --- | --- |
| `IsBannerAvailable` | `bool` | `true`, если MirraSDK отмечает баннеры на площадке как поддерживаемые. |
| `IsBannerReady` | `bool` | `true`, если баннер готов к показу. |
| `IsBannerVisible` | `bool` | `true`, пока баннер на экране. |
| `InvokeBanner()` | `void` | Показывает баннер. |
| `RefreshBanner()` | `void` | В этой версии не поддерживается: новый баннер не загружается. |
| `DisableBanner()` | `void` | Скрывает баннер. |
| `IsInterstitialAvailable` | `bool` | `true`, если площадка поддерживает межстраничную рекламу. |
| `IsInterstitialReady` | `bool` | `true`, если межстраничная реклама готова к показу. |
| `IsInterstitialVisible` | `bool` | `true`, пока межстраничная реклама на экране. |
| `InvokeInterstitial(onOpen, onClose)` | `void` | Показывает межстраничную рекламу; `onClose` получает `true`, если реклама была показана. |
| `InvokeInterstitial(parameters)` | `void` | Показывает межстраничную рекламу с `InterstitialParameters`: `OnOpen`, `OnClose`, `PlacementId` и `AdsIntervalSeconds`. |
| `GetLastInterstitialSuccess()` | `DateTime?` | Локальное время последнего показа межстраничной рекламы за сессию или `null`. |
| `IsRewardedAvailable` | `bool` | `true`, если площадка поддерживает рекламу за вознаграждение. |
| `IsRewardedReady` | `bool` | `true`, если реклама за вознаграждение готова к показу. |
| `IsRewardedVisible` | `bool` | `true`, пока реклама за вознаграждение на экране. |
| `InvokeRewarded(onOpen, onClose, rewardTag)` | `void` | Показывает рекламу за вознаграждение; `onClose` получает `true`, если игрок заработал награду. |
| `InvokeRewarded(parameters)` | `void` | Показывает рекламу за вознаграждение с `RewardedParameters`: `OnOpen`, `OnClose` и `PlacementId` (тег награды). |
| `GetLastRewardedSuccess(rewardTag)` | `DateTime?` | Локальное время последней награды за сессию (только для `rewardTag`, если вы его передали) или `null`. |

### Особенности платформ

- `MirraWebConfiguration`: `IsBannerAvailable` равно `true` только на Яндекс Играх. На VK и OK баннеры работают, но значение остается `false`, поэтому вызывайте там `InvokeBanner()` без проверки.
- GameDistribution требует преролл: одну межстраничную рекламу до начала игры.
- GameDistribution: показывайте преролл один раз, когда игрок нажимает кнопку запуска игры, например Play. Не показывайте его при загрузке.
- GameDistribution: отключайте эту кнопку после первого нажатия. Повторный запрос рекламы, пока первый не завершен, сразу закрывается с `false`.
- GameDistribution: запускайте игру в `onClose` преролла, каким бы ни был `isSuccess`.
- GameDistribution: MirraSDK ждет готовности SDK GameDistribution до 5 секунд. Если SDK не готов, реклама пропускается и `onClose` получает `false`.
- Редактор: открывается тестовое окно рекламы. В межстраничной рекламе `Close` передает в `onClose` значение `true`.
- Редактор: в рекламе за вознаграждение `Success` передает в `onClose` значение `true`, а `Close` передает `false`.

### Важно

1. Выдавайте награду, только если `onClose` получил `true`. `false` значит, что реклама не показалась или игрок закрыл ее раньше времени.
2. Если тип рекламы недоступен или реклама уже на экране, `onClose` сразу получает `false`.
3. `AdsIntervalSeconds` пропускает межстраничную рекламу, если последняя успешная реклама, межстраничная или за вознаграждение, прошла меньше этого числа секунд назад. Тогда `onClose` получает `false`.
4. После перезапуска игры `GetLastInterstitialSuccess` и `GetLastRewardedSuccess` снова возвращают `null`.
5. Пока открыта межстраничная реклама или реклама за вознаграждение, MirraSDK ставит на паузу время и звук игры.
