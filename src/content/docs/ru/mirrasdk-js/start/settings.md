---
title: Настройки
description: Все поля объекта настроек для MirraSDK.createInstance с типами и значениями по умолчанию.
sidebar:
  order: 3
---

Передайте объект настроек в `MirraSDK.createInstance(settings)`. Все поля необязательны: SDK объединяет ваш объект с этими значениями по умолчанию, включая вложенные объекты.

### Пример

```js
async function startGame() {
  const sdk = await MirraSDK.createInstance({
    logger: { enableTextMessages: false },
    gameDistribution: { gameId: 'YOUR_GAME_ID', interstitialInterval: 60 },
    vk: { appId: '1234567' }
  });
  console.log('Platform:', sdk.platform.current);
}

startGame();
```

### framework

| Настройка | Тип | По умолчанию | Что делает |
| --- | --- | --- | --- |
| `framework.forcePlatformType` | `string` | `''` | Использует это имя `PlatformType` вместо автоматического определения платформы, в любом регистре. Пустое или неизвестное имя, а также `Unknown`, оставляет автоматическое определение. |

### logger

| Настройка | Тип | По умолчанию | Что делает |
| --- | --- | --- | --- |
| `logger.enableTextMessages` | `boolean` | `true` | Выводит информационные сообщения SDK в консоль. |
| `logger.enableWarningMessages` | `boolean` | `true` | Выводит предупреждения SDK в консоль. |
| `logger.enableExceptionMessages` | `boolean` | `true` | Выводит ошибки SDK в консоль. |

### Настройки площадок

| Настройка | Тип | По умолчанию | Что делает |
| --- | --- | --- | --- |
| `crazyGames.getUserToken` | `boolean` | `false` | Записывает токен пользователя CrazyGames в `player.uniqueId`. |
| `gameDistribution.gameId` | `string` | `''` | Id вашей игры в GameDistribution. |
| `gameDistribution.adsDebug` | `boolean` | `false` | Включает режим отладки в рекламном плеере GameDistribution. |
| `gameDistribution.adsAutoplay` | `boolean` | `false` | Автозапуск в рекламном плеере GameDistribution. Оставьте `false`: браузеры блокируют автозапуск видео. |
| `gameDistribution.adsLocale` | `string` | `'en'` | Язык текстов рекламного плеера, например кнопки пропуска. |
| `lagged.devId` | `string` | `''` | Ваш id разработчика в Lagged. |
| `lagged.publisherId` | `string` | `''` | Ваш id издателя в Lagged. |
| `vk.appId` | `string` | `''` | Id вашего приложения VK. Нужен для `platform.appId`, репоста, достижений, сохранений и покупок. |
| `vk.extraArgs` | `string` | `''` | Дополнительные параметры. Если в тексте есть `MirraHub`, сохранения и покупки идут через облако MirraHub. |
| `ok.extraArgs` | `string` | `''` | Дополнительные параметры. Если в тексте есть `MirraHub`, сохранения и покупки идут через облако MirraHub. |
| `lumixGames.isRussianDomain` | `boolean` | `false` | `true`: реклама из `lumixGames.yandexAds`. `false`: реклама из `lumixGames.adSense`. |

### Интервалы межстраничной рекламы

`interstitialInterval` - это минимальное число секунд между двумя показами межстраничной рекламы. Запрос до истечения этого срока пропускается, и `onClose` получает `false`. Значение `0` снимает ограничение.

| Настройка | Тип | По умолчанию | Платформа |
| --- | --- | --- | --- |
| `crazyGames.interstitialInterval` | `number` | `0` | CrazyGames |
| `gameDistribution.interstitialInterval` | `number` | `0` | GameDistribution |
| `lagged.interstitialInterval` | `number` | `0` | Lagged |
| `yandexGames.interstitialInterval` | `number` | `0` | Яндекс Игры |
| `vk.interstitialInterval` | `number` | `0` | VK |
| `ok.interstitialInterval` | `number` | `0` | OK |
| `gamePix.interstitialInterval` | `number` | `0` | GamePix |
| `poki.interstitialInterval` | `number` | `0` | Poki |
| `coolMath.interstitialInterval` | `number` | `0` | CoolMath |
| `playDeck.interstitialInterval` | `number` | `0` | PlayDeck |
| `welwiseGames.interstitialInterval` | `number` | `0` | WelwiseGames, в этой версии не действует |
| `wgPlayground.interstitialInterval` | `number` | `0` | WgPlayground |
| `youTubePlayables.interstitialInterval` | `number` | `0` | YouTube Playables |

### AdSense

Y8 и LumixGames показывают рекламу через AdSense. Их настройки - `y8.adSense` и `lumixGames.adSense`, с одинаковыми полями:

| Настройка | Тип | По умолчанию | Что делает |
| --- | --- | --- | --- |
| `adSense.dataAdClient` | `string` | `''` | Ваш id клиента AdSense. Без него в игре нет рекламы. |
| `adSense.dataAdChannel` | `string` | `''` | Ваш id канала AdSense. Без него в игре нет рекламы. |
| `adSense.dataAdBreakTest` | `boolean` | `false` | Показывает тестовую рекламу AdSense. |
| `adSense.interstitialInterval` | `number` | `0` | Минимальное число секунд между двумя показами межстраничной рекламы. |

### Рекламная сеть Яндекса

Если `lumixGames.isRussianDomain` равен `true`, LumixGames показывает рекламу через `lumixGames.yandexAds`:

| Настройка | Тип | По умолчанию | Что делает |
| --- | --- | --- | --- |
| `yandexAds.appId` | `string` | `''` | Не используется в этой версии. |
| `yandexAds.blockIdsJson` | `string` | `'{}'` | JSON-текст с массивами id блоков: `interstitialMobileIds`, `interstitialDesktopIds`, `rewardedMobileIds`, `rewardedDesktopIds`. |
| `yandexAds.interstitialInterval` | `number` | `0` | Минимальное число секунд между двумя показами межстраничной рекламы. |
