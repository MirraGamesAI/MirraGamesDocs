---
title: Платформы
description: Как mirraSDK.js выбирает платформу при запуске, и все значения PlatformType.
sidebar:
  order: 4
---

mirraSDK.js выбирает одну платформу при запуске и загружает ее провайдеры. `sdk.platform.current` хранит результат как строку `PlatformType`.

### Порядок определения

SDK выполняет эти шаги по порядку:

1. Настройка: если `framework.forcePlatformType` в любом регистре совпадает со значением `PlatformType`, кроме `Unknown`, берется эта платформа. Определение пропускается.
2. Флаг YouTube Playables: если `window.ytgame.IN_PLAYABLES_ENV` равен `true`, платформа - `YouTubePlayables`.
3. Локальная подмена: на локальном хосте параметр запроса `mirraPlatform` со значением `PlatformType`, кроме `Unknown`, выбирает эту платформу.
4. Referrer: хост `document.referrer` сверяется с таблицей хостов ниже.
5. Адрес страницы: хост `window.location.href` сверяется с той же таблицей.
6. Глобальные объекты VK Bridge: если адрес страницы ни с чем не совпал, SDK ищет `window.vkBridge`, `window.vkConnect` или `window.bridge`. Если найден любой из них, платформой по адресу страницы считается `VK`.
7. Итог: побеждает платформа из referrer, если это не `Unknown`, `Localhost` или `MirraHub`. Иначе берется платформа по адресу страницы.

Шаги 2 и 3 сразу завершают определение, если сработали.

### Задайте платформу вручную

Используйте `framework.forcePlatformType`, если хоста вашей площадки нет в таблице:

```js
async function startGame() {
  const sdk = await MirraSDK.createInstance({
    framework: { forcePlatformType: 'YandexGames' }
  });
  console.log('Platform:', sdk.platform.current);
}

startGame();
```

### Проверьте площадку локально

Добавьте к адресу страницы параметр `mirraPlatform` со значением `PlatformType`. Тогда SDK загрузит провайдеры этой площадки на вашем компьютере. Это работает, только если хост страницы - `localhost`, `127.0.0.1`, `[::1]` или заканчивается на `.localhost`. На площадке это никогда не работает.

```text
http://localhost:8080/?mirraPlatform=CrazyGames
```

В консоли появится `mirraSDK.js platform override CrazyGames`.

### Значения PlatformType

Хосты проверяются в порядке этой таблицы, побеждает первое совпадение. Проверка срабатывает, если хост содержит указанный текст.

| Значение | Хост содержит | Модули от площадки |
| --- | --- | --- |
| `Localhost` | `localhost`, `127.0.0.1` или `[::1]` | Нет |
| `CrazyGames` | `crazygames.com` | achievements, ads, analytics, data, device, game, language, payments, player |
| `GameDistribution` | `gamedistribution.` | ads |
| `Poki` | `poki.` или `poki-gdn.`, или в адресе есть параметр `pokiDebug` | ads, analytics |
| `Y8` | `y8.` | ads |
| `YandexGames` | игровой хост Яндекс Игр, или `app-id` есть в запросе или хеше адреса | achievements, ads, analytics, data, flags, language, payments, platform, player |
| `OK` | `ok.` | ads, language, player; data и payments с `MirraHub` в `ok.extraArgs` |
| `VK` | `vk.` | achievements, ads, data, language, platform, player; payments с `MirraHub` в `vk.extraArgs` |
| `PlayDeck` | `playdeck.` | ads, analytics, data, player |
| `Telegram` | `telegram.` | Нет |
| `CoolMath` | `coolmathgames.` | ads, analytics |
| `Lagged` | `lagged.` | achievements, ads, player |
| `Zygomatic` | `zygomaticgames.` | Нет |
| `MSN` | `msn.` или `start.gg` | Нет |
| `GamePix` | `gamepix.` | achievements, ads, analytics, data, language |
| `MirraHub` | `mirrahub.` | Нет |
| `LumixGames` | `lumixgames.` | ads |
| `WelwiseGames` | `welwise-games.` | Нет в этой версии: провайдер падает при запуске |
| `WgPlayground` | `wgplayground.` или `wgplayer.` | ads |
| `YouTubePlayables` | `youtube` | achievements (только `setScore`), ads, analytics, data, language; flags, payments, platform и player - заглушки |
| `Unknown` | ничего не совпало | Нет |

Модули, которых нет у платформы, берутся из запасных провайдеров (fallback).

### Важно

1. Сравнивайте `sdk.platform.current` с точным значением: `sdk.platform.current === 'YandexGames'`.
2. У `Localhost`, `Telegram`, `Zygomatic`, `MSN`, `MirraHub` и `Unknown` нет провайдеров. На `WelwiseGames` в этой версии провайдер падает при запуске. Там все модули из fallback.
3. Заданная вручную платформа действует везде, и на локальном хосте тоже. Уберите ее из сборок для других площадок.
4. Вне coolmathgames.com платформа `CoolMath` перенаправляет страницу на сайт CoolMath. Не задавайте ее вручную и не выбирайте через `mirraPlatform`.
