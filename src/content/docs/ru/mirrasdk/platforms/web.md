---
title: Веб-площадки
description: MirraWebConfiguration, веб-площадки, которые она поддерживает, и ее настройки в Toolkit.
sidebar:
  order: 1
---

`MirraWebConfiguration` запускает WebGL-сборку на веб-площадках. При запуске она определяет площадку и использует ее SDK.

### Настройка

1. Переключите платформу сборки на `WebGL`.
2. Откройте `MirraSDK5 > Open Toolkit` и выберите `MirraWebConfiguration` в `Build Configuration`.
3. Установите DreamsTemplate и выберите его в `Player Settings > Resolution and Presentation > WebGL Template`.

### Поддерживаемые площадки

MirraSDK определяет эти площадки сам. Модули-дополнения для них не нужны.

| Площадка | `PlatformType` |
| --- | --- |
| [CoolMath](https://www.coolmathgames.com/) | `CoolMath` |
| [CrazyGames](https://www.crazygames.com/) | `CrazyGames` |
| [GameDistribution](https://gamedistribution.com/) | `GameDistribution` |
| [GamePix](https://www.gamepix.com/) | `GamePix` |
| [Lagged](https://lagged.com/) | `Lagged` |
| LumixGames | `LumixGames` |
| [OK](https://ok.ru/games) | `OK` |
| [PlayDeck](https://www.playdeck.io/) | `PlayDeck` |
| [Poki](https://poki.com/) | `Poki` |
| [VK](https://vk.com/games) | `VK` |
| WelwiseGames | `WelwiseGames` |
| [WGplayground](https://www.wgplayground.com/) | `WgPlayground` |
| [Y8](https://www.y8.com/) | `Y8` |
| [Яндекс Игры](https://yandex.com/games/) | `YandexGames` |
| [YouTube Playables](https://www.youtube.com/playables_portal) | `YouTubePlayables` |

`MirraSDK.Platform.Current` возвращает `PlatformType` площадки. Для YouTube Playables собирайте игру с `YouTubePlayablesConfiguration`.

На сайте не из таблицы работают резервные модули. Сохранения тогда идут в `localStorage` браузера, а реклама и покупки недоступны.

На WelwiseGames провайдер площадки в этой версии падает при запуске, поэтому там тоже работают резервные модули.

### Как MirraSDK определяет площадку

MirraSDK проверяет по порядку и останавливается на первом совпадении:

1. `Force Platform Type` в группе `Framework`, если там указана площадка из таблицы.
2. Окружение YouTube Playables.
3. `?mirraPlatform=<PlatformType>` в адресе локальной страницы.
4. Адрес страницы, которая встраивает игру.
5. Адрес самой страницы игры.
6. Объекты VK Bridge на странице, если адрес страницы не подошел ни к одной площадке.

### Проверка площадки локально

Запустите сборку через `Build And Run`. Затем добавьте к адресу в браузере `?mirraPlatform=` и `PlatformType`:

```text
http://localhost:8080/?mirraPlatform=CrazyGames
```

Порт у вас может отличаться от `8080`. Это работает только на локальных адресах: `localhost`, `127.0.0.1`, `[::1]` и именах, которые заканчиваются на `.localhost`.

### Настройки

Откройте `MirraWebConfiguration` в Toolkit и включите `Use custom settings` в группе, чтобы менять ее.

| Группа | Поле | Что делает |
| --- | --- | --- |
| `Framework` | `Force Platform Type` | Введите `PlatformType` из таблицы, и игра всегда будет запускаться как на этой площадке. В релизных сборках оставляйте поле пустым. |
| `Logger` | `Enable Text Messages`, `Enable Warning Messages`, `Enable Exception Messages` | Включают и выключают сообщения в консоли браузера, которые начинаются с `mirraSDK.js`. Сообщения C#-части MirraSDK выводятся в любом случае. |
| `CrazyGames` | `Get User Token` | Записывает токен пользователя CrazyGames в `MirraSDK.Player.UniqueId`, если игрок вошел. |
| `GameDistribution` | `Game Id` | Идентификатор вашей игры на GameDistribution. |
| `Lagged` | `Dev Id`, `Publisher Id` | Ваши идентификаторы разработчика и издателя на Lagged. |
| `VK` | `App Id` | Идентификатор вашего приложения во VK. |
| `VK`, `OK` | `Extra Args` | Если в тексте есть `MirraHub`, сохранения и покупки идут через облако MirraHub. |
| `Y8` | `Data Ad Client`, `Data Ad Channel` | Ваши идентификаторы AdSense для рекламы на Y8. |
| `Y8` | `Data Ad Break Test` | Включает тестовую рекламу AdSense. |
| `LumixGames` | `Is Russian Domain` | `true`: реклама из полей `Yandex Ads`. `false`: реклама из полей `AdSense`. |
| `LumixGames` | `AdSense - Data Ad Client`, `AdSense - Data Ad Channel` | Ваши идентификаторы AdSense для рекламы на LumixGames. |
| `LumixGames` | `AdSense - Ad Break Test` | Включает тестовую рекламу AdSense. |
| `LumixGames` | `Yandex Ads - Block IDs Json` | JSON с массивами идентификаторов блоков: `interstitialMobileIds`, `interstitialDesktopIds`, `rewardedMobileIds`, `rewardedDesktopIds`. |
| `LumixGames` | `Yandex Ads - App ID` | В этой версии не используется. |
| `LumixGames` | `AdSense - Interstitial Interval (s)`, `Yandex Ads - Interstitial Interval (s)` | Наименьшее время между двумя показами межстраничной рекламы, в секундах. `0` - без ограничения. |
| `CrazyGames`, `GameDistribution`, `Lagged`, `VK`, `OK`, `Y8` | `Interstitial Interval (s)` | Наименьшее время между двумя показами межстраничной рекламы, в секундах. `0` - без ограничения. |
