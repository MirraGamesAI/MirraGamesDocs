---
title: Реклама
description: Показывайте баннеры, межстраничную рекламу и рекламу за вознаграждение через sdk.ads.
sidebar:
  order: 1
---

Показывайте баннеры, межстраничную рекламу и рекламу за вознаграждение через `sdk.ads`. Сначала установите mirraSDK.js и создайте SDK. Запускайте этот код после `sdk = await MirraSDK.createInstance();` внутри `startGame`.

### Быстрый пример

```js
let coins = 100;

function onLevelComplete() {
  sdk.ads.invokeInterstitial(
    () => console.log('Interstitial opened'),
    (isSuccess) => {
      console.log('Interstitial closed, shown:', isSuccess);
      console.log('Start the next level');
    }
  );
}

function onDoubleCoinsClick() {
  sdk.ads.invokeRewarded(
    () => console.log('Rewarded opened'),
    (isSuccess) => {
      if (isSuccess) {
        coins = coins * 2;
      }
      console.log('Coins:', coins);
    }
  );
}

if (sdk.ads.isBannerAvailable) {
  sdk.ads.invokeBanner();
}
```

### Методы и свойства

| Имя | Тип | Что делает |
| --- | --- | --- |
| `invokeInterstitial(onOpen, onClose)` | `void` | Показывает межстраничную рекламу. `onClose` получает `true`, если реклама была показана. |
| `invokeRewarded(onOpen, onClose)` | `void` | Показывает рекламу за вознаграждение. `onClose` получает `true`, если игрок заработал награду. |
| `invokeBanner()` | `Promise<void>` | Показывает баннер. |
| `refreshBanner()` | `Promise<void>` | В этой версии не поддерживается: новый баннер не загружается. На большинстве платформ вызывает `onBannerError`. |
| `disableBanner()` | `Promise<void>` | Скрывает баннер. |
| `isInterstitialAvailable` | `boolean` | `true`, если на платформе есть межстраничная реклама. |
| `isInterstitialReady` | `boolean` | `true`, если межстраничную рекламу можно показать сейчас. |
| `isInterstitialVisible` | `boolean` | `true`, пока межстраничная реклама на экране. |
| `isRewardedAvailable` | `boolean` | `true`, если на платформе есть реклама за вознаграждение. |
| `isRewardedReady` | `boolean` | `true`, если рекламу за вознаграждение можно показать сейчас. |
| `isRewardedVisible` | `boolean` | `true`, пока реклама за вознаграждение на экране. |
| `isBannerAvailable` | `boolean` | `true` только на Яндекс Играх. На VK и OK баннеры работают, но значение остается `false`. |
| `isBannerReady` | `boolean` | `true`, если баннер можно показать сейчас. |
| `isBannerVisible` | `boolean` | `true`, пока баннер на экране. |
| `lastInterstitialSuccess` | `Date` | Время последнего показа межстраничной рекламы, `undefined` до первого показа. |
| `lastRewardedSuccess` | `Date` | Время последнего получения награды, `undefined` до первой награды. |
| `onInterstitialOpen` | `Callback` | Срабатывает, когда межстраничная реклама открывается. |
| `onInterstitialClose` | `Callback` | Срабатывает, когда межстраничная реклама закрывается, и передает `isSuccess`. |
| `onInterstitialError` | `Callback` | Срабатывает при ошибке межстраничной рекламы и передает ошибку. |
| `onRewardedOpen` | `Callback` | Срабатывает, когда реклама за вознаграждение открывается. |
| `onRewardedClose` | `Callback` | Срабатывает, когда реклама за вознаграждение закрывается, и передает `isSuccess`. |
| `onRewardedError` | `Callback` | Срабатывает при ошибке рекламы за вознаграждение и передает ошибку. |
| `onBannerOpen` | `Callback` | Срабатывает, когда баннер появляется. |
| `onBannerClose` | `Callback` | Срабатывает, когда баннер скрывается. |
| `onBannerError` | `Callback` | Срабатывает при ошибке вызова баннера и передает ошибку. |

`onOpen` и `onClose` - обычные функции. `Callback` принимает слушателей через `add(delegate)` и `remove(delegate)`.

### Особенности платформ

1. На fallback-платформе, например на локальном хосте, `onClose(false)` вызывается сразу, а `onOpen` не вызывается. Вызовы баннера ничего не делают.
2. Настройка `interstitialInterval` каждой площадки ограничивает частоту межстраничной рекламы. Пропущенный запрос вызывает `onClose(false)`.
3. Баннеры работают на Яндекс Играх, VK и OK. На VK и OK вызывайте `invokeBanner()` без проверки `isBannerAvailable`.
4. `onBannerOpen` и `onBannerClose` срабатывают только на VK и OK. На Яндекс Играх проверяйте `isBannerVisible`.
5. На OK `onClose` не вызывается, если рекламы нет или игрок ее пропустил. Если игрок пропустил рекламу за вознаграждение на OK, игра остается на паузе, а следующие показы отклоняются. На PlayDeck `onClose` рекламы за вознаграждение в этой версии не вызывается никогда. На Y8 и LumixGames `onClose` может не вызваться, если у AdSense нет рекламы для показа. На этих площадках не ждите `onClose` без таймаута.
6. На Y8 и LumixGames `onClose` рекламы за вознаграждение может получить `true` без показа рекламы. Так бывает, пока рекламный скрипт не загружен или заблокирован, а также когда AdSense пропускает показ. На CrazyGames во время Basic Launch `onClose` рекламы за вознаграждение получает `true` без рекламы.

### Важно

1. Выдавайте награду, только если `onClose` получил `true`.
2. Продолжайте игру в `onClose`. Он вызывается с `false` и тогда, когда реклама пропущена или не запустилась. Исключения перечислены выше, в особенностях платформ.
3. Одновременно показывается только одна реклама. Если запросить рекламу, пока другая на экране, `onClose(false)` сработает сразу.
4. SDK ставит игру на паузу, пока открыта межстраничная реклама или реклама за вознаграждение. Слушайте `MirraSDK.pause.onPauseChange`.
